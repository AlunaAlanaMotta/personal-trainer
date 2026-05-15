import { scheduleUrl, trainingPlans } from "../../data";
import styles from "./styles.module.css";

export function PlansSection() {
  return (
    <section id="planos" className={styles.section} aria-labelledby="plans-title">
      <div className={styles.header}>
        <p className={styles.eyebrow}>Modalidades</p>
        <h2 id="plans-title" className={styles.title}>
          Escolha o formato que encaixa melhor na sua rotina.
        </h2>
        <p className={styles.description}>
          Todos os planos partem da mesma base: avaliação, estratégia,
          acompanhamento e ajustes para você evoluir com clareza.
        </p>
      </div>

      <div className={styles.grid}>
        {trainingPlans.map((plan) => (
          <article key={plan.title} className={styles.card}>
            <p className={styles.tag}>{plan.tag}</p>
            <h3 className={styles.cardTitle}>{plan.title}</h3>
            <p className={styles.cardDescription}>{plan.description}</p>

            <ul className={styles.features}>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <p className={styles.idealFor}>{plan.idealFor}</p>

            <a href={scheduleUrl} className={styles.action}>
              Quero esse plano
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
