import { methodSteps } from "../../data";
import styles from "./styles.module.css";

export function MethodSection() {
  return (
    <section id="metodo" className={styles.section} aria-labelledby="method-title">
      <div className={styles.header}>
        <p className={styles.eyebrow}>Método de treino</p>
        <h2 id="method-title" className={styles.title}>
          Um processo simples para transformar esforço em evolução.
        </h2>
      </div>

      <div className={styles.steps}>
        {methodSteps.map((step) => (
          <article key={step.number} className={styles.step}>
            <span className={styles.number}>{step.number}</span>
            <div className={styles.line} />
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
