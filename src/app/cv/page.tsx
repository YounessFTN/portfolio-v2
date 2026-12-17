import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/utils/metadata";
import { breadcrumb, ids, webPage } from "@/resources/jsonld";
import CVContent from "@/components/cv/CVContent";
import { cv } from "@/resources";
import { Column } from "@once-ui-system/core";
import { PageHero } from "@/components";

export async function generateMetadata() {
  return pageMetadata({ title: cv.title, description: cv.description, path: cv.path });
}

export default function CVPage() {
  return (
    <Column maxWidth="m" fillWidth paddingBottom="xl" horizontal="center">
      <JsonLd
        nodes={[
          webPage({
            type: "ProfilePage",
            path: cv.path,
            name: cv.title,
            description: cv.description,
            extra: { mainEntity: { "@id": ids.person } },
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: cv.label, path: cv.path },
          ]),
        ]}
      />

      <PageHero
        label="CV"
        title="Mon parcours,"
        accent="en une page."
        description="Consultez et téléchargez mon CV : expériences, formation et compétences techniques."
        actions={[{ label: "Télécharger le CV", href: cv.file, icon: "download" }]}
      />
      <Column fillWidth height="40" />

      <CVContent file={cv.file} downloadName={cv.downloadName} />
    </Column>
  );
}
