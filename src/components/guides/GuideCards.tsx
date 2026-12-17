import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { getGuides, readingTime } from "@/utils/guides";
import styles from "./guides.module.scss";

type GuideCardsProps = {
  /** Slugs to leave out (the guide being read). */
  exclude?: string[];
  /** Maximum number of cards. */
  limit?: number;
  /** Heading level of each card title. */
  as?: "h2" | "h3";
};

/** Grid of guide cards: dark visual with the guide number, then title and summary. */
export const GuideCards = ({ exclude = [], limit, as: Title = "h3" }: GuideCardsProps) => {
  const all = getGuides();
  const guides = all.filter((guide) => !exclude.includes(guide.slug)).slice(0, limit);

  return (
    <ul className={styles.cards}>
      {guides.map((guide) => {
        const number = String(all.indexOf(guide) + 1).padStart(2, "0");
        return (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className={styles.card}>
              <span className={styles.cardVisual} aria-hidden="true">
                <span>{number}</span>
              </span>
              <span className={styles.cardBody}>
                <span className={styles.cardMeta}>
                  Guide {number} · {readingTime(guide.content)} min de lecture
                </span>
                <Title className={styles.cardTitle}>
                  {guide.metadata.label || guide.metadata.title}
                </Title>
                <span className={styles.cardText}>{guide.metadata.summary}</span>
                <span className={styles.cardMore}>
                  Lire le guide
                  <span>
                    <Icon name="arrowUpRight" size="xs" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
