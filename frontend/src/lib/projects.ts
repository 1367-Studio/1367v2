import { client } from "@/lib/sanity";
import { frenchProject, type Lang, type ProjectCopy } from "@/lib/i18n";

export interface ProjectData {
  source: any;
  frenchCopy: ProjectCopy | null;
}

/**
 * Loads a case study, or null when it doesn't exist in this language: without
 * French copy there is no French page (rather than an English duplicate).
 */
export async function getProject(slug: string | undefined, lang: Lang): Promise<ProjectData | null> {
  const source = await client.fetch(
  `*[_type == "project" && slug.current == $slug][0]{
    title,
    excerpt,
    "seoTitle": seo.title,
    "seoDescription": seo.description,
    heroClient, heroTitle, heroService, heroYear, heroIndustry,
    "heroImageSrc": heroImage.asset->url,
    "heroImageAlt": heroImage.alt,
    sections[]{
      layout,
      videos[]{
        "poster": poster.asset->url,
        "imageSrc": image.asset->url,
        "imageAlt": image.alt
      },
      "svgSrc": svg.asset->url
    },
    overviewTitle, overviewBody,
    "tabletImageSrc": tabletImage.asset->url,
    "tabletImageAlt": tabletImage.alt,
    whatWeDidTitle, whatWeDidBody,
    testimonialQuote, testimonialAuthor,
    fr
  }`,
  { slug },
);
  if (!source) return null;
  const frenchCopy = frenchProject(slug, source.fr);
  return lang === "fr" && !frenchCopy ? null : { source, frenchCopy };
}
