import Image from "next/image";
import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { contact, person } from "@/resources";
import styles from "./Hero.module.scss";

export const Hero = () => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <span className={styles.watermark} aria-hidden="true">
      SaaS
    </span>

    <div className={styles.inner}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          Développeur full stack <span aria-hidden="true">|</span> Freelance à Lyon
        </p>

        <h1 id="hero-title" className={styles.title}>
          Votre SaaS, de l'idée
          <span className={styles.titleAccent}> à la mise en ligne.</span>
        </h1>

        <div className={styles.bottom}>
          <p className={styles.lede}>
            Je suis {person.firstName}. Je conçois et développe des SaaS, des MVP et des applications
            web sur mesure, simples, rapides et prêts à vendre.
          </p>
          <div className={styles.actions}>
            <Link href={contact.path} className={styles.primary}>
              Démarrer un projet
            </Link>
            <Link href="#projets" className={styles.secondary}>
              Voir mes projets <Icon name="arrowRight" size="s" />
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.portrait}>
        <Image
          src="/images/youness-detoure.webp"
          alt={`${person.name}, développeur full stack freelance`}
          width={750}
          height={730}
          sizes="(max-width: 768px) 90vw, 640px"
          priority
        />

        <Link href="/work/rzner" className={styles.featured}>
          <span className={styles.featuredThumb}>
            <Image
              src="/images/projects/rzner/01-cover.webp"
              alt=""
              width={1920}
              height={1440}
              sizes="96px"
            />
          </span>
          <span className={styles.featuredText}>
            <span className={styles.featuredLabel}>
              <span className={styles.liveDot} aria-hidden="true" />
              Projet à la une
            </span>
            <strong>Rzner</strong>
            <span>Le webmail pro sur votre domaine</span>
          </span>
          <Icon name="arrowUpRight" size="s" />
        </Link>
      </div>
    </div>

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
