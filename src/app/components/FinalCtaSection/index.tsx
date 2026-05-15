import { footerLinks, scheduleUrl, trainerProfile, whatsappUrl } from "../../data";
import styles from "./styles.module.css";

export function FinalCtaSection() {
  return (
    <>
      <section className={styles.cta} aria-labelledby="final-cta-title">
        <div className={styles.ctaInner}>
          <p className={styles.eyebrow}>Pronta para começar?</p>
          <h2 id="final-cta-title" className={styles.title}>
            O melhor treino é o que você consegue manter.
          </h2>
          <p className={styles.description}>
            Agende uma avaliação e receba uma direção clara para sair da dúvida
            e começar com estratégia.
          </p>
          <div className={styles.actions}>
            <a href={scheduleUrl} className={styles.primaryAction}>
              Agendar avaliação
            </a>
            <a href={whatsappUrl} className={styles.secondaryAction}>
              Tirar dúvidas
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <p className={styles.brand}>{trainerProfile.name}</p>
            <p className={styles.meta}>
              {trainerProfile.role} · {trainerProfile.cref}
            </p>
          </div>

          <nav className={styles.nav} aria-label="Navegação do rodapé">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <p className={styles.copy}>
            © {new Date().getFullYear()} {trainerProfile.name}. Todos os
            direitos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
