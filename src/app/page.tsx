import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { HeroSection } from "./components/HeroSection";
import { MethodSection } from "./components/MethodSection";
import { PlansSection } from "./components/PlansSection";
import { Reveal } from "./components/Reveal";
import { StatsSection } from "./components/StatsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { TrainerSection } from "./components/TrainerSection";
import { TransformationsSection } from "./components/TransformationsSection";
import { WhatsAppButton } from "./components/WhatsAppButton";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <HeroSection />
      <div className={styles.content}>
        <Reveal>
          <TrainerSection />
        </Reveal>
        <Reveal>
          <MethodSection />
        </Reveal>
        <Reveal>
          <StatsSection />
        </Reveal>
        <Reveal>
          <PlansSection />
        </Reveal>
        <Reveal>
          <TransformationsSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <FaqSection />
        </Reveal>
        <Reveal>
          <FinalCtaSection />
        </Reveal>
      </div>
      <WhatsAppButton />
    </main>
  );
}
