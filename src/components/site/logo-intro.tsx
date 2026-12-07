"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { routeLocale } from "@/lib/locale";

const SEEN = "neurozehn-logo-intro";
const MAX_MS = 5000;

/**
 * Plays the approved animated logo once per browser session, on the home page
 * only. Progressive enhancement: the page is fully rendered underneath, the
 * overlay is skipped for reduced-motion users and when video cannot play, and
 * it can always be dismissed.
 */
export function LogoIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "playing" | "leaving">("idle");
  const video = useRef<HTMLVideoElement>(null);
  const isHome = routeLocale(pathname).path === "/";

  useEffect(() => {
    if (!isHome) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    try {
      if (reduce.matches || sessionStorage.getItem(SEEN)) return;
      sessionStorage.setItem(SEEN, "1");
    } catch {
      return;
    }
    const start = window.setTimeout(() => setPhase("playing"), 0);
    const stop = window.setTimeout(() => setPhase("leaving"), MAX_MS);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(stop);
    };
  }, [isHome]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => setPhase("idle"), 400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "playing") {
      video.current?.play().catch(() => setPhase("leaving"));
    }
  }, [phase]);

  if (phase === "idle") return null;
  const dismiss = () => setPhase("leaving");
  return (
    <div
      className="logo-intro"
      data-leaving={phase === "leaving"}
      role="presentation"
    >
      <video
        ref={video}
        src="/brand/neurozehn-logo-animated.mp4"
        poster="/brand/neurozehn-logo-poster.jpg"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onEnded={dismiss}
        onError={dismiss}
      />
      <button type="button" onClick={dismiss}>
        Skip intro
      </button>
    </div>
  );
}
