import projectsFr from "@/data/projects-fr.json";

export type Lang = "en" | "fr";

export interface ProjectCopy {
  seoTitle?: string;
  seoDescription?: string;
  title?: string;
  /** Large heading at the top of the case study. */
  excerpt?: string;
  /** Short text on the project card. */
  cardExcerpt?: string;
  heroService?: string;
  heroIndustry?: string;
  overviewTitle?: string;
  overviewBody?: string;
  whatWeDidTitle?: string;
  whatWeDidBody?: string;
  testimonialQuote?: string;
  testimonialAuthor?: string;
}

const PROJECTS_FR: Record<string, ProjectCopy> = projectsFr;

/** Drops null/empty values so an unfilled Sanity field never hides the fallback. */
export function filled<T extends object>(value: T | null | undefined): Partial<T> {
  return Object.fromEntries(
    Object.entries(value ?? {}).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)),
  ) as Partial<T>;
}

/** French copy of a case study (Sanity first, then the repo), or null if there is none. */
export function frenchProject(slug: string | undefined, fromSanity?: ProjectCopy | null): ProjectCopy | null {
  const copy = { ...PROJECTS_FR[slug ?? ""], ...filled(fromSanity) };
  return copy.excerpt && copy.overviewBody ? copy : null;
}

/**
 * Sends an internal link to its French version when one exists. Pages without
 * a French version (about, blog, legal) keep their English URL.
 */
export function localizeHref(href: string, lang: Lang): string;
export function localizeHref(href: string | undefined, lang: Lang): string | undefined;
export function localizeHref(href: string | undefined, lang: Lang): string | undefined {
  if (lang !== "fr" || !href) return href;
  if (href === "/") return "/fr";
  if (href === "/projects") return "/fr/projects";
  if (href === "/contact") return "/fr/contact";
  const slug = href.match(/^\/projects\/([^/#?]+)$/)?.[1];
  return slug && PROJECTS_FR[slug] ? `/fr${href}` : href;
}

const LABELS_FR: Record<string, string> = {
  home: "Accueil",
  projects: "Projets",
  "our work": "Nos projets",
  about: "À propos",
  "about us": "À propos",
  "inside 1367": "Le studio",
  blog: "Blog",
  contact: "Contact",
  "contact us": "Contact",
  "get in touch": "Nous contacter",
  "privacy policy": "Politique de confidentialité",
  "legal notice": "Mentions légales",
  "london, uk (remote)": "Londres, Royaume-Uni (à distance)",
};

/** Menu labels come from Sanity in English; unknown ones are left as they are. */
export function localizeLabel(label: string, lang: Lang): string {
  return lang === "fr" ? (LABELS_FR[label.trim().toLowerCase()] ?? label) : label;
}

/** hreflang set for a page that exists in both languages. */
export function alternatesFor(enPath: string): { hreflang: string; href: string }[] {
  return [
    { hreflang: "en", href: enPath },
    { hreflang: "fr", href: enPath === "/" ? "/fr" : `/fr${enPath}` },
    { hreflang: "x-default", href: enPath },
  ];
}
