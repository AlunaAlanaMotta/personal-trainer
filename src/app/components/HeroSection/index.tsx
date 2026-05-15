"use client";

import { useEffect, useRef } from "react";
import { scheduleUrl } from "../../data";
import styles from "./styles.module.css";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.play().catch(() => {
      // The poster remains visible if the browser blocks or delays autoplay.
    });
  }, []);

  return (
    <section className={styles.hero}>
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=80"
      >
        <source
          src="https://videos.pexels.com/video-files/12188781/12188781-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className={styles.overlay} />
      <div className={styles.fade} />

      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Treino personalizado</p>
          <h1 className={styles.title}>
            Corpo forte.
            <span>Rotina possível.</span>
          </h1>
          <p className={styles.description}>
            Acompanhamento presencial e online para quem quer emagrecer, ganhar
            massa e treinar com estratégia, sem improviso.
          </p>
          <div className={styles.actions}>
            <a href={scheduleUrl} className={styles.primaryAction}>
              Agendar avaliação
            </a>
            <a href="#transformacoes" className={styles.secondaryAction}>
              Ver resultados
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
