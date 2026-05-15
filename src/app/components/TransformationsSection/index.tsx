import Image from "next/image";
import { transformations } from "../../data";
import styles from "./styles.module.css";

export function TransformationsSection() {
  return (
    <section id="transformacoes" className={styles.section}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Transformações reais</p>
          <h2 className={styles.title}>Evolução que aparece no espelho.</h2>
        </div>
        <p className={styles.description}>
          Cada plano combina avaliação, progressão de carga, ajustes semanais e
          acompanhamento para manter consistência.
        </p>
      </div>

      <div className={styles.grid}>
        {transformations.map((item) => (
          <article key={item.name} className={styles.card} tabIndex={0}>
            <div className={styles.cardInner}>
              <div className={styles.cardFace}>
                <Image
                  src={item.before}
                  alt={`Antes de ${item.name}`}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={styles.image}
                />
                <div className={styles.beforeOverlay} />
                <div className={styles.cardContent}>
                  <p className={styles.cardLabel}>Antes</p>
                  <h3 className={styles.cardTitle}>{item.name}</h3>
                  <p className={styles.cardText}>{item.period}</p>
                </div>
              </div>

              <div className={`${styles.cardFace} ${styles.cardBack}`}>
                <Image
                  src={item.after}
                  alt={`Depois de ${item.name}`}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={styles.image}
                />
                <div className={styles.afterOverlay} />
                <div className={styles.cardContent}>
                  <p className={styles.cardLabel}>Depois</p>
                  <h3 className={styles.cardTitle}>{item.result}</h3>
                  <p className={styles.cardText}>
                    Resultado construído com treino inteligente, rotina
                    acompanhada e metas possíveis.
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
