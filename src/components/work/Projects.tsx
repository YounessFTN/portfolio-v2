import { getPosts } from "@/utils/utils";
import { ProjectSlider, type SlideProject } from "./ProjectSlider";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  index?: string;
  label?: string;
  title?: string;
  accent?: string;
  headingLevel?: "h1" | "h2";
  showAllLink?: boolean;
  layout?: "slider" | "grid";
  showHead?: boolean;
}

/** Splits "Rzner : webmail SaaS…" into a short name and a subtitle. */
export function splitTitle(title: string) {
  const stack = title.match(/\(([^)]*)\)\s*$/)?.[1] ?? "";
  const match = title.match(/^(.+?)\s+[:—–-]\s+(.+)$/);
  if (!match) return { name: title, subtitle: "", stack };
  const subtitle = match[2].replace(/\s*\([^)]*\)\s*$/, "");
  return { name: match[1], subtitle: subtitle.charAt(0).toUpperCase() + subtitle.slice(1), stack };
}

export function Projects({ range, exclude, ...head }: ProjectsProps) {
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
    const { name, subtitle, stack } = splitTitle(post.metadata.title);
    return {
      slug: post.slug,
      href: `/work/${post.slug}`,
      name,
      subtitle,
      stack,
      summary: post.metadata.summary,
      image: post.metadata.images?.[0] ?? post.metadata.image ?? "",
      link: post.metadata.link || "",
      year: new Date(post.metadata.publishedAt).getFullYear(),
    };
  });

  return <ProjectSlider projects={projects} {...head} />;
}
