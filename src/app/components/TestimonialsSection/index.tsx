import { testimonials } from "../../data";
import styles from "./styles.module.css";

export function TestimonialsSection() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.header}>
        <p className={styles.eyebrow}>Depoimentos</p>
        <h2 id="testimonials-title" className={styles.title}>
          Gente real, rotina real, evolução que continua.
        </h2>
      </div>

      <div className={styles.grid}>
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className={styles.card}>
            <p className={styles.result}>{testimonial.result}</p>
            <blockquote className={styles.quote}>
              “{testimonial.quote}”
            </blockquote>
            <div className={styles.footer}>
              <div>
                <p className={styles.name}>{testimonial.name}</p>
                <p className={styles.goal}>{testimonial.goal}</p>
              </div>
              <span className={styles.modality}>{testimonial.modality}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
