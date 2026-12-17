import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import styles from "./PageHero.module.scss";

type Action = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  icon?: string;
};

type PageHeroProps = {
  label: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  description?: React.ReactNode;
  actions?: Action[];
  /** Shown on the right of the card (photo, cover…). */
  aside?: React.ReactNode;
  /** Extra content under the actions (tags, meta…). */
  children?: React.ReactNode;
};

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/**
 * Blue rounded card at the top of inner pages, in the style of the home hero,
 * so every page opens the same way under the floating navigation.
 */
export const PageHero = ({
  label,
  title,
  accent,
  description,
  actions,
  aside,
  children,
}: PageHeroProps) => (
  <header className={`${styles.hero} ${aside ? styles.withAside : ""}`}>
    <div className={styles.inner}>
      <div className={styles.text}>
        <span className={styles.label}>{label}</span>
        <h1 className={styles.title}>
          {title}
          {accent && <span className={styles.accent}> {accent}</span>}
        </h1>
        {description && <p className={styles.description}>{description}</p>}
        {actions && actions.length > 0 && (
          <div className={styles.actions}>
            {actions.map((action) => {
              const className = action.variant === "secondary" ? styles.secondary : styles.primary;
              const content = (
                <>
                  {action.icon && <Icon name={action.icon} size="s" />}
                  {action.label}
                  {action.variant !== "secondary" && (
                    <span className={styles.arrow} aria-hidden="true">
                      <Icon name="arrowUpRight" size="xs" />
                    </span>
                  )}
                </>
              );
              return isExternal(action.href) ? (
                <a key={action.label} href={action.href} className={className}>
                  {content}
                </a>
              ) : (
                <Link key={action.label} href={action.href} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        )}
        {children}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  </header>
);
