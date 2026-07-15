import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

const keywords = [
  "gestion etablissement scolaire",
  "logiciel gestion ecole",
  "ERP scolaire",
  "SaaS education Afrique",
  "gestion scolarite",
  "plateforme scolaire multi-pays",
  "gestion universite",
];

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/" ? `${siteConfig.name} - ${title}` : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
