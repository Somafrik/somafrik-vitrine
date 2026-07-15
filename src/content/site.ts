// Contenu centralise du site vitrine Somafrik (FR).
// Modifier ce fichier suffit pour mettre a jour l'essentiel des textes.

export const appUrls = {
  app: process.env.NEXT_PUBLIC_APP_URL ?? "https://preprod.somafrik.app",
  register:
    process.env.NEXT_PUBLIC_APP_REGISTER_URL ??
    "https://preprod.somafrik.app/register",
  login:
    process.env.NEXT_PUBLIC_APP_LOGIN_URL ??
    "https://preprod.somafrik.app/login",
};

export const siteConfig = {
  name: "Somafrik",
  shortDescription:
    "La plateforme SaaS qui simplifie la gestion des etablissements scolaires et universitaires.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://somafrik.app",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@somafrik.app",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/somafrik" },
    { label: "Facebook", href: "https://www.facebook.com/somafrik" },
    { label: "X (Twitter)", href: "https://x.com/somafrik" },
  ],
};

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "Fonctionnalites", href: "/fonctionnalites" },
  { label: "Comment ca marche", href: "/comment-ca-marche" },
  { label: "A propos", href: "/a-propos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Solution SaaS multi-pays et multi-etablissements",
  title: "La plateforme qui simplifie la gestion de votre etablissement scolaire",
  description:
    "Somafrik est une application de pilotage pour les etablissements scolaires et universitaires : utilisateurs, droits, eleves, enseignants, presences, notes, paiements, communications et rapports, reunis au meme endroit.",
  primaryCta: { label: "Rejoindre Somafrik", href: appUrls.register },
  secondaryCta: { label: "Decouvrir les modules", href: "/fonctionnalites" },
  highlights: [
    {
      title: "Multi-pays",
      text: "Etablissements, utilisateurs et indicateurs isoles par territoire national.",
    },
    {
      title: "6 modules",
      text: "Etablissements, utilisateurs et roles, scolarite, finance, communication et rapports.",
    },
    {
      title: "Roles & droits",
      text: "Matrice de permissions CRUD configurable par le Superadmin ou par etablissement.",
    },
  ],
};

export const modules = [
  {
    title: "Gestion multi-etablissements",
    description:
      "Creation, validation, suspension et suivi des ecoles ou universites, pays par pays.",
    icon: "buildings",
  },
  {
    title: "Utilisateurs et roles",
    description:
      "Droits CRUD, suspension, reinitialisation de mot de passe et perimetre precis par role.",
    icon: "users",
  },
  {
    title: "Scolarite",
    description:
      "Classes, eleves, enseignants, affectations, presences, notes, examens et bulletins.",
    icon: "book",
  },
  {
    title: "Finance scolaire",
    description:
      "Frais, paiements, reste a payer, impayes et historique detaille par eleve.",
    icon: "wallet",
  },
  {
    title: "Communication",
    description:
      "Annonces, messages aux parents, notifications et suivi des statuts lu / non lu.",
    icon: "chat",
  },
  {
    title: "Rapports",
    description:
      "Indicateurs de pilotage par plateforme, pays, etablissement et role metier.",
    icon: "chart",
  },
];

export const benefits = [
  {
    title: "Un socle centralise",
    text: "Fini les fichiers eparpilles : toute la vie de l'etablissement est reunie dans une seule plateforme securisee.",
  },
  {
    title: "Chacun son tableau de bord",
    text: "Superadmin, admin pays, admin etablissement, secretaire, prefet, enseignant, parent et eleve accedent uniquement a leur perimetre.",
  },
  {
    title: "Donnees separees et securisees",
    text: "Les donnees sont cloisonnees par pays, etablissement, role et perimetre operationnel.",
  },
  {
    title: "Web et mobile synchronises",
    text: "Les actions sont synchronisees avec le backend pour eviter tout ecart entre le web et le mobile.",
  },
];

export const roles = [
  {
    title: "Superadmin",
    text: "Pilote Somafrik : pays, etablissements, droits Admin Pays / Etablissement, conformite et supervision globale.",
  },
  {
    title: "Admin pays",
    text: "Gere les etablissements, les validations et les administrateurs scolaires de son pays.",
  },
  {
    title: "Admin etablissement",
    text: "Administre son ecole : utilisateurs, classes, affectations, communication et rapports.",
  },
  {
    title: "Roles configures",
    text: "Secretaire, prefet, enseignant, parent et eleve accedent selon les droits accordes.",
  },
];

