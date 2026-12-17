import Image from "next/image";
import Link from "next/link";
import { Icon } from "@once-ui-system/core";
import { about, contact, saas } from "@/resources";
import { faq } from "@/resources/faq";
import { getPosts } from "@/utils/utils";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.scss";

/* (01) — À propos ------------------------------------------------------- */

export const Studio = () => {
  const projects = getPosts(["src", "app", "work", "projects"]);
  const thisYear = new Date().getFullYear();
  const launchedThisYear = projects.filter(
    (post) => new Date(post.metadata.publishedAt).getFullYear() === thisYear,
  ).length;

  const stats = [
    {
      value: String(projects.length),
      label: "Projets réalisés",
      note: "SaaS, sites et applications depuis 2023",
    },
    {
      value: String(launchedThisYear),
      label: `Mis en ligne en ${thisYear}`,
      note: "Dont Rzner, Sabriom et Qoul",
    },
    { value: "48 h", label: "Pour un devis détaillé", note: "Après un appel découverte gratuit" },
    { value: "24 h", label: "Délai de réponse", note: "Jours ouvrés, partout en France" },
  ];

  return (
    <section className={styles.section} aria-labelledby="studio-title">
      <div className={styles.studio}>
        <span className={styles.label}>(01) — À propos</span>
        <p id="studio-title" className={styles.statement}>
          Je suis développeur full stack freelance à Lyon. Je transforme vos idées en produits web
          qui tournent : <span>un SaaS, un MVP ou un outil métier,</span> du premier appel à la mise
          en ligne, et après.
        </p>
        <Link href={about.path} className={styles.pillLink}>
          Mon parcours <Icon name="arrowUpRight" size="xs" />
        </Link>
      </div>

      <dl className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dd className={styles.statValue}>{stat.value}</dd>
            <dt>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statNote}>{stat.note}</span>
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
};

/* (03) — Services ------------------------------------------------------- */

const services = [
  {
    title: "SaaS sur mesure",
    description:
      "Abonnements Stripe, espaces clients, tableau de bord et back-office : un logiciel prêt à être commercialisé, pensé pour grandir avec vos utilisateurs.",
    tags: ["Next.js", "Stripe", "Multi-utilisateurs", "Back-office"],
    href: saas.path,
    image: "/images/projects/rzner/01-cover.webp",
    caption: "Rzner — webmail SaaS",
  },
  {
    title: "MVP pour tester votre idée",
    description:
      "Un périmètre resserré sur le parcours clé, mis en ligne rapidement pour confronter l'idée à de vrais utilisateurs avant d'investir plus.",
    tags: ["Cadrage", "Prototype", "Mise en ligne", "Mesure"],
    href: contact.path,
    image: "/images/projects/mcp-elementor/01-cover.webp",
    caption: "Elementor MCP — lancé en MVP",
  },
  {
    title: "Applications web métier",
    description:
      "Outils internes, automatisations et intégrations pour remplacer les tableurs et les tâches répétitives de votre équipe.",
    tags: ["Outils internes", "n8n", "API", "Intégrations"],
    href: contact.path,
    image: "/images/projects/qoul/02-clients-pilotage.webp",
    caption: "Qoul — pilotage restaurateurs",
  },
  {
    title: "Suivi et évolutions",
    description:
      "Après la mise en ligne : corrections, nouvelles fonctionnalités et suivi des erreurs, à partir des retours de vos utilisateurs.",
    tags: ["Maintenance", "Monitoring", "Évolutions", "Hébergement"],
    href: contact.path,
    image: "/images/projects/sabriom/01-cover.webp",
    caption: "Sabriom — évolutions continues",
  },
];

