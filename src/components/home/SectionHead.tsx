import styles from "./Sections.module.scss";

interface SectionHeadProps {
  index: string;
  label: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "start" | "center";
  as?: "h1" | "h2";
  tone?: "default" | "inverse";
}

/** "(02) — Réalisations" label + two-tone title, shared by the home sections. */
export const SectionHead = ({
  index,
  label,
  title,
  accent,
  description,
  action,
  align = "start",
  as: Heading = "h2",
  tone = "default",
}: SectionHeadProps) => (
  <div
    className={`${styles.head} ${align === "center" ? styles.headCenter : ""} ${
      tone === "inverse" ? styles.inverse : ""
    }`}
  >
    <div className={styles.headText}>
      <span className={styles.label}>
        ({index}) — {label}
      </span>
      <Heading className={styles.title}>
        {title}
        {accent && <span className={styles.titleMuted}> {accent}</span>}
      </Heading>
      {description && <p className={styles.description}>{description}</p>}
    </div>
    {action}
  </div>
);
