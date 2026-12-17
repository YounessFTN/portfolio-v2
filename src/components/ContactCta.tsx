import { contact } from "@/resources";
import { FinalCta } from "./home/Sections";

type ContactCtaProps = {
  title?: string;
  description?: string;
};

/** Same blue call-to-action band as the end of the home page. */
export const ContactCta = ({
  title = "Un projet en tête ?",
  description = `Décrivez-le en 2 minutes : ${contact.responseTime.toLowerCase()}, sans engagement.`,
}: ContactCtaProps) => <FinalCta label="Parlons-en" title={title} description={description} />;
