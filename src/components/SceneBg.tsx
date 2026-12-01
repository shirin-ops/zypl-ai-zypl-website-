"use client";
import { useEffect, useRef, useState } from "react";

export type Scene = "data" | "scores" | "swans" | "growth" | "grid" | "pipeline" | "cube" | "wave" | "dist" | "hub" | "rings";

/**
 * Full-bleed background clip from the zypl brand video.
 * The video is pinned to the viewport (position: fixed) but clipped to its section,
 * so while scrolling each section "reveals" its own scene — the visuals change with the story.
 * Loads lazily, pauses off-screen, and falls back to a still frame for reduced motion.
 */
export default function SceneBg({
  scene,
  shade = 0.62,
  pinned = true,
  eager = false,
  fadeLeft = false,
  className = "",
}: { scene: Scene; shade?: number; pinned?: boolean; eager?: boolean; fadeLeft?: boolean; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(eager);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setLoad(true);
        const v = vid.current;
        if (!v) return;
        if (e.isIntersecting && !mq.matches) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (load && !still) vid.current?.play().catch(() => {});
  }, [load, still]);

  const poster = `/video/${scene}.jpg`;
  return (
    <div ref={wrap} aria-hidden className={`scene-bg pointer-events-none absolute inset-0 overflow-hidden bg-[#05090a] ${className}`}>
      <div className={pinned ? "scene-pin" : "absolute inset-0"}>
        {still || !load ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" className="h-full w-full object-cover" />
        ) : (
          <video ref={vid} className="h-full w-full object-cover" src={`/video/${scene}.mp4`} poster={poster} muted loop playsInline autoPlay preload="auto" />
        )}
      </div>
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(5,9,10,${shade}) 0%, rgba(5,9,10,${Math.max(0, shade - 0.2)}) 45%, rgba(5,9,10,${Math.min(1, shade + 0.15)}) 100%)` }} />
      {fadeLeft && <div className="absolute inset-0 bg-gradient-to-r from-[#05090a]/90 via-[#05090a]/55 to-transparent" />}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(19,74,76,.35),transparent_55%)]" />
    </div>
  );
}
