import styles from "./guides.module.scss";

type GuideHeroProps = {
  index: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  description: React.ReactNode;
};

/** Dark rounded panel at the top of the page, as on Arcline's service pages. */
export const GuideHero = ({ index, title, accent, description }: GuideHeroProps) => (
  <header className={styles.hero}>
    <div className={styles.heroGlow} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
    <div className={styles.heroContent}>
      <span className={styles.heroIndex}>{index}</span>
      <h1 className={styles.heroTitle}>
        {title}
        {accent && <span> {accent}</span>}
      </h1>
      <p className={styles.heroText}>{description}</p>
    </div>
  </header>
);
