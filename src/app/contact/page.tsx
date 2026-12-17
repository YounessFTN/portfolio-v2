import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/utils/metadata";
import { breadcrumb, ids, webPage } from "@/resources/jsonld";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact, person } from "@/resources";
import { Column, Icon } from "@once-ui-system/core";
import styles from "./contact.module.scss";

export async function generateMetadata() {
  return pageMetadata({
    title: contact.title,
    description: contact.description,
    path: contact.path,
  });
}

export default function Contact() {
  return (
    <Column maxWidth="m" fillWidth paddingBottom="40">
      <JsonLd
        nodes={[
          webPage({
            type: "ContactPage",
            path: contact.path,
            name: contact.title,
            description: contact.description,
            extra: { mainEntity: { "@id": ids.service } },
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: contact.label, path: contact.path },
          ]),
        ]}
      />

      <div className={styles.page}>
        <header className={styles.head}>
          <h1>Parlons de votre projet</h1>
          <p>Quelques lignes suffisent. {contact.responseTime}, sans engagement.</p>
        </header>

        <div className={styles.layout}>
          <div className={styles.formCard}>
            <ContactForm />
          </div>

          <aside className={styles.aside}>
            {contact.calendar.display && (
              <a href={contact.calendar.link} className={styles.call}>
                <span className={styles.callText}>
                  <strong>Vous préférez en parler ?</strong>
                  <span>Réservez un appel gratuit</span>
                </span>
                <span className={styles.callArrow} aria-hidden="true">
                  <Icon name="arrowUpRight" size="xs" />
                </span>
              </a>
            )}
            <a href={`mailto:${person.email}`} className={styles.mail}>
              <Icon name="email" size="s" />
              {person.email}
            </a>
          </aside>
        </div>
      </div>
    </Column>
  );
}
