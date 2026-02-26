"use client";
import { useRef, useState, useCallback, useEffect } from "react";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

interface VideoPlayerProps {
  src: string;
  title: string;
  tips?: string | null;
  onComplete?: () => void;
  onNext?: () => void;
}

export const VideoPlayer = ({ src, title, tips, onComplete, onNext }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else { v.pause(); setIsPlaying(false); }
  }, []);

  const replay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play();
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress((v.currentTime / v.duration) * 100 || 0);
    const onEnd = () => { setIsPlaying(false); onComplete?.(); };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => { v.removeEventListener("timeupdate", onTime); v.removeEventListener("ended", onEnd); };
  }, [onComplete]);

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-tv-lg font-bold mb-4">{title}</h2>
      <div className="flex gap-8 flex-1 min-h-0">
        <div className="flex-1 flex flex-col">
          <div className="relative bg-black rounded-2xl overflow-hidden flex-1">
            <video ref={videoRef} src={src} className="w-full h-full object-contain" playsInline preload="metadata" />
          </div>
          <div className="w-full bg-surface-dark rounded-full h-3 mt-4">
            <div className="bg-accent h-3 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex gap-4 mt-4 justify-center">
            <button data-focus-index="0" className="tv-btn flex items-center gap-3" onClick={togglePlay}>
              {isPlaying ? <Pause size={28} /> : <Play size={28} />} {isPlaying ? "Pause" : "Play"}
            </button>
            <button data-focus-index="1" className="tv-btn flex items-center gap-3" onClick={replay}>
              <RotateCcw size={28} /> Replay
            </button>
            {onNext && (
              <button data-focus-index="2" className="tv-btn bg-accent flex items-center gap-3" onClick={onNext}>
                <SkipForward size={28} /> Next
              </button>
            )}
          </div>
        </div>
        {tips && (
          <div className="w-80 tv-card flex-shrink-0">
            <h3 className="text-tv-sm font-bold text-accent mb-4">Tips</h3>
            <p className="text-tv-xs leading-relaxed">{tips}</p>
          </div>
        )}
      </div>
    </div>
  );
};
