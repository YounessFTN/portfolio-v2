import Link from "next/link";
import { Reveal } from "@/components";
import { LogoStrip } from "@/components/home/LogoStrip";
import { SectionHead } from "@/components/home/SectionHead";
import { Faq, FinalCta, Process, Services } from "@/components/home/Sections";
import { JsonLd } from "@/components/JsonLd";
import { baseURL, contact, guides, saas } from "@/resources";
import { breadcrumb, faqPage, ids, webPage } from "@/resources/jsonld";
import { faq } from "@/resources/faq";
import { GuideCards } from "@/components/guides/GuideCards";
import { pageMetadata } from "@/utils/metadata";
import { Column, Icon } from "@once-ui-system/core";
import styles from "./saas.module.scss";

export async function generateMetadata() {
  return pageMetadata({ title: saas.title, description: saas.description, path: saas.path });
}

const comparison = [
  {
    title: "SaaS existant (sur étagère)",
    points: [
      "Coût initial faible, abonnement mensuel par utilisateur",
      "Disponible tout de suite",
      "Fonctionnalités génériques : c'est à vous de vous adapter à l'outil",
      "Données hébergées et contrôlées par l'éditeur",
      "Idéal pour un besoin standard (comptabilité, CRM classique…)",
    ],
  },
  {
    title: "Logiciel SaaS sur mesure",
    points: [
      "Investissement initial, puis seulement l'hébergement et la maintenance",
      "Quelques semaines pour un MVP, quelques mois pour un produit complet",
      "Construit autour de votre métier et de vos utilisateurs",
      "Code, données et comptes techniques à votre nom",
      "Idéal pour un produit à commercialiser ou un processus spécifique",
    ],
  },
];

const features = [
  {
    title: "Comptes et rôles",
    description: "Inscription, connexion, équipes et permissions par rôle (admin, membre, client).",
  },
  {
    title: "Abonnements et paiements",
    description: "Plans, essais gratuits, factures et portail client avec Stripe.",
  },
  {
    title: "Multi-entreprise",
    description: "Chaque client a ses propres données, isolées des autres comptes.",
  },
  {
    title: "Tableau de bord",
    description: "Les indicateurs et les actions clés de vos utilisateurs, au même endroit.",
  },
  {
    title: "Back-office",
    description: "Une interface d'administration pour gérer clients, contenus et abonnements.",
  },
  {
    title: "E-mails et automatisations",
    description: "E-mails transactionnels, notifications et intégrations (n8n, API tierces).",
  },
];

const stack = [
  {
    name: "Next.js et React",
    why: "interfaces rapides et bien référencées, une base très répandue",
  },
  { name: "TypeScript", why: "moins de bugs et un code plus facile à faire évoluer" },
  { name: "Node.js et API REST", why: "la logique métier et les intégrations avec vos outils" },
  {
    name: "Prisma et PostgreSQL",
    why: "une base de données relationnelle fiable et des migrations maîtrisées",
  },
  { name: "Stripe", why: "paiements, abonnements et facturation conformes" },
  {
    name: "Docker et Vercel",
    why: "des déploiements reproductibles et une mise en ligne sans friction",
  },
];

const budgets = [
  {
    range: contact.budgets[0],
    description:
      "Prototype cliquable, outil interne simple ou automatisation d'un processus existant.",
  },
  {
    range: contact.budgets[1],
    description:
      "MVP centré sur un parcours clé : comptes utilisateurs, une fonctionnalité cœur, paiement.",
  },
  {
    range: contact.budgets[2],
    description: "Première version complète : abonnements, rôles, tableau de bord et back-office.",
  },
  {
    range: contact.budgets[3],
    description:
      "Produit avancé : intégrations multiples, multi-entreprise, volumétrie importante.",
  },
];

const featureIcons = ["person", "document", "grid", "eye", "book", "email"];

