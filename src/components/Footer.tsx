import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { about, contact, cv, guides, person, saas, social, work } from "@/resources";
import styles from "./Footer.module.scss";

const columns = [
  {
    title: "Navigation",
    links: [
      { label: "Projets", href: work.path },
      { label: "Services", href: saas.path },
      { label: "À propos", href: about.path },
      { label: "Contact", href: contact.path },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Création de SaaS", href: saas.path },
      { label: "Guides", href: guides.path },
      { label: "Créer un SaaS", href: `${guides.path}/comment-creer-un-saas` },
      { label: "Prix d'un SaaS", href: `${guides.path}/prix-creation-saas` },
      { label: "CV", href: cv.path },
      { label: "Réserver un appel", href: contact.calendar.link },
    ],
  },
  {
    title: "Réseaux",
    links: social
      .filter((item) => item.link && item.name !== "Resume")
      .map((item) => ({ label: item.name, href: item.link })),
  },
];

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <p>
              Développeur full stack freelance à Lyon. Je conçois et mets en ligne des SaaS, des MVP
              et des applications web métier.
            </p>
            <a href={contact.calendar.link} className={styles.pill}>
              Réserver un appel
              <span>
                <Icon name="arrowUpRight" size="xs" />
              </span>
            </a>
          </div>
          <nav className={styles.columns} aria-label="Liens du pied de page">
            {columns.map((column) => (
              <div key={column.title} className={styles.column}>
                <span className={styles.columnTitle}>{column.title}</span>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {isExternal(link.href) ? (
                        <a
                          href={link.href}
                          {...(link.href.startsWith("http")
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className={styles.wordmark} aria-hidden="true">
          youness
        </p>

        <div className={styles.bottom}>
          <span>
            © {currentYear} {person.name}. Tous droits réservés.
          </span>
          <span>Conçu et développé à Lyon.</span>
        </div>
      </div>
    </footer>
  );
};
