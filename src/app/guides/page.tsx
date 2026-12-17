import { ContactCta, PageHero } from "@/components";
import { GuideCards } from "@/components/guides/GuideCards";
import styles from "@/components/guides/guides.module.scss";
import { JsonLd } from "@/components/JsonLd";
import { baseURL, contact, guides as guidesPage, saas } from "@/resources";
import { breadcrumb, webPage } from "@/resources/jsonld";
import { getGuides } from "@/utils/guides";
import { pageMetadata } from "@/utils/metadata";
import { Column } from "@once-ui-system/core";

export async function generateMetadata() {
  return pageMetadata({
    title: guidesPage.title,
    description: guidesPage.description,
    path: guidesPage.path,
  });
}

export default function Guides() {
  const guides = getGuides();

  return (
    <Column maxWidth="l" fillWidth gap="80" paddingBottom="12" s={{ gap: "48" }}>
      <JsonLd
        nodes={[
          webPage({
            path: guidesPage.path,
            name: guidesPage.title,
            description: guidesPage.description,
            type: "CollectionPage",
            extra: {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: guides.map((guide, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: `${baseURL}${guidesPage.path}/${guide.slug}`,
                  name: guide.metadata.title,
                })),
              },
            },
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: guidesPage.label, path: guidesPage.path },
          ]),
        ]}
      />
      <PageHero
        label="Guides · Créer son SaaS"
        title={"Vous avez une idée de SaaS\u00a0?"}
        accent="Voici comment la lancer."
        description="Des guides concrets pour passer de l'idée au logiciel en ligne, même sans être développeur : les étapes, les prix, le MVP, le cahier des charges et le choix du prestataire."
        actions={[
          { label: "Décrire mon projet", href: contact.path },
          { label: "Création de SaaS", href: saas.path, variant: "secondary" },
        ]}
      />
      <div className={styles.layout}>
        <GuideCards as="h2" />
      </div>
      <ContactCta
        title="Vous préférez en parler ?"
        description="Un appel d'une heure suffit pour savoir comment lancer votre SaaS, combien il coûterait et en combien de temps."
      />
    </Column>
  );
}
