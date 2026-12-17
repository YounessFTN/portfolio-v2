import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ContactCta, CustomMDX, PageHero, ScrollToHash } from "@/components";
import { GuideCards } from "@/components/guides/GuideCards";
import styles from "@/components/guides/guides.module.scss";
import { SectionHead } from "@/components/home/SectionHead";
import sections from "@/components/home/Sections.module.scss";
import { JsonLd } from "@/components/JsonLd";
import { about, baseURL, contact, guides, person } from "@/resources";
import { article, breadcrumb, faqPage, webPage } from "@/resources/jsonld";
import { getGuides, readingTime, splitGuideTitle } from "@/utils/guides";
import { pageMetadata } from "@/utils/metadata";
import { Column } from "@once-ui-system/core";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

const findGuide = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return getGuides().find((guide) => guide.slug === slug);
};

const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const guide = await findGuide(params);
  if (!guide) return {};

  const meta = pageMetadata({
    title: guide.metadata.seoTitle || guide.metadata.title,
    description: guide.metadata.summary,
    path: `${guides.path}/${guide.slug}`,
  });

  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: guide.metadata.publishedAt,
      modifiedTime: guide.metadata.updatedAt,
      authors: [person.name],
    },
  };
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const guide = await findGuide(params);
  if (!guide) notFound();

  const path = `${guides.path}/${guide.slug}`;
  const { head, tail } = splitGuideTitle(guide.metadata.title);
  const faq = guide.metadata.faq ?? [];
  const minutes = readingTime(guide.content);

  return (
    <Column maxWidth="l" fillWidth gap="80" paddingBottom="12" s={{ gap: "48" }}>
      <JsonLd
        nodes={[
          webPage({
            path,
            name: guide.metadata.title,
            description: guide.metadata.summary,
            extra: { mainEntity: { "@id": `${baseURL}${path}#article` } },
          }),
          article({
            path,
            title: guide.metadata.title,
            description: guide.metadata.summary,
            publishedAt: guide.metadata.publishedAt,
            updatedAt: guide.metadata.updatedAt,
            image: `/api/og/generate?title=${encodeURIComponent(guide.metadata.label || head)}`,
            keywords: guide.metadata.keywords,
          }),
          ...(faq.length ? [faqPage(path, faq)] : []),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: guides.label, path: guides.path },
            { name: guide.metadata.label || head, path },
          ]),
        ]}
      />

      <PageHero
        label={`Guide · ${minutes} min de lecture`}
        title={tail ? `${head} :` : head}
        accent={tail || undefined}
        description={guide.metadata.summary}
        actions={[
          { label: "Décrire mon projet", href: contact.path },
          { label: "Tous les guides", href: guides.path, variant: "secondary" },
        ]}
      >
        <p className={styles.meta}>
          <span>Par {person.name}</span>
          <span>Mis à jour le {formatDay(guide.metadata.updatedAt || guide.metadata.publishedAt)}</span>
        </p>
      </PageHero>

      <div className={styles.layout}>
        <article className={styles.article}>
          <CustomMDX source={guide.content} />
        </article>

        <aside className={styles.author} aria-label="À propos de l'auteur">
          {/* biome-ignore lint/a11y/useAltText: decorative, the name follows */}
          <img src={person.avatar} alt="" width={56} height={56} />
          <p>
            <strong>{person.name}</strong>
            Développeur full stack freelance à Lyon. Je conçois et développe des SaaS et des
            logiciels sur mesure, dont mes propres produits en production.{" "}
            <a href={about.path}>En savoir plus</a>
          </p>
        </aside>

        {faq.length > 0 && (
          <section className={styles.faq} aria-labelledby="guide-faq">
            <h2 id="guide-faq">Questions fréquentes</h2>
            <div className={sections.faqList}>
              {faq.map((item, index) => (
                <details key={item.question} className={sections.faqItem} open={index === 0}>
                  <summary>
                    {item.question}
                    <span className={sections.faqToggle} aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className={styles.section} aria-labelledby="more-guides">
          <SectionHead
            index="+"
            label="Guides"
            title="Pour aller"
            accent="plus loin."
          />
          <GuideCards exclude={[guide.slug]} limit={3} />
        </section>
      </div>

      <ContactCta
        title="Vous avez une idée de SaaS ?"
        description="Décrivez-la en 2 minutes ou réservez un appel gratuit d'une heure : vous repartez avec un plan clair et un ordre de prix."
      />
      <ScrollToHash />
    </Column>
  );
}
