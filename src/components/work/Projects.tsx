import { getPosts } from "@/utils/utils";
import { ProjectSlider, type SlideProject } from "./ProjectSlider";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  title?: string;
  eyebrow?: string;
  headingLevel?: "h1" | "h2";
}

/** Splits "Rzner : webmail SaaS…" into a short name and a subtitle. */
function splitTitle(title: string) {
  const match = title.match(/^(.+?)\s+[:—–-]\s+(.+)$/);
  if (!match) return { name: title, subtitle: "" };
  const subtitle = match[2].replace(/\s*\([^)]*\)\s*$/, "");
  return { name: match[1], subtitle: subtitle.charAt(0).toUpperCase() + subtitle.slice(1) };
}

export function Projects({ range, exclude, title, eyebrow, headingLevel }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  const projects: SlideProject[] = displayedProjects.map((post) => {
    const { name, subtitle } = splitTitle(post.metadata.title);
    return {
      slug: post.slug,
      href: `/work/${post.slug}`,
      name,
      subtitle,
      summary: post.metadata.summary,
      image: post.metadata.images?.[0] ?? post.metadata.image ?? "",
      link: post.metadata.link || "",
      year: new Date(post.metadata.publishedAt).getFullYear(),
    };
  });

  return (
    <ProjectSlider
      projects={projects}
      title={title}
      eyebrow={eyebrow}
      headingLevel={headingLevel}
    />
  );
}
