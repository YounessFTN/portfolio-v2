import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { about, contact, person, saas, work } from "@/resources";
import { getPosts } from "@/utils/utils";
import { HeroBackground } from "./HeroBackground";
import { HeroThemeButton } from "./HeroThemeButton";
import styles from "./Hero.module.scss";

const nav = [
  { label: "Projets", href: work.path },
  { label: "À propos", href: about.path },
  { label: "Services", href: saas.path },
  { label: "Contact", href: contact.path },
];

const services = ["SaaS", "MVP", "Applications métier", "Suivi et évolutions"];

// Real products shown next to the button, in place of reviews.
const products = [
  { name: "Rzner", letter: "R", color: "#0b0b0f" },
  { name: "Qoul", letter: "Q", color: "#16a34a" },
  { name: "Sabriom", letter: "S", color: "#ea580c" },
  { name: "Elementor MCP", letter: "E", color: "#c026d3" },
];

export const Hero = () => {
  const projectCount = getPosts(["src", "app", "work", "projects"]).length;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroBackground className={styles.background} />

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

      <div className={styles.intro}>
        <p className={styles.lede}>
          Développeur full stack à Lyon, je conçois et mets en ligne vos SaaS, MVP et applications
          web.
        </p>
        <span className={styles.rule} aria-hidden="true" />
        <div className={styles.actions}>
          <Link href={contact.path} className={styles.cta}>
            <span className={styles.ctaIcon}>
              <Icon name="arrowUpRight" size="s" />
            </span>
            <span className={styles.ctaLabel}>Discutons</span>
          </Link>
          <Link href="#projets" className={styles.proof}>
            <span className={styles.avatars} aria-hidden="true">
              {products.map((product) => (
                <span key={product.name} style={{ background: product.color }}>
                  {product.letter}
                </span>
              ))}
            </span>
            <span className={styles.proofText}>
              <strong>{projectCount} projets</strong>
              <span>en production</span>
            </span>
          </Link>
        </div>
      </div>

      <Image
        src="/images/youness-portrait-laptop.webp"
        alt={`${person.name}, développeur full stack freelance, au travail sur son ordinateur`}
        width={1400}
        height={1425}
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
        className={styles.portrait}
      />

      <div className={styles.footer}>
        <h1 id="hero-title" className={styles.title}>
          Youness Fatine
          <span className={styles.srOnly}>, développeur full stack freelance à Lyon</span>
        </h1>
        <ul className={styles.services}>
          {services.map((service, index) => (
            <Fragment key={service}>
              {index > 0 && (
                <li className={styles.dot} aria-hidden="true">
                  •
                </li>
              )}
              <li>{service}</li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
};
