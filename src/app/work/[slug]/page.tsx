import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import { Column, Media } from "@once-ui-system/core";
import { baseURL, work } from "@/resources";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, project, webPage } from "@/resources/jsonld";
import { pageMetadata } from "@/utils/metadata";
import { ScrollToHash, CustomMDX, ContactCta, PageHero } from "@/components";
import { Metadata } from "next";
import { Projects, splitTitle } from "@/components/work/Projects";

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

  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const { name, subtitle, stack } = splitTitle(post.metadata.title);

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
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
      <PageHero
        label={`Projet${post.metadata.publishedAt ? ` · ${new Date(post.metadata.publishedAt).getFullYear()}` : ""}`}
        title={name}
        accent={subtitle ? `${subtitle}.` : undefined}
        description={stack ? `Stack : ${stack}` : undefined}
        actions={[
          ...(post.metadata.link ? [{ label: "Voir le site", href: post.metadata.link }] : []),
          { label: "Tous les projets", href: work.path, variant: "secondary" as const },
        ]}
      />
      {post.metadata.images.length > 0 && (
        <Media
          priority
          aspectRatio="16 / 9"
          radius="m"
          alt={`Aperçu du projet ${post.metadata.title}`}
          src={post.metadata.images[0]}
        />
      )}
      <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
        <CustomMDX source={post.content} />
      </Column>
      <Column fillWidth marginTop="40">
        <Projects
          exclude={[post.slug]}
          range={[2]}
          index="02"
          label="Autres projets"
          title="D'autres projets"
          accent="en production."
        />
      </Column>
      <ContactCta title="Un projet similaire en tête ?" />
      <ScrollToHash />
    </Column>
  );
}
