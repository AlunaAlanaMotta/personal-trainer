import { stats } from "../../data";
import { AnimatedCounter } from "../AnimatedCounter";
import styles from "./styles.module.css";

export function StatsSection() {
  return (
    <section className={styles.stats} aria-label="Resultados em números">
      {stats.map((stat) => (
        <div key={stat.label} className={styles.card}>
          <p className={styles.value}>
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className={styles.label}>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}