export default function CreationSaas() {
  return (
    <Column maxWidth="l" fillWidth paddingBottom="12" gap="128" s={{ gap: "56" }}>
      <JsonLd
        nodes={[
          webPage({
            path: saas.path,
            name: saas.title,
            description: saas.description,
            extra: { mainEntity: { "@id": `${baseURL}${saas.path}#service` } },
          }),
          {
            "@type": "Service",
            "@id": `${baseURL}${saas.path}#service`,
            name: "Création de logiciel SaaS sur mesure",
            serviceType: "Développement de logiciel SaaS",
            description: saas.description,
            provider: { "@id": ids.service },
            areaServed: [
              { "@type": "City", name: "Lyon" },
              { "@type": "Country", name: "France" },
            ],
            url: `${baseURL}${saas.path}`,
          },
          faqPage(saas.path, faq),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: saas.label, path: saas.path },
          ]),
        ]}
      />

      {/* Intro ------------------------------------------------------------ */}
      <section className={styles.intro}>
        <Reveal>
          <span className={styles.kicker}>(—) Services · Création de SaaS</span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className={styles.headline}>
            Création de logiciel SaaS sur mesure, <span>par un développeur freelance à Lyon.</span>
          </h1>
        </Reveal>
        <Reveal delay={160} className={styles.introBottom}>
          <p>
            Vous avez une idée de SaaS ou un outil métier à remplacer ? Je conçois et développe
            votre logiciel de A à Z, avec des livraisons régulières que vous validez à chaque étape.
          </p>
          <div className={styles.introActions}>
            <Link href={contact.path} className={styles.primary}>
              Démarrer un projet
              <span aria-hidden="true">
                <Icon name="arrowUpRight" size="xs" />
              </span>
            </Link>
            <a href={contact.calendar.link} className={styles.secondary}>
              Réserver un appel d'une heure
            </a>
          </div>
        </Reveal>
      </section>

      <LogoStrip />

      {/* (01) What I build: same stacked cards as the home page ---------- */}
      <Services index="01" />

      {/* (02) What's inside --------------------------------------------- */}
      <section className={styles.block} aria-labelledby="features-title">
        <Reveal>
          <SectionHead
            index="02"
            label="Fonctionnalités"
            title="Ce que comprend"
            accent="un SaaS que je développe."
            description="Les briques qu'on retrouve dans presque tous les SaaS, prêtes et éprouvées, pour concentrer le budget sur ce qui fait votre différence."
          />
        </Reveal>
        <ul className={styles.features}>
          {features.map((feature, index) => (
            <Reveal key={feature.title} as="li" delay={index * 80} className={styles.feature}>
              <span className={styles.featureIcon}>
                <Icon name={featureIcons[index]} size="s" />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* (03) Off-the-shelf vs custom ------------------------------------ */}
      <section className={styles.block} aria-labelledby="compare-title">
        <Reveal>
          <SectionHead
            index="03"
            label="Le bon choix"
            title="SaaS existant ou sur mesure :"
            accent="lequel choisir ?"
            description="Avant de développer quoi que ce soit, on vérifie qu'un outil du marché ne fait pas déjà le travail."
          />
        </Reveal>
        <div className={styles.compare}>
          {comparison.map((column, index) => (
            <Reveal
              key={column.title}
              delay={index * 120}
              className={index === 1 ? styles.compareCustom : styles.compareStock}
            >
              <span className={styles.compareTag}>
                {index === 1 ? "Recommandé si…" : "Suffisant si…"}
              </span>
              <h3>{column.title}</h3>
              <ul>
                {column.points.map((point) => (
                  <li key={point}>
                    <Icon name="checkCircle" size="xs" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* (04) Method: same as home -------------------------------------- */}
      <Process index="04" />

      {/* (05) Stack + budgets ------------------------------------------- */}
      <section className={styles.block} aria-labelledby="budgets-title">
        <Reveal>
          <SectionHead
            index="05"
            label="Budgets"
            title="Des prix clairs,"
            accent="chiffrés au forfait."
            description="Chaque projet est chiffré par lot après l'appel découverte. Ces fourchettes donnent un premier ordre de grandeur."
          />
        </Reveal>
        <ul className={styles.budgets}>
          {budgets.map((budget, index) => (
            <Reveal key={budget.range} as="li" delay={index * 90} className={styles.budget}>
              <span className={styles.budgetIndex}>({String(index + 1).padStart(2, "0")})</span>
              <strong>{budget.range}</strong>
              <p>{budget.description}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className={styles.stack}>
          <span className={styles.kicker}>Une stack standard et reprenable</span>
          <ul>
            {stack.map((item) => (
              <li key={item.name} title={item.why}>
                {item.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* (06) FAQ: same as home ----------------------------------------- */}
      <Faq index="06" />

      {/* (07) Guides for people who don't know where to start ---------- */}
      <section className={styles.block} aria-labelledby="guides-title">
        <Reveal>
          <SectionHead
            index="07"
            label="Guides"
            title="Pas encore prêt ?"
            accent="Commencez par ces guides."
            description="Les étapes pour créer un SaaS, son prix réel, le MVP et le cahier des charges : de quoi avancer sur votre idée avant même de m'appeler."
            action={
              <Link href={guides.path} className={styles.secondary}>
                Tous les guides
              </Link>
            }
          />
        </Reveal>
        <GuideCards limit={3} />
      </section>

      <FinalCta
        label="(08) — Parlons-en"
        title="Parlons de votre SaaS"
        description="Décrivez votre idée en 2 minutes ou réservez un appel gratuit : vous repartez avec un plan clair."
      />
    </Column>
  );
}
