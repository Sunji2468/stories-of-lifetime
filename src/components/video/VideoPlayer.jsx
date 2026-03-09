import React, { useRef, useState } from "react";
import { PlayIcon, MaximizeIcon } from "lucide-react";

export function VideoPlayer({ src }) {
  const videoRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(true);

  const handlePlay = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.play();
      setShowOverlay(false);
    }
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      }
    }
  };

  return (
    <div
      className="relative mt-2 rounded-md overflow-hidden border-3 border-foreground bg-black"
      onClick={(e) => e.stopPropagation()}
    >
      <video
        ref={videoRef}
        src={src}
        controls
        playsInline
        className="w-full h-36 object-cover"
        onPlay={() => setShowOverlay(false)}
        onPause={() => setShowOverlay(true)}
        onEnded={() => setShowOverlay(true)}
      />

      {/* Play overlay */}
      {showOverlay && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
          <button
            type="button"
            onClick={handlePlay}
            className="pointer-events-auto w-10 h-10 bg-primary border-2 border-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-[2px_2px_0px_0px_rgba(18,18,18,1)]"
          >
            <PlayIcon className="h-5 w-5 text-foreground fill-foreground" />
          </button>
        </div>
      )}

      {/* Fullscreen button */}
      <button
        type="button"
        onClick={handleFullscreen}
        className="absolute top-2 right-2 w-6 h-6 bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
      >
        <MaximizeIcon className="h-3 w-3 text-white" />
      </button>
    </div>
  );
}
