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

/** Grid of guide cards: number, title, summary, reading time. */
export const GuideCards = ({ exclude = [], limit, as: Title = "h3" }: GuideCardsProps) => {
  const guides = getGuides()
    .filter((guide) => !exclude.includes(guide.slug))
    .slice(0, limit);

  return (
    <ul className={styles.cards}>
      {guides.map((guide, index) => (
        <li key={guide.slug}>
          <Link href={`/guides/${guide.slug}`} className={styles.card}>
            <span className={styles.cardMeta}>
              ({String(index + 1).padStart(2, "0")}) · {readingTime(guide.content)} min
            </span>
            <Title className={styles.cardTitle}>{guide.metadata.label || guide.metadata.title}</Title>
            <p>{guide.metadata.summary}</p>
            <span className={styles.cardMore}>
              Lire le guide <Icon name="arrowUpRight" size="xs" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};
