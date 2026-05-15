"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { scheduleUrl, trainerProfile } from "../../data";
import styles from "./styles.module.css";

export function TrainerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-visible={isVisible}
      aria-labelledby="trainer-title"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Sobre a personal</p>
          <h2 id="trainer-title" className={styles.title}>
            Treino forte, acompanhamento próximo e resultado sem atalhos.
          </h2>
          <p className={styles.bio}>{trainerProfile.bio}</p>

          <div className={styles.identity}>
            <div>
              <p className={styles.name}>{trainerProfile.name}</p>
              <p className={styles.role}>{trainerProfile.role}</p>
            </div>
            <span className={styles.cref}>{trainerProfile.cref}</span>
          </div>

          <ul className={styles.highlights}>
            {trainerProfile.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <a href={scheduleUrl} className={styles.action}>
            Falar com a personal
          </a>
        </div>

        <div className={styles.visual} aria-label={trainerProfile.name}>
          <div className={styles.energyShape} />
          <div className={styles.photoFrame}>
            <Image
              src={trainerProfile.image}
              alt={trainerProfile.name}
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className={styles.photo}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
