import React, { useState, useRef, useEffect } from "react";
import { PlayIcon, PauseIcon, Volume2Icon } from "lucide-react";

export function AudioPlayer({ src }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const formatTime = (seconds) => {
    if (!seconds || !isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!audioRef.current) {
      const audio = new Audio(src);
      audioRef.current = audio;

      audio.onloadedmetadata = () => setDuration(audio.duration);
      audio.ontimeupdate = () => setProgress(audio.currentTime);
      audio.onended = () => {
        setIsPlaying(false);
        setProgress(0);
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className="flex items-center gap-2 mt-2 p-2 rounded-md bg-primary/5 border border-primary/10"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={togglePlay}
        className="shrink-0 w-7 h-7 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
      >
        {isPlaying ? (
          <PauseIcon className="h-3.5 w-3.5 text-primary" />
        ) : (
          <PlayIcon className="h-3.5 w-3.5 text-primary" />
        )}
      </button>

      <Volume2Icon className="h-3 w-3 text-primary/60 shrink-0" />

      <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-200"
          style={{
            width: duration > 0 ? `${(progress / duration) * 100}%` : "0%",
          }}
        />
      </div>

      <span className="text-[10px] text-muted-foreground tabular-nums min-w-10 text-right">
        {isPlaying ? formatTime(progress) : formatTime(duration)}
      </span>
    </div>
  );
}
