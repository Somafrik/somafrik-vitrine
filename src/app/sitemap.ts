import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

const routes = [
  "",
  "/fonctionnalites",
  "/comment-ca-marche",
  "/a-propos",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
  "/politique-cookies",
  "/conditions-utilisation",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
