// Contenu centralisé du site vitrine Somafrik.
// Les principaux textes du site peuvent être modifiés depuis ce fichier.
export const appUrls = {
  app:
    process.env.NEXT_PUBLIC_APP_URL ??
    "https://preprod.somafrik.app",

  register:
    process.env.NEXT_PUBLIC_APP_REGISTER_URL ??
    "https://preprod.somafrik.app/register",

  login:
    process.env.NEXT_PUBLIC_APP_LOGIN_URL ??
    "https://preprod.somafrik.app/connexion",
};

export const siteConfig = {
  name: "Somafrik",

  shortDescription:
    "La plateforme de gouvernance scolaire qui centralise la gestion administrative, pédagogique et financière.",

  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://somafrik.app",

  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
    "contact@somafrik.app",

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/somafrik",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/somafrik",
    },
    {
      label: "X",
      href: "https://x.com/somafrik",
    },
  ],
};

export const nav = [
  {
    label: "Accueil",
    href: "/",
  },
  {
    label: "Fonctionnalités",
    href: "/fonctionnalites",
  },
  {
    label: "Comment ça marche",
    href: "/comment-ca-marche",
  },
  {
    label: "À propos",
    href: "/a-propos",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const hero = {
  eyebrow:
    "Plateforme multi-pays et multi-établissements",

  title:
    "La gouvernance scolaire, du pays jusqu’à la classe",

  description:
    "Somafrik réunit dans une seule plateforme la gestion des établissements, des utilisateurs, des élèves, des enseignants, des classes, des notes, des frais scolaires, des communications et des rapports.",

  primaryCta: {
    label: "Demander une démonstration",
    href: "/contact",
  },

  secondaryCta: {
    label: "Découvrir les fonctionnalités",
    href: "/fonctionnalites",
  },

  highlights: [
    {
      title: "Multi-pays",
      text:
        "Les établissements, utilisateurs et indicateurs sont organisés par territoire national.",
    },
    {
      title: "Web et mobile",
      text:
        "Des espaces adaptés aux équipes administratives, aux enseignants, aux parents et aux élèves.",
    },
    {
      title: "Rôles et droits",
      text:
        "Chaque utilisateur accède uniquement aux fonctionnalités correspondant à ses responsabilités.",
    },
  ],
};

export const modules = [
  {
    title: "Gestion multi-établissements",

    description:
      "Création, validation, suspension et suivi des écoles ou universités, pays par pays.",

    icon: "buildings",
  },
  {
    title: "Utilisateurs et rôles",

    description:
      "Gestion des comptes, des responsabilités, des accès et des périmètres d’intervention.",

    icon: "users",
  },
  {
    title: "Scolarité",

    description:
      "Classes, élèves, enseignants, affectations, présences, notes, examens et bulletins.",

    icon: "book",
  },
  {
    title: "Finance scolaire",

    description:
      "Tarifs, frais, paiements, reste à payer, impayés et historique financier par élève.",

    icon: "wallet",
  },
  {
    title: "Communication",

    description:
      "Annonces, messages aux parents, notifications et suivi des informations transmises.",

    icon: "chat",
  },
  {
    title: "Rapports et pilotage",

    description:
      "Indicateurs et tableaux de bord par plateforme, pays, établissement et profil utilisateur.",

    icon: "chart",
  },
];

export const benefits = [
  {
    title: "Un système centralisé",

    text:
      "La gestion administrative, pédagogique et financière est réunie dans une seule plateforme.",
  },
  {
    title: "Un espace pour chaque profil",

    text:
      "Superadmin, admin pays, direction, secrétariat, enseignants, parents et élèves disposent d’un accès adapté.",
  },
  {
    title: "Des données cloisonnées",

    text:
      "Les informations sont séparées par pays, établissement, rôle et périmètre opérationnel.",
  },
  {
    title: "Une continuité entre le web et le mobile",

    text:
      "Les applications utilisent le même système afin de conserver des données cohérentes et synchronisées.",
  },
];

export const roles = [
  {
    title: "Superadmin",

    text:
      "Supervise les pays, les établissements, les administrateurs, les droits et le fonctionnement global de Somafrik.",
  },
  {
    title: "Admin pays",

    text:
      "Gère les établissements, les validations et les administrateurs scolaires de son pays.",
  },
  {
    title: "Établissement",

    text:
      "La direction, le secrétariat et la préfecture administrent les utilisateurs, les classes, les finances et les rapports.",
  },
  {
    title: "Communauté éducative",

    text:
      "Les enseignants, parents et élèves disposent d’espaces adaptés à leurs besoins et responsabilités.",
  },
];

export const howItWorks = [
  {
    step: 1,

    title: "Création de l’établissement",

    text:
      "L’établissement est enregistré, validé puis rattaché à son pays.",
  },
  {
    step: 2,

    title: "Configuration des accès",

    text:
      "Les utilisateurs, les rôles et les permissions sont configurés selon l’organisation de l’établissement.",
  },
  {
    step: 3,

    title: "Mise en place de la scolarité",

    text:
      "Les classes, les élèves, les enseignants et les affectations sont enregistrés.",
  },
  {
    step: 4,

    title: "Gestion quotidienne",

    text:
      "Les présences, les notes, les paiements et les communications sont gérés depuis les tableaux de bord.",
  },
  {
    step: 5,

    title: "Suivi et pilotage",

    text:
      "Les indicateurs et les rapports facilitent le suivi des établissements et des systèmes éducatifs.",
  },
];

export const trustPoints = [
  "Identification par code établissement et identifiant unique utilisateur.",

  "Données séparées par pays, établissement, rôle et périmètre opérationnel.",

  "Applications web et mobile connectées au même backend.",

  "Permissions configurées selon les responsabilités de chaque utilisateur.",
];

export const faq = [
  {
    question: "Qu’est-ce que Somafrik ?",

    answer:
      "Somafrik est une plateforme de gouvernance scolaire qui centralise la gestion administrative, pédagogique et financière des établissements dans un environnement multi-pays.",
  },
  {
    question: "À qui s’adresse la plateforme ?",

    answer:
      "Somafrik s’adresse aux administrations éducatives, aux réseaux scolaires, aux directions d’établissements, aux équipes administratives et pédagogiques, ainsi qu’aux enseignants, parents et élèves.",
  },
  {
    question:
      "Somafrik gère-t-il plusieurs pays et établissements ?",

    answer:
      "Oui. Les données, les utilisateurs, les droits et les indicateurs sont organisés et séparés par pays et par établissement.",
  },
  {
    question:
      "Comment les permissions sont-elles gérées ?",

    answer:
      "Chaque utilisateur accède uniquement aux fonctions et aux données correspondant à son rôle et à son périmètre de responsabilité.",
  },
  {
    question:
      "Somafrik est-il accessible sur mobile ?",

    answer:
      "Oui. Somafrik comprend une plateforme web et une application mobile connectées au même backend.",
  },
  {
    question:
      "Comment les données sont-elles protégées ?",

    answer:
      "Les données sont cloisonnées par pays, établissement, rôle et périmètre. Les accès reposent sur des identifiants uniques et des permissions définies.",
  },
  {
    question:
      "Comment demander une démonstration ?",

    answer:
      "Utilisez le formulaire de contact en sélectionnant la catégorie Démonstration. L’équipe Somafrik vous recontactera.",
  },
  {
    question:
      "Comment contacter le support ?",

    answer:
      "Utilisez le formulaire de contact ou l’adresse électronique indiquée dans le pied de page.",
  },
];

export const about = {
  vision:
    "Offrir aux systèmes éducatifs et aux établissements africains un outil de pilotage moderne, fiable et accessible.",

  mission:
    "Simplifier la gouvernance et la gestion administrative, pédagogique et financière grâce à une plateforme unique, sécurisée et multi-pays.",

  origin:
    "Somafrik est né du constat que de nombreux établissements manquent d’un système centralisé pour gérer de manière cohérente leurs utilisateurs, leur scolarité, leurs finances et leur communication.",

  values: [
    {
      title: "Confiance",
      text:
        "Sécurité des données et séparation stricte des périmètres.",
    },
    {
      title: "Proximité",
      text:
        "Une plateforme pensée pour les réalités des établissements africains.",
    },
    {
      title: "Modernité",
      text:
        "Une expérience web et mobile cohérente et synchronisée.",
    },
    {
      title: "Ouverture",
      text:
        "Une solution multi-pays, multi-établissements et multi-profils.",
    },
  ],

  goals: [
    "Étendre la plateforme à de nouveaux pays et réseaux scolaires.",

    "Enrichir les modules selon les besoins observés sur le terrain.",

    "Renforcer les indicateurs de pilotage et la qualité des rapports.",
  ],
};

export const contactCategories = [
  {
    value: "demo",
    label: "Démonstration",
  },
  {
    value: "support",
    label: "Support",
  },
  {
    value: "partenariat",
    label: "Partenariat",
  },
  {
    value: "presse",
    label: "Presse",
  },
  {
    value: "investissement",
    label: "Investissement",
  },
  {
    value: "autre",
    label: "Autre",
  },
];