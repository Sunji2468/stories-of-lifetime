import React, { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { MicIcon, SquareIcon, Trash2Icon, PlayIcon, PauseIcon } from "lucide-react";

export function VoiceRecorder({ audioClip, onAudioChange }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const audioRef = useRef(null);
  const streamRef = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const stopRecording = useCallback(() => {
    clearInterval(timerRef.current);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  }, []);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/webm",
      });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });

        // Limit to ~10MB
        if (blob.size > 10 * 1024 * 1024) {
          alert("Recording is too large (max 10MB). Try a shorter clip.");
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          onAudioChange(reader.result);
        };
        reader.readAsDataURL(blob);

        // Cleanup stream
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };

      mediaRecorder.start(250); // collect data every 250ms
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          // Auto-stop at 5 minutes
          if (prev >= 300) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone access is required to record audio. Please allow microphone access and try again.");
    }
  }, [onAudioChange, stopRecording]);

  const removeAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
    setPlaybackTime(0);
    setDuration(0);
    onAudioChange(null);
  }, [onAudioChange]);

  const togglePlayback = useCallback(() => {
    if (!audioClip) return;

    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(audioClip);
      audioRef.current = audio;

      audio.onloadedmetadata = () => {
        setDuration(audio.duration);
      };
      audio.ontimeupdate = () => {
        setPlaybackTime(audio.currentTime);
      };
      audio.onended = () => {
        setIsPlaying(false);
        setPlaybackTime(0);
      };
    }

    audioRef.current.play();
    setIsPlaying(true);
  }, [audioClip, isPlaying]);

  // Reset audio element when audioClip changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    // Use a microtask to batch state resets after the effect
    queueMicrotask(() => {
      setIsPlaying(false);
      setPlaybackTime(0);
      setDuration(0);
    });
  }, [audioClip]);

  // Recording UI
  if (isRecording) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30">
        <div className="relative flex items-center justify-center">
          <div className="w-3 h-3 bg-destructive rounded-full animate-pulse" />
        </div>
        <span className="text-sm font-medium text-destructive flex-1">
          Recording... {formatTime(recordingTime)}
        </span>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          onClick={stopRecording}
          className="gap-1.5"
        >
          <SquareIcon className="h-3 w-3" />
          Stop
        </Button>
      </div>
    );
  }

  // Playback UI (when audio exists)
  if (audioClip) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          onClick={togglePlayback}
          className="shrink-0"
        >
          {isPlaying ? (
            <PauseIcon className="h-4 w-4" />
          ) : (
            <PlayIcon className="h-4 w-4" />
          )}
        </Button>

        {/* Waveform-style progress bar */}
        <div className="flex-1 flex items-center gap-1.5">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-200"
              style={{
                width: duration > 0 ? `${(playbackTime / duration) * 100}%` : "0%",
              }}
            />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums min-w-12 text-right">
            {isPlaying ? formatTime(playbackTime) : formatTime(duration || 0)}
          </span>
        </div>

        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          onClick={removeAudio}
          className="shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2Icon className="h-3.5 w-3.5" />
        </Button>
      </div>
    );
  }

  // Default: Record button
  return (
    <button
      type="button"
      onClick={startRecording}
      className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-all cursor-pointer"
    >
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
        <MicIcon className="h-4 w-4 text-primary" />
      </div>
      <div className="text-left">
        <p className="text-sm font-medium text-muted-foreground">Record a voice note</p>
        <p className="text-xs text-muted-foreground/70">Click to start recording (max 5 min)</p>
      </div>
    </button>
  );
}
