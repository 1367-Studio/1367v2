/**
 * French home page copy (/fr). The `homeFrSection` document in Sanity overrides
 * it field by field. Images, videos and logos come from the English sections.
 */
export const homeFr = {
  seoTitle: "Agence web Next.js & Sanity à Marseille | 1367 Studio",
  seoDescription:
    "Agence web à Marseille et Paris, partenaire officiel de Sanity. Nous créons sites sur mesure, portails clients et plateformes SaaS avec Next.js et Sanity.",
  heroTitle: "Votre produit a dépassé\nvotre site web.",
  heroSubtitle: "Nous le reconstruisons avec Next.js et Sanity.",
  heroDescription:
    "Agence web à Marseille et Paris, partenaire officiel de Sanity pour les entreprises et les équipes produit.",
  ctaLabel: "Réserver un appel",
  projectTitle:
    "Chaque mois passé sur un site qui ne suit plus vous coûte des prospects, de la vitesse et du temps.",
  brandsLabel: "Ils nous font confiance :",
  statement:
    "Un site qui vend encore l’offre de l’an dernier. Un CMS que votre équipe évite. Une activité gérée à coups de tableurs. Nous réglons cela avec Next.js, Sanity et des logiciels sur mesure.",
  focusLabel: "Nos expertises",
  // Same order as the English focus areas: images are matched by position.
  focusItems: [
    { title: "Sanity et Next.js", subItems: ["Migrations Sanity", "IA et agents", "Fronts Next.js"] },
    { title: "Plateformes web", subItems: ["Sites vitrines", "Portails clients", "E-commerce"] },
    { title: "Produits logiciels", subItems: ["Plateformes SaaS", "Outils métier", "Applications"] },
    { title: "Systèmes d’entreprise", subItems: ["Outils internes", "Intégrations", "Workflows"] },
    { title: "Infrastructure cloud", subItems: ["Architecture", "Déploiement", "Fiabilité"] },
    { title: "Applications mobiles", subItems: ["Natives", "Multi-plateformes", "Connectées"] },
  ],
  worldwideTitle: "Partout\ndans le monde",
  // Matched to the English featured cases by tag.
  cases: [
    {
      tag: "ASR-TEMP",
      title: "Plateforme d’intérim et site sur mesure",
      rightText:
        "Candidats, offres d’emploi et relation client réunis au même endroit, avec un site que l’équipe gère elle-même.",
      ctaLabel: "Voir le projet",
      ctaHref: "/projects/asr-temp",
    },
    {
      tag: "STRAT ÉCLOSIA",
      title: "Un site pour un cabinet de conseil en stratégie",
      rightText: "L’expertise, les offres et le positionnement du cabinet, présentés clairement.",
      ctaLabel: "Voir le projet",
      ctaHref: "/projects/strat-eclosia",
    },
  ],
  letsBuildTitle: "Réglons ce qui freine votre site.",
  letsBuildDescription:
    "Dites-nous ce que votre site ou vos outils ne permettent pas aujourd’hui. Nous revenons vers vous avec un périmètre clair et la prochaine étape.",
};

export type HomeFr = typeof homeFr;
