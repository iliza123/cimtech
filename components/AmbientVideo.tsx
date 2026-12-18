"use client";

import { useEffect, useRef } from "react";

type AmbientVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  /** Playback speed. Default 1. Homepage hero uses ~0.45 for a calmer feel. */
  playbackRate?: number;
  /** When set, loop only this window (seconds). Falls back to full loop. */
  segment?: { start: number; end: number };
  /** Visual opacity of the video layer (0–1). */
  opacity?: number;
};

/**
 * Muted ambient background video with optional slow-mo and segment looping.
 * Respects prefers-reduced-motion (stays on poster / hidden).
 */
export function AmbientVideo({
  src,
  poster,
  className = "",
  playbackRate = 1,
  segment,
  opacity = 1,
}: AmbientVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      el.pause();
      el.style.display = "none";
      return;
    }

    const start = segment?.start ?? 0;
    const end = segment?.end;

    const applyRate = () => {
      try {
        el.playbackRate = playbackRate;
      } catch {
        /* some browsers reject extreme rates */
      }
    };

    const onLoaded = () => {
      applyRate();
      if (start > 0 && el.currentTime < start) {
        el.currentTime = start;
      }
      void el.play().catch(() => {
        /* autoplay may be blocked — poster remains */
      });
    };

    const onTimeUpdate = () => {
      if (end == null) return;
      if (el.currentTime >= end) {
        el.currentTime = start;
        void el.play().catch(() => undefined);
      }
    };

    el.addEventListener("loadedmetadata", onLoaded);
    el.addEventListener("timeupdate", onTimeUpdate);
    applyRate();

    return () => {
      el.removeEventListener("loadedmetadata", onLoaded);
      el.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [playbackRate, segment?.start, segment?.end, src]);

  return (
    <video
      ref={ref}
      className={["absolute inset-0 h-full w-full object-cover", className]
        .filter(Boolean)
        .join(" ")}
      style={{ opacity }}
      autoPlay
      muted
      loop={segment == null}
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
