import Image from "next/image";
import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { about, contact, person, saas, work } from "@/resources";
import { HeroThemeButton } from "./HeroThemeButton";
import styles from "./Hero.module.scss";

const nav = [
  { label: "Projets", href: work.path },
  { label: "À propos", href: about.path },
  { label: "Services", href: saas.path },
  { label: "Contact", href: contact.path },
];

export const Hero = () => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <span className={styles.watermark} aria-hidden="true">
      dev
    </span>

    <nav className={styles.nav} aria-label="Navigation principale">
      <Link href="/" className={styles.logo} aria-label={`${person.name}, accueil`}>
        <svg viewBox="0 0 48 32" aria-hidden="true">
          <path d="M16 2h10L12 30H2zM36 2h10L32 30H22z" />
        </svg>
      </Link>
      <span className={styles.navDivider} aria-hidden="true" />
      <ul className={styles.navLinks}>
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <div className={styles.navActions}>
        <a href="/images/CV-Youness-Fatine.pdf" download className={styles.cv}>
          <Icon name="download" size="s" />
          Télécharger le CV
        </a>
        <HeroThemeButton className={styles.themeButton} />
      </div>
    </nav>

    <div className={styles.content}>
      <p className={styles.eyebrow}>
        Développeur Full Stack <span aria-hidden="true">|</span> Freelance à Lyon
      </p>

      <h1 id="hero-title" className={styles.title}>
        Vos idées,
        <span className={styles.titleAccent}>mises en ligne.</span>
      </h1>

      <div className={styles.bottom}>
        <p className={styles.lede}>
          Je conçois et développe des SaaS, des MVP et des applications web sur mesure, simples,
          rapides et prêts à vendre.
        </p>
        <Link href="#projets" className={styles.more}>
          Voir mes projets
          <Icon name="arrowRight" size="m" />
        </Link>
      </div>
    </div>

    <Image
      src="/images/youness-portrait-laptop.webp"
      alt={`${person.name}, développeur full stack freelance, au travail sur son ordinateur`}
      width={1400}
      height={1425}
      sizes="(max-width: 1024px) 100vw, 60vw"
      priority
      className={styles.portrait}
    />

    <Link href="#projets" className={`${styles.rail} ${styles.railLeft}`}>
      <span>Défiler</span>
      <i aria-hidden="true" />
    </Link>
    <Link href={contact.path} className={`${styles.rail} ${styles.railRight}`}>
      <span>Discutons</span>
      <i aria-hidden="true" />
      <b aria-hidden="true" />
    </Link>
  </section>
);
