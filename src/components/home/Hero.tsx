import Image from "next/image";
import Link from "next/link";
import { Avatar, Button, Icon, Text } from "@once-ui-system/core";
import { about, contact, person } from "@/resources";
import styles from "./Hero.module.scss";

/** Rzner, the product showcased in the hero. */
const rzner = {
  name: "Rzner",
  href: "/work/rzner",
  site: "https://www.rzner.com",
  domain: "rzner.com",
  tagline: "Le webmail pour toutes vos adresses pro, sur votre propre nom de domaine.",
  cover: "/images/projects/rzner/01-cover.webp",
  features: "/images/projects/rzner/02-fonctionnalites.webp",
  claude: "/images/projects/rzner/03-claude.webp",
  alt: "Page d'accueil de Rzner, webmail SaaS pour adresses e-mail professionnelles sur son propre nom de domaine",
  facts: [
    { value: "Next.js 16", label: "App Router" },
    { value: "MCP", label: "Serveur pour Claude" },
    { value: "9 € HT", label: "par mois et par espace" },
  ],
  stack: ["Next.js", "Prisma", "PostgreSQL", "Resend", "MCP"],
};

export type HeroVariant = "split" | "showcase" | "bento";

/** Variant shown on the home page. */
export const HERO_VARIANT: HeroVariant = "showcase";

const Identity = () => (
  <Link href={about.path} className={styles.identity}>
    <Avatar src={person.avatar} size="m" />
    <span>
      <Text as="span" variant="label-strong-m" onBackground="neutral-strong">
        {person.name}
      </Text>
      <Text as="span" variant="body-default-s" onBackground="neutral-weak">
        Développeur full stack freelance · Lyon
      </Text>
    </span>
  </Link>
);

const Highlight = ({ children }: { children: React.ReactNode }) => (
  <span className={styles.highlight}>
    {children}
    <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 13 C 70 4, 150 4, 297 9" pathLength="1" />
    </svg>
  </span>
);

const Actions = ({ center }: { center?: boolean }) => (
  <div className={`${styles.actions} ${center ? styles.center : ""}`}>
    <Button href={contact.path} size="l" data-border="rounded" arrowIcon>
      Démarrer un projet
    </Button>
    {contact.calendar.display && (
      <Button
        href={contact.calendar.link}
        size="l"
        variant="secondary"
        data-border="rounded"
        prefixIcon="calendar"
      >
        Réserver un appel
      </Button>
    )}
  </div>
);

const Reassurance = () => (
  <Text as="p" variant="body-default-s" onBackground="neutral-weak" wrap="balance">
    {contact.responseTime} · Devis sous 48 h · Partout en France
  </Text>
);

const LiveBadge = () => (
  <span className={styles.live}>
    <span className={styles.liveDot} aria-hidden="true" />
    En production
  </span>
);

