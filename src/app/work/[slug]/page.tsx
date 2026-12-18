import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { Column, Icon } from "@once-ui-system/core";
import { baseURL, work } from "@/resources";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, project, webPage } from "@/resources/jsonld";
import { pageMetadata } from "@/utils/metadata";
import { ScrollToHash, CustomMDX, ContactCta, Reveal } from "@/components";
import { Metadata } from "next";
import { splitTitle } from "@/components/work/Projects";
import styles from "./project.module.scss";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  let post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return pageMetadata({
    title: post.metadata.title,
    description: post.metadata.summary,
    image: post.metadata.image || post.metadata.images[0],
    path: `${work.path}/${post.slug}`,
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const all = getPosts(["src", "app", "work", "projects"]).sort(
    (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
  );
  const postIndex = all.findIndex((p) => p.slug === slugPath);
  let post = all[postIndex];

  if (!post) {
    notFound();
  }

  const { name, subtitle, stack } = splitTitle(post.metadata.title);
  const year = post.metadata.publishedAt ? new Date(post.metadata.publishedAt).getFullYear() : null;
  const role = post.metadata.team?.[0]?.role;
  const [cover, ...gallery] = post.metadata.images ?? [];

  // Numbered sections "01 Présentation", "02 Fonctionnalités"… built from the MDX ## headings.
  const sections = post.content
    .split(/^## +/m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const newline = chunk.indexOf("\n");
      return newline === -1
        ? { title: chunk, body: "" }
        : { title: chunk.slice(0, newline).trim(), body: chunk.slice(newline + 1).trim() };
    });
  // The gallery goes before the last section, like a case study's "result".
  const galleryAt = sections.length > 2 ? sections.length - 1 : sections.length;

  const next = all[(postIndex + 1) % all.length];
  const nextTitle = splitTitle(next.metadata.title);

  const meta = [
    { label: "Année", value: year ? String(year) : "" },
    { label: "Rôle", value: role ?? "" },
    { label: "Stack", value: stack },
    { label: "En ligne", value: post.metadata.link ? post.metadata.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "", href: post.metadata.link },
  ].filter((item) => item.value);

  const renderSection = (section: { title: string; body: string }, index: number) => (
    <Reveal as="section" key={section.title} className={styles.section}>
      <h2 className={styles.sectionTitle}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        {section.title}
      </h2>
      <div className={styles.sectionBody}>
        <CustomMDX source={section.body} />
      </div>
    </Reveal>
  );

  return (
    <Column as="section" fillWidth horizontal="center">
      <JsonLd
        nodes={[
          webPage({
            path: `${work.path}/${post.slug}`,
            name: post.metadata.title,
            description: post.metadata.summary,
            image: post.metadata.images[0],
            extra: { mainEntity: { "@id": `${baseURL}${work.path}/${post.slug}#project` } },
          }),
          project({
            slug: post.slug,
            title: post.metadata.title,
            summary: post.metadata.summary,
            publishedAt: post.metadata.publishedAt,
            images: post.metadata.images,
            link: post.metadata.link || undefined,
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: work.label, path: work.path },
            { name: post.metadata.title, path: `${work.path}/${post.slug}` },
          ]),
        ]}
      />

      <div className={styles.page}>
        {/* Title block */}
        <header className={styles.intro}>
          <Link href={work.path} className={styles.back}>
            <Icon name="arrowLeft" size="xs" /> Tous les projets
          </Link>
          <h1 className={styles.title}>{name}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}.</p>}
          <p className={styles.summary}>{post.metadata.summary}</p>
        </header>

        {/* Client / year / services row */}
        <dl className={styles.meta}>
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value} <Icon name="arrowUpRightFromSquare" size="xs" />
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        {cover && (
          <div className={styles.cover}>
            <Image src={cover} alt={`Aperçu du projet ${name}`} fill priority sizes="(max-width: 1440px) 100vw, 1400px" />
          </div>
        )}

        <div className={styles.sections}>
          {sections.slice(0, galleryAt).map((s, i) => renderSection(s, i))}

          {gallery.length > 0 && (
            <div className={styles.gallery}>
              {gallery.map((src, i) => (
                <Reveal
                  key={src}
                  className={`${styles.shot} ${i === 0 || (gallery.length === 2 && i === 1) ? styles.shotWide : ""}`}
                >
                  <Image src={src} alt={`${name}, capture ${i + 2}`} fill sizes="(max-width: 768px) 100vw, 50vw" />
                </Reveal>
              ))}
            </div>
          )}

          {sections.slice(galleryAt).map((s, i) => renderSection(s, galleryAt + i))}
        </div>

        {/* Next project */}
        {next && next.slug !== post.slug && (
          <Link href={`${work.path}/${next.slug}`} className={styles.next}>
            <div className={styles.nextText}>
              <span className={styles.nextLabel}>Projet suivant</span>
              <span className={styles.nextName}>{nextTitle.name}</span>
              <span className={styles.nextCta}>
                Voir le projet <Icon name="arrowRight" size="xs" />
              </span>
            </div>
            <div className={styles.nextMedia}>
              <Image
                src={next.metadata.images?.[0] ?? ""}
                alt={`Aperçu du projet ${nextTitle.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
          </Link>
        )}
      </div>

      <ContactCta title="Un projet similaire en tête ?" />
      <ScrollToHash />
    </Column>
  );
}
