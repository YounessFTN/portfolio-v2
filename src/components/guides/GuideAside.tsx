import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { contact } from "@/resources";
import styles from "./guides.module.scss";

/** Sticky dark card next to the article, like Arcline's "Starting at" card. */
export const GuideAside = () => (
  <aside className={styles.aside} aria-label="Démarrer votre projet">
    <div className={styles.asideCard}>
      <span className={styles.asideLabel}>Votre projet</span>
      <p className={styles.asideTitle}>Appel découverte offert</p>
      <p className={styles.asideTags}>Cadrage · Devis sous 48 h · Sans engagement</p>
      <Link href={contact.path} className={styles.asideButton}>
        Démarrer mon projet
        <span aria-hidden="true">
          <Icon name="arrowUpRight" size="xs" />
        </span>
      </Link>
      <a href={contact.calendar.link} className={styles.asideLink}>
        Réserver un appel d'une heure
      </a>
    </div>
  </aside>
);
