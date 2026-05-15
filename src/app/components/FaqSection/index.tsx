import { faqItems } from "../../data";
import styles from "./styles.module.css";

export function FaqSection() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>FAQ</p>
          <h2 id="faq-title" className={styles.title}>
            Perguntas que aparecem antes de começar.
          </h2>
          <p className={styles.description}>
            O objetivo é deixar tudo claro antes da primeira avaliação: formato,
            adaptação do treino e expectativas reais.
          </p>
        </div>

        <div className={styles.list}>
          {faqItems.map((item, index) => (
            <details key={item.question} className={styles.item} open={index === 0}>
              <summary className={styles.question}>
                <span>{item.question}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