export const howItWorks = [
  {
    step: 1,
    title: "Creation du compte",
    text: "L'etablissement est cree et valide, puis rattache a son pays.",
  },
  {
    step: 2,
    title: "Configuration des roles",
    text: "Le Superadmin ou l'admin definit les utilisateurs, roles et permissions CRUD.",
  },
  {
    step: 3,
    title: "Mise en place de la scolarite",
    text: "Classes, eleves, enseignants et affectations sont enregistres dans la plateforme.",
  },
  {
    step: 4,
    title: "Pilotage au quotidien",
    text: "Presences, notes, paiements et communications sont geres depuis chaque tableau de bord.",
  },
  {
    step: 5,
    title: "Suivi et rapports",
    text: "Les indicateurs de pilotage remontent par etablissement, pays et role metier.",
  },
];

export const trustPoints = [
  "Identification par code etablissement et identifiant unique utilisateur.",
  "Donnees separees par pays, etablissement, role et perimetre operationnel.",
  "Actions synchronisees avec le backend pour eviter les ecarts mobile / web.",
  "Matrice de permissions configurable par le Superadmin ou par etablissement.",
];

export const faq = [
  {
    question: "Qu'est-ce que Somafrik ?",
    answer:
      "Somafrik est une plateforme SaaS de gestion des etablissements scolaires et universitaires. Elle reunit la gestion des utilisateurs, de la scolarite, des finances, de la communication et des rapports dans une seule application multi-pays.",
  },
  {
    question: "A qui s'adresse la plateforme ?",
    answer:
      "Aux ministeres et reseaux scolaires (multi-pays), aux directions d'etablissements, aux equipes administratives et pedagogiques, ainsi qu'aux parents et eleves via des acces dedies.",
  },
  {
    question: "Somafrik gere-t-il plusieurs pays et etablissements ?",
    answer:
      "Oui. Les donnees sont separees par pays et par etablissement, avec des indicateurs et des droits isoles pour chaque territoire.",
  },
  {
    question: "Comment sont gerees les permissions ?",
    answer:
      "Une matrice de permissions CRUD est configurable par le Superadmin ou par etablissement. Chaque role (secretaire, prefet, enseignant, parent, eleve...) accede uniquement a son perimetre.",
  },
  {
    question: "Somafrik est-il accessible sur mobile ?",
    answer:
      "Oui. Les actions web et mobile sont synchronisees avec le backend afin d'eviter tout ecart entre les deux environnements.",
  },
  {
    question: "Comment sont protegees les donnees ?",
    answer:
      "Les donnees sont cloisonnees par pays, etablissement, role et perimetre. Les acces reposent sur un identifiant unique et un code etablissement, avec des permissions strictement definies.",
  },
  {
    question: "Comment devenir partenaire ou demander une demo ?",
    answer:
      "Utilisez le formulaire de contact en choisissant la categorie Partenariat ou Support. Notre equipe vous recontacte rapidement.",
  },
  {
    question: "Comment contacter le support ?",
    answer:
      "Via le formulaire de contact (categorie Support) ou par email a l'adresse indiquee dans le pied de page.",
  },
];

export const about = {
  vision:
    "Offrir a chaque etablissement scolaire africain un outil de pilotage moderne, fiable et accessible, quel que soit son pays.",
  mission:
    "Simplifier la gestion administrative, pedagogique et financiere des ecoles et universites grace a une plateforme unique, securisee et multi-pays.",
  origin:
    "Somafrik est ne du constat que les etablissements manquent souvent d'un systeme centralise pour gerer utilisateurs, scolarite, finances et communication de maniere coherente.",
  values: [
    { title: "Confiance", text: "Securite des donnees et separation stricte des perimetres." },
    { title: "Proximite", text: "Une plateforme pensee pour les realites des etablissements africains." },
    { title: "Modernite", text: "Une experience web et mobile fluide et synchronisee." },
    { title: "Ouverture", text: "Une solution multi-pays, multi-etablissements et multi-roles." },
  ],
  goals: [
    "Etendre la couverture a de nouveaux pays et reseaux scolaires.",
    "Enrichir les modules existants selon les besoins du terrain.",
    "Renforcer les indicateurs de pilotage et la qualite des rapports.",
  ],
};

export const contactCategories = [
  { value: "support", label: "Support" },
  { value: "partenariat", label: "Partenariat" },
  { value: "presse", label: "Presse" },
  { value: "investissement", label: "Investissement" },
  { value: "autre", label: "Autre" },
];
