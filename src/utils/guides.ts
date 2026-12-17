import { getPosts } from "@/utils/utils";

/** Reading order of the guides: from "where do I start" to "how much / how". */
const ORDER = [
  "comment-creer-un-saas",
  "creer-un-saas-sans-coder",
  "prix-creation-saas",
  "mvp-saas",
  "cahier-des-charges-saas",
  "logiciel-sur-mesure",
];

const rank = (slug: string) => {
  const index = ORDER.indexOf(slug);
  return index === -1 ? ORDER.length : index;
};

export function getGuides() {
  return getPosts(["src", "app", "guides", "articles"]).sort((a, b) => rank(a.slug) - rank(b.slug));
}

/** "Comment créer un SaaS : le guide…" → title "Comment créer un SaaS", accent "le guide…". */
export function splitGuideTitle(title: string) {
  const [head, ...rest] = title.split(" : ");
  return { head, tail: rest.join(" : ") };
}

/** About 220 words a minute, rounded up. */
export function readingTime(content: string) {
  return Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 220));
}
