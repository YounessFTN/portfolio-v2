import Image from "next/image";
import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { contact, person } from "@/resources";
import styles from "./Hero.module.scss";

export const Hero = () => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <span className={styles.watermark} aria-hidden="true">
      dev
    </span>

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
