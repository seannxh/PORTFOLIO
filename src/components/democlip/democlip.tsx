import React, { useEffect, useRef, useState } from "react";
import LoadingImage from "../loadingimage/loadingimage";

interface DemoClipProps {
  title: string;
  image: string;
  clip?: string;
}

// The still picture always shows first. The clip loads only once the tile is on
// screen, and never for visitors who ask for less motion or less data.
const DemoClip: React.FC<DemoClipProps> = ({ title, image, clip }) => {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedByVisitor = useRef(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!clip || !box.current || saveData || lessMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.current?.pause();
        } else {
          setWanted(true);
          if (!pausedByVisitor.current) video.current?.play().catch(() => {});
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [clip]);

  useEffect(() => {
    if (!wanted || !video.current) return;
    video.current.muted = true;
    video.current.play().catch(() => {});
  }, [wanted]);

  const toggle = () => {
    pausedByVisitor.current = !paused;
    setPaused(!paused);
    if (paused) video.current?.play().catch(() => {});
    else video.current?.pause();
  };

  return (
    <div ref={box} className="relative w-full aspect-[16/10] p-3">
      <LoadingImage src={image} alt={title} loading="lazy" className="w-full h-full object-cover rounded-lg" />
      {wanted && (
        <video
          ref={video}
          src={`${import.meta.env.BASE_URL}${clip}`}
          muted
          loop
          playsInline
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
          className={`absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] object-cover rounded-lg transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${paused ? "Play" : "Pause"} the ${title} demo`}
          className="absolute bottom-5 right-5 w-7 h-7 flex items-center justify-center rounded-full bg-purple-800 text-white text-xs opacity-80 hover:opacity-100 focus-visible:opacity-100 transition"
        >
          <svg viewBox="0 0 10 10" className="w-3 h-3" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M2 1l7 4-7 4z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
          </svg>
        </button>
      )}
    </div>
  );
};

export default DemoClip;
