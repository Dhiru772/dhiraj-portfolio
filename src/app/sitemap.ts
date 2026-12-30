import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blogs";
import { getAllProjects } from "@/lib/projects";

const BASE_URL = "https://www.sharmadhiraj.com.np";

function asDate(value: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/links`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/listen`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const posts: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${BASE_URL}/writing/${post.slug}`,
    lastModified: asDate(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projects: MetadataRoute.Sitemap = getAllProjects().map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    lastModified: asDate(project.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...posts, ...projects];
}