const BrowserWindow = ({ priority = true }: { priority?: boolean }) => (
  <div className={styles.window}>
    <div className={styles.chrome}>
      <span className={styles.dots} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className={styles.url}>
        <Icon name="globe" size="xs" onBackground="neutral-weak" />
        {rzner.domain}
      </span>
      <LiveBadge />
    </div>
    <div className={styles.screenshotFrame}>
      <Image
        src={rzner.cover}
        alt={rzner.alt}
        width={1920}
        height={1440}
        sizes="(max-width: 1024px) 100vw, 1024px"
        priority={priority}
        className={styles.screenshot}
      />
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* A. Split : texte à gauche, Rzner dans une fenêtre de navigateur     */
/* ------------------------------------------------------------------ */

export const HeroSplit = ({ priority = true }: { priority?: boolean }) => (
  <section className={styles.split} aria-labelledby="hero-split-title">
    <div className={styles.copy}>
      <Identity />
      <h1 id="hero-split-title" className={styles.title}>
        Je construis des SaaS <Highlight>qui tournent</Highlight>.
      </h1>
      <Text
        as="p"
        variant="heading-default-l"
        onBackground="neutral-medium"
        className={styles.lede}
      >
        La preuve : Rzner, mon propre webmail SaaS, conçu, codé et mis en production de bout en
        bout. Je fais la même chose pour votre produit, de l'idée aux premiers abonnés.
      </Text>
      <Actions />
      <Reassurance />
    </div>

    <figure className={styles.splitFigure}>
      <BrowserWindow priority={priority} />
      <Link href={rzner.href} className={styles.floatingCard}>
        <Text as="span" variant="label-strong-s" onBackground="brand-medium">
          Projet phare
        </Text>
        <Text as="span" variant="heading-strong-s" onBackground="neutral-strong">
          {rzner.name}
        </Text>
        <Text as="span" variant="body-default-xs" onBackground="neutral-weak">
          Webmail pro sur votre domaine
        </Text>
        <span className={styles.floatingLink}>
          Étude de cas <Icon name="arrowRight" size="xs" />
        </span>
      </Link>
    </figure>
  </section>
);

/* ------------------------------------------------------------------ */
/* B. Vitrine : titre centré, grande scène Rzner en dessous            */
/* ------------------------------------------------------------------ */

export const HeroShowcase = ({ priority = true }: { priority?: boolean }) => (
  <section className={styles.showcase} aria-labelledby="hero-showcase-title">
    <div className={styles.showcaseCopy}>
      <Link href={rzner.href} className={styles.announce}>
        <span className={styles.announceTag}>Nouveau</span>
        <Text as="span" variant="label-default-s" onBackground="neutral-strong">
          Découvrez Rzner, mon webmail SaaS
        </Text>
        <Icon name="arrowRight" size="xs" onBackground="neutral-weak" />
      </Link>

      <h1 id="hero-showcase-title" className={`${styles.title} ${styles.titleCenter}`}>
        Votre SaaS, de l'idée à la <Highlight>mise en ligne</Highlight>.
      </h1>

      <Text
        as="p"
        variant="heading-default-l"
        onBackground="neutral-medium"
        className={`${styles.lede} ${styles.ledeCenter}`}
      >
        Je suis {person.name}, développeur full stack freelance à Lyon. Interface, API, base de
        données, paiements et déploiement : je livre des produits prêts à vendre.
      </Text>

      <Actions center />
    </div>

    <div className={styles.stage}>
      <div className={styles.stageGlow} aria-hidden="true" />
      <BrowserWindow priority={priority} />

      <div className={styles.stageBar}>
        <div className={styles.stageIntro}>
          <Text as="span" variant="label-strong-s" onBackground="brand-medium">
            Projet à la une
          </Text>
          <Text as="p" variant="heading-strong-m" onBackground="neutral-strong">
            {rzner.name}
          </Text>
          <Text as="p" variant="body-default-s" onBackground="neutral-weak">
            {rzner.tagline}
          </Text>
        </div>
        <dl className={styles.facts}>
          {rzner.facts.map((fact) => (
            <div key={fact.value}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.stageLinks}>
          <Button href={rzner.href} size="m" variant="secondary" data-border="rounded" arrowIcon>
            Étude de cas
          </Button>
          <Button
            href={rzner.site}
            size="m"
            variant="tertiary"
            data-border="rounded"
            suffixIcon="arrowUpRightFromSquare"
          >
            rzner.com
          </Button>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* C. Bento : titre à gauche, grille de tuiles autour de Rzner         */
/* ------------------------------------------------------------------ */

export const HeroBento = ({ priority = true }: { priority?: boolean }) => (
  <section className={styles.bento} aria-labelledby="hero-bento-title">
    <div className={styles.bentoIntro}>
      <Identity />
      <h1 id="hero-bento-title" className={styles.title}>
        Des SaaS qui tournent <Highlight>en production</Highlight>.
      </h1>
      <Text
        as="p"
        variant="heading-default-l"
        onBackground="neutral-medium"
        className={styles.lede}
      >
        SaaS, MVP et applications métier sur mesure. Vous validez à chaque étape, je m'occupe du
        reste.
      </Text>
      <Actions />
    </div>

    <div className={styles.grid}>
      <Link href={rzner.href} className={`${styles.tile} ${styles.tileHero}`}>
        <div className={styles.tileHead}>
          <span>
            <Text as="span" variant="label-strong-s" onBackground="brand-medium">
              Projet phare
            </Text>
            <Text as="span" variant="heading-strong-l" onBackground="neutral-strong">
              {rzner.name}
            </Text>
          </span>
          <LiveBadge />
        </div>
        <Text as="p" variant="body-default-s" onBackground="neutral-weak">
          {rzner.tagline}
        </Text>
        <div className={styles.tileImage}>
          <Image
            src={rzner.cover}
            alt={rzner.alt}
            width={1920}
            height={1440}
            sizes="(max-width: 1024px) 100vw, 560px"
            priority={priority}
          />
        </div>
      </Link>

      <Link href={rzner.href} className={`${styles.tile} ${styles.tileClaude}`}>
        <Image
          src={rzner.claude}
          alt="Rzner connecté à Claude par un serveur MCP"
          width={1920}
          height={1440}
          sizes="280px"
        />
        <Text as="span" variant="label-strong-s" style={{ color: "#fff" }}>
          Service client avec Claude (MCP)
        </Text>
      </Link>

      <div className={`${styles.tile} ${styles.tileStack}`}>
        <Text as="span" variant="label-default-s" onBackground="neutral-weak">
          Stack de Rzner
        </Text>
        <ul>
          {rzner.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>

      <div className={`${styles.tile} ${styles.tileStat}`}>
        <span className={styles.statValue}>5</span>
        <Text as="span" variant="body-default-s" onBackground="neutral-weak">
          projets mis en ligne en 2026
        </Text>
      </div>

      <div className={`${styles.tile} ${styles.tileStat}`}>
        <span className={styles.statValue}>48 h</span>
        <Text as="span" variant="body-default-s" onBackground="neutral-weak">
          pour un devis détaillé
        </Text>
      </div>
    </div>
  </section>
);

const variants: Record<HeroVariant, React.FC<{ priority?: boolean }>> = {
  split: HeroSplit,
  showcase: HeroShowcase,
  bento: HeroBento,
};

export const Hero = ({ variant = HERO_VARIANT }: { variant?: HeroVariant }) => {
  const Variant = variants[variant];
  return <Variant />;
};
