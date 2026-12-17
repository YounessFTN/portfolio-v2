import { getPosts } from "@/utils/utils";
import { getGuides } from "@/utils/guides";
import { baseURL, routes as routesConfig } from "@/resources";

// Update when page content changes, so lastmod stays meaningful for crawlers
const SITE_LAST_UPDATED = "2026-12-17";

export default async function sitemap() {
  const blogs = (routesConfig["/blog"] ? getPosts(["src", "app", "blog", "posts"]) : []).map((post) => ({
    url: `${baseURL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const works = getPosts(["src", "app", "work", "projects"]).map((post) => ({
    url: `${baseURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const guides = (routesConfig["/guides"] ? getGuides() : []).map((guide) => ({
    url: `${baseURL}/guides/${guide.slug}`,
    lastModified: guide.metadata.updatedAt || guide.metadata.publishedAt,
  }));

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig],
  );

  const routes = activeRoutes.map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    lastModified: SITE_LAST_UPDATED,
  }));

  return [...routes, ...guides, ...blogs, ...works];
}
