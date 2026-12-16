"use client";

import { useEffect, useRef, useState } from "react";
import "@/features/hero/hero.css";

export function Hero() {
  const [reduced, setReduced] = useState(false);
  const [settled, setSettled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      if (media.matches) {
        setSettled(true);
        videoRef.current?.pause();
      } else {
        void videoRef.current?.play().catch(() => {});
      }
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setSettled(true), 1150);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <section id="portada" className={`hero${settled ? " is-settled" : " is-intro"}`} aria-label="Portada">
      <div className="hero-backdrop">
        <div id="hero-scene" className="scene">
          <video
            ref={videoRef}
            className="hero-video"
            src="/media/videos/portada/hero.mp4"
            poster="/media/images/brochure/the-slope.webp"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            preload="metadata"
            aria-label="Video arquitectónico de portada de Smithdelrio"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-overlay">
        <div className="hero-copy">
          <h1 className="hero-title">Cada metro<br /> tiene propósito<span>.</span></h1>
          <p className="hero-sub">
            Diseñamos arquitectura contemporánea, estructuras, interiores y proyectos urbanos en Huancayo y Chachapoyas.
          </p>
        </div>
      </div>
    </section>
  );
}
