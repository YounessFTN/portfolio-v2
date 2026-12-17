import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta, CustomMDX, ScrollToHash } from "@/components";
import { GuideAside } from "@/components/guides/GuideAside";
import { GuideHero } from "@/components/guides/GuideHero";
import { guideMdxComponents } from "@/components/guides/guideMdx";
import { GuideCards } from "@/components/guides/GuideCards";
import styles from "@/components/guides/guides.module.scss";
import sections from "@/components/home/Sections.module.scss";
import { JsonLd } from "@/components/JsonLd";
import { about, baseURL, guides, person } from "@/resources";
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
  const number = String(getGuides().findIndex((g) => g.slug === guide.slug) + 1).padStart(2, "0");

  return (
    <Column fillWidth gap="104" paddingBottom="12" horizontal="center" s={{ gap: "64" }}>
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

      <GuideHero
        index={`Guide ${number} · ${minutes} min de lecture`}
        title={tail ? `${head} :` : head}
        accent={tail || undefined}
        description={guide.metadata.summary}
      />

      <div className={styles.page}>
        <div className={styles.body}>
          <div className={styles.main}>
            <article className={styles.article}>
              <CustomMDX source={guide.content} components={guideMdxComponents as any} />
            </article>

            {faq.length > 0 && (
              <section aria-labelledby="guide-faq">
                <h2 id="guide-faq" className={styles.blockTitle}>
                  Questions fréquentes
                </h2>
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

            <div className={styles.author}>
              {/* biome-ignore lint/a11y/useAltText: decorative, the name follows */}
              <img src={person.avatar} alt="" width={56} height={56} />
              <p>
                <strong>
                  Par {person.name}, mis à jour le{" "}
                  {formatDay(guide.metadata.updatedAt || guide.metadata.publishedAt)}
                </strong>
                Développeur full stack freelance à Lyon. Je conçois et développe des SaaS et des
                logiciels sur mesure, dont mes propres produits en production.{" "}
                <Link href={about.path}>En savoir plus</Link>
              </p>
            </div>
          </div>

          <GuideAside />
        </div>

        <section aria-labelledby="more-guides">
          <h2 id="more-guides" className={styles.blockTitle}>
            Pour aller plus loin
          </h2>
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
