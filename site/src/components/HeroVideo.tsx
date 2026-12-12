"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "./motion";

const SRC = "/media/hero-crystal.mp4";
const POSTER = "/media/hero-crystal.webp";

/**
 * A crystal blooming behind the hero (the Startite mineral): plays silently in a loop, or stays a still picture.
 * The video is set muted from code because React does not write the muted attribute in the HTML,
 * and browsers only autoplay a muted video.
 */
export function HeroVideo({ className }: { readonly className?: string | undefined }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || prefersStill()) return;
    video.muted = true;
    video.src = SRC;
    video.play().catch(() => {
      // Autoplay refused (low power mode, for example): the poster stays, nothing else to do.
    });
  }, []);

  return <video ref={ref} className={className} poster={POSTER} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
