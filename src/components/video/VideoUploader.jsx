import React, { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { VideoIcon, UploadIcon, XIcon, CameraIcon, SquareIcon } from "lucide-react";

export function VideoUploader({ videoClip, onVideoChange }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const fileInputRef = useRef(null);
  const videoPreviewRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const streamRef = useRef(null);
  const liveVideoRef = useRef(null);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleFileSelect = useCallback(
    (file) => {
      if (!file || !file.type.startsWith("video/")) {
        alert("Please select a valid video file.");
        return;
      }

      // 50MB limit
      if (file.size > 50 * 1024 * 1024) {
        alert("Video must be smaller than 50MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        onVideoChange(reader.result);
      };
      reader.readAsDataURL(file);
    },
    [onVideoChange]
  );

  const stopRecording = useCallback(() => {
    clearInterval(timerRef.current);
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  }, []);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: true,
      });
      streamRef.current = stream;
      chunksRef.current = [];

      // Show live preview
      if (liveVideoRef.current) {
        liveVideoRef.current.srcObject = stream;
        liveVideoRef.current.play();
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
          ? "video/webm;codecs=vp9,opus"
          : "video/webm",
      });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });

        if (blob.size > 50 * 1024 * 1024) {
          alert("Recording is too large (max 50MB). Try a shorter clip.");
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          onVideoChange(reader.result);
        };
        reader.readAsDataURL(blob);

        // Cleanup
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (liveVideoRef.current) liveVideoRef.current.srcObject = null;
      };

      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 120) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Camera access denied:", err);
      alert(
        "Camera access is required to record video. Please allow camera access and try again."
      );
    }
  }, [onVideoChange, stopRecording]);

  const removeVideo = useCallback(() => {
    // Cleanup any active streams
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (liveVideoRef.current) liveVideoRef.current.srcObject = null;
    clearInterval(timerRef.current);
    setIsRecording(false);
    onVideoChange(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [onVideoChange]);

  // Recording UI
  if (isRecording) {
    return (
      <div className="space-y-3">
        {/* Live preview */}
        <div className="relative rounded-lg overflow-hidden border-3 border-destructive bg-black">
          <video
            ref={liveVideoRef}
            muted
            playsInline
            className="w-full h-40 object-cover"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2 bg-destructive text-white px-2 py-1 rounded-none border-2 border-foreground text-xs font-bold">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            REC {formatTime(recordingTime)}
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          onClick={stopRecording}
          className="w-full gap-1.5"
        >
          <SquareIcon className="h-3 w-3" />
          Stop Recording
        </Button>
      </div>
    );
  }

  // Preview UI (when video exists)
  if (videoClip) {
    return (
      <div className="relative rounded-lg overflow-hidden border-3 border-foreground">
        <video
          ref={videoPreviewRef}
          src={videoClip}
          controls
          playsInline
          className="w-full h-40 object-cover bg-black"
        />
        <button
          type="button"
          onClick={removeVideo}
          className="absolute top-2 right-2 bg-destructive text-white rounded-none border-2 border-foreground p-1 hover:bg-destructive/90 transition-colors"
        >
          <XIcon className="h-3 w-3" />
        </button>
      </div>
    );
  }

  // Default: choose upload or record
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-3">
        {/* Upload button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-all cursor-pointer"
        >
          <div className="w-8 h-8 bg-accent/10 border-2 border-foreground flex items-center justify-center">
            <UploadIcon className="h-4 w-4 text-accent" />
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-muted-foreground uppercase">
              Upload
            </p>
            <p className="text-[10px] text-muted-foreground/70">Max 50MB</p>
          </div>
        </button>

        {/* Record button */}
        <button
          type="button"
          onClick={() => startRecording()}
          className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-all cursor-pointer"
        >
          <div className="w-8 h-8 bg-primary/10 border-2 border-foreground flex items-center justify-center">
            <CameraIcon className="h-4 w-4 text-primary" />
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-muted-foreground uppercase">
              Record
            </p>
            <p className="text-[10px] text-muted-foreground/70">Max 2 min</p>
          </div>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e.target.files[0])}
      />
    </div>
  );
}