export const Services = ({ index = "03" }: { index?: string }) => (
  <section className={`${styles.section} ${styles.dark}`} aria-labelledby="services-title">
    <SectionHead
      index={index}
      label="Services"
      title="Tout pour lancer votre produit"
      accent="en toute confiance."
      description="Un seul interlocuteur pour le cadrage, le design, le développement et la mise en ligne. Pas d'intermédiaire, pas de contexte perdu."
      tone="inverse"
    />
    <ol className={styles.services}>
      {services.map((service, index) => (
        <li
          key={service.title}
          className={styles.serviceItem}
          style={{ "--stack-index": index } as React.CSSProperties}
        >
          <Link href={service.href} className={styles.service}>
            <div className={styles.serviceMedia}>
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className={styles.serviceImage}
              />
              <span className={styles.serviceCaption}>{service.caption}</span>
            </div>
            <div className={styles.serviceBody}>
              <span className={styles.serviceIndex}>({String(index + 1).padStart(2, "0")})</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className={styles.tags}>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className={styles.serviceArrow} aria-hidden="true">
                <Icon name="arrowUpRight" size="s" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  </section>
);

/* (04) — Méthode -------------------------------------------------------- */

const steps = [
  {
    when: "Étape 1",
    title: "Appel découverte",
    text: "Un appel gratuit pour comprendre votre idée, vos utilisateurs et ce qui doit marcher en premier.",
    icon: "chat",
  },
  {
    when: "Étape 2",
    title: "Cadrage et devis",
    text: "Un périmètre clair et un devis détaillé par lot sous 48 h. Vous savez ce qui sera livré, et quand.",
    icon: "document",
  },
  {
    when: "Étape 3",
    title: "Développement",
    text: "Des livraisons régulières sur un environnement de test : vous validez chaque étape avant la suite.",
    icon: "openLink",
  },
  {
    when: "Étape 4",
    title: "Mise en ligne et suivi",
    text: "Déploiement, nom de domaine, suivi des erreurs, puis évolutions à partir des retours utilisateurs.",
    icon: "rocket",
  },
];

export const Process = ({ index = "04" }: { index?: string }) => (
  <section className={styles.section} aria-labelledby="process-title">
    <SectionHead
      index={index}
      label="Méthode"
      title="Du premier appel"
      accent="à la mise en ligne."
      description="Une méthode simple et transparente : vous savez toujours ce qui se passe et ce qui vient ensuite."
      align="center"
    />
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={index === steps.length - 1 ? styles.stepAccent : styles.step}
        >
          <div className={styles.stepTop}>
            <span className={styles.stepIcon}>
              <Icon name={step.icon} size="s" />
            </span>
            <span className={styles.stepWhen}>{step.when}</span>
          </div>
          <h3>
            {String(index + 1).padStart(2, "0")}. {step.title}
          </h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  </section>
);

/* (05) — FAQ ------------------------------------------------------------ */

export const Faq = ({ index = "05" }: { index?: string }) => (
  <section className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title">
    <div className={styles.faqIntro}>
      <SectionHead
        index={index}
        label="FAQ"
        title="Vos questions,"
        accent="mes réponses."
        description="Vous ne trouvez pas votre réponse ? Écrivez-moi, je reviens vers vous sous 24 h ouvrées."
      />
      <Link href={contact.path} className={styles.pillLink}>
        Poser une question <Icon name="arrowUpRight" size="xs" />
      </Link>
    </div>
    <div className={styles.faqList}>
      {faq.map((item, index) => (
        <details key={item.question} className={styles.faqItem} open={index === 0}>
          <summary>
            {item.question}
            <span className={styles.faqToggle} aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

/* (06) — Contact -------------------------------------------------------- */

type FinalCtaProps = {
  label?: string;
  title?: string;
  description?: string;
};

export const FinalCta = ({
  label = "(06) — Parlons-en",
  title = "Prêt à lancer un produit dont on se souvient ?",
  description = "Réservez un appel gratuit d'une heure : vous repartez avec un plan clair, même si nous ne travaillons pas ensemble.",
}: FinalCtaProps) => (
  <section className={styles.cta} aria-labelledby="cta-title">
    <span className={styles.label}>{label}</span>
    <h2 id="cta-title">{title}</h2>
    <p>{description}</p>
    <div className={styles.ctaActions}>
      <a href={contact.calendar.link} className={styles.ctaPrimary}>
        Réserver un appel gratuit
        <span>
          <Icon name="arrowUpRight" size="xs" />
        </span>
      </a>
      <Link href={contact.path} className={styles.ctaSecondary}>
        Décrire mon projet
      </Link>
    </div>
  </section>
);
