import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/utils/metadata";
import { breadcrumb, webPage } from "@/resources/jsonld";
import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { baseURL, contact, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { ContactCta, PageHero } from "@/components";

export async function generateMetadata() {
  return pageMetadata({ title: work.title, description: work.description, path: work.path });
}

export default function Work() {
  return (
    <Column maxWidth="m" gap="80" s={{ gap: "64" }}>
      <JsonLd
        nodes={[
          webPage({
            type: "CollectionPage",
            path: work.path,
            name: work.title,
            description: work.description,
            extra: {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: getPosts(["src", "app", "work", "projects"]).map(
                  (post, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    url: `${baseURL}${work.path}/${post.slug}`,
                    name: post.metadata.title,
                  }),
                ),
              },
            },
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: work.label, path: work.path },
          ]),
        ]}
      />
      <PageHero
        label="Portfolio"
        title="Projets &"
        accent="réalisations."
        description="SaaS, applications web et sites clients que j'ai conçus, développés et mis en ligne. Chaque fiche détaille le besoin, mon rôle et la stack."
        actions={[{ label: "Démarrer un projet", href: contact.path }]}
      />
      <Projects
        index="01"
        label="Tous les projets"
        title="Du plus récent"
        accent="au plus ancien."
        headingLevel="h2"
        showAllLink={false}
      />
      <ContactCta title="Votre projet pourrait être le prochain" />
    </Column>
  );
}
