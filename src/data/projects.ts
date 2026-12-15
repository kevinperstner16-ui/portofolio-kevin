import type { T } from "./types";

/*
  ─── Ajouter un projet ───
  Copie un bloc ci-dessous, change l'id (unique) et remplis les champs.
  - icon     : 2-3 lettres affichées sur la vignette (ex. "PY")
  - image    : facultatif, chemin d'une image dans public/ (ex. "projets/mon-projet.webp")
  - hue      : teinte de la vignette générée si pas d'image (0-360)
  - links    : demo / code, facultatifs
*/

export type Project = {
  id: string;
  icon: string;
  hue: number;
  image?: string;
  featured?: boolean;
  kicker: T;
  title: T;
  summary: T;
  details: T[];
  tags: string[];
  links?: { demo?: string; code?: string };
  note?: T;
  badges?: T[];
};

export const projects: Project[] = [
  {
    id: "cis",
    icon: "CIS",
    hue: 350,
    featured: true,
    kicker: { fr: "Projet phare · Cybersécurité", en: "Flagship project · Cybersecurity" },
    title: { fr: "Durcissement Windows 11 · CIS Benchmark", en: "Windows 11 hardening · CIS Benchmark" },
    badges: [
      { fr: "Déployé en entreprise", en: "Deployed in production" },
      { fr: "Dalkia · Groupe EDF", en: "Dalkia · EDF Group" },
      { fr: "Direction Régionale Grand Est", en: "Grand Est Regional Division" },
    ],
    summary: {
      fr: "Script PowerShell qui applique automatiquement les recommandations du **CIS Benchmark Windows 11** pour sécuriser un poste de travail. Réalisé pendant mon stage au service cybersécurité de Dalkia (Groupe EDF), il a été **déployé sur les postes de la Direction Régionale Grand Est**.",
      en: "PowerShell script that automatically applies the **CIS Benchmark for Windows 11** recommendations to secure a workstation. Built during my internship in the cybersecurity department of Dalkia (EDF Group), it was **deployed on the workstations of the Grand Est Regional Division**.",
    },
    details: [
      {
        fr: "Vérifie les droits administrateur avant toute action, applique chaque règle et affiche une trace `OK` pour chacune",
        en: "Checks administrator rights before doing anything, applies each rule and logs an `OK` trace for every one",
      },
      {
        fr: "Livré avec une **procédure d'installation**, une **procédure de rollback** et un **rapport de test**",
        en: "Shipped with an **installation procedure**, a **rollback procedure** and a **test report**",
      },
      {
        fr: "Pensé pour être exploité par une équipe : commenté, modulaire (96 fonctions), réversible",
        en: "Designed for a team to run: commented, modular (96 functions), reversible",
      },
    ],
    tags: ["PowerShell", "CIS Benchmark", "Windows 11", "GPO / Registre", "secedit", "auditpol"],
    note: { fr: "// dépôt privé, code présenté sur demande", en: "// private repository, code available on request" },
  },
  {
    id: "optim",
    icon: "PS",
    hue: 205,
    image: "projets/optim.webp",
    kicker: { fr: "Systèmes · Automatisation", en: "Systems · Automation" },
    title: { fr: "Optimisation PC Windows", en: "Windows PC optimisation" },
    summary: {
      fr: "Kit USB pour optimiser un PC Windows 10/11 neuf : détection du matériel et installation des pilotes, debloat, réglages performance.",
      en: "USB toolkit to optimise a fresh Windows 10/11 PC: hardware detection and driver installation, debloat, performance tweaks.",
    },
    details: [
      {
        fr: "Détection du matériel et installation des pilotes **NVIDIA / AMD / Intel**",
        en: "Hardware detection and **NVIDIA / AMD / Intel** driver installation",
      },
      { fr: "Debloat et réglages de performance", en: "Debloat and performance tweaks" },
      {
        fr: "**Point de restauration** et sauvegarde de chaque valeur modifiée, avec un **script d'annulation complet**",
        en: "**Restore point** and backup of every modified value, with a **full undo script**",
      },
    ],
    tags: ["PowerShell", "Batch", "winget", "Rollback"],
  },
  {
    id: "ek",
    icon: "TS",
    hue: 160,
    image: "projets/ek.webp",
    kicker: { fr: "Web · Full-stack", en: "Web · Full-stack" },
    title: { fr: "E&K Immobilier", en: "E&K Real Estate" },
    summary: {
      fr: "Site d'agence immobilière : catalogue de biens, disponibilité en temps réel, pages détaillées avec formulaire de demande.",
      en: "Real-estate agency website: property catalogue, real-time availability, detail pages with an enquiry form.",
    },
    details: [
      { fr: "Catalogue de biens avec **disponibilité en temps réel**", en: "Property catalogue with **real-time availability**" },
      { fr: "Pages détaillées avec **formulaire de demande**", en: "Detail pages with an **enquiry form**" },
      { fr: "**Espace d'administration** et authentification", en: "**Admin area** and authentication" },
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "PostgreSQL"],
    links: {
      demo: "https://kevinperstner16-ui.github.io/E-Kimmobilier/",
      code: "https://github.com/kevinperstner16-ui/E-Kimmobilier",
    },
  },
  {
    id: "fivem",
    icon: "LUA",
    hue: 35,
    kicker: { fr: "Scripting · Jeu multijoueur", en: "Scripting · Multiplayer game" },
    title: { fr: "Scripts FiveM", en: "FiveM scripts" },
    summary: {
      fr: "Création et adaptation de scripts Lua / JavaScript pour serveurs multijoueurs FiveM.",
      en: "Creating and adapting Lua / JavaScript scripts for FiveM multiplayer servers.",
    },
    details: [
      { fr: "Logique métier côté **client et serveur**", en: "Business logic on **client and server** side" },
      { fr: "Personnalisation de fonctionnalités", en: "Custom features" },
      { fr: "Travail sur l'expérience joueur", en: "Work on the player experience" },
    ],
    tags: ["Lua", "JavaScript", "Client / Serveur"],
  },
  {
    id: "epitech",
    icon: "EPI",
    hue: 265,
    kicker: { fr: "Epitech · Pédagogie par projets", en: "Epitech · Project-based learning" },
    title: { fr: "Projets Epitech", en: "Epitech projects" },
    summary: {
      fr: "Algorithmique, développement web et API, bases de données, programmation orientée objet, Linux et Bash.",
      en: "Algorithms, web development and APIs, databases, object-oriented programming, Linux and Bash.",
    },
    details: [
      { fr: "Algorithmique et programmation **C / C++**", en: "Algorithms and **C / C++** programming" },
      { fr: "Développement web et **API**, bases de données **SQL / MySQL**", en: "Web development and **APIs**, **SQL / MySQL** databases" },
      { fr: "Programmation orientée objet, environnements **Linux et Bash**", en: "Object-oriented programming, **Linux and Bash** environments" },
    ],
    tags: ["C / C++", "Python", "SQL", "Linux", "Bash"],
  },
];

/** Les 16 domaines couverts par le script CIS (affichés dans le détail du projet). */
export const cisDomains: T[] = [
  { fr: "Politique de mots de passe", en: "Password policy" },
  { fr: "Verrouillage des comptes", en: "Account lockout" },
  { fr: "Comptes intégrés (Admin / Invité)", en: "Built-in accounts (Admin / Guest)" },
  { fr: "LAPS", en: "LAPS" },
  { fr: "Authentification & accès réseau", en: "Authentication & network access" },
  { fr: "Pare-feu : profil domaine", en: "Firewall: domain profile" },
  { fr: "Pare-feu : profil privé", en: "Firewall: private profile" },
  { fr: "Pare-feu : profil public", en: "Firewall: public profile" },
  { fr: "Audit & journaux", en: "Auditing & logs" },
  { fr: "Microsoft Defender", en: "Microsoft Defender" },
  { fr: "Règles ASR", en: "ASR rules" },
  { fr: "Windows Update", en: "Windows Update" },
  { fr: "Services à désactiver", en: "Services to disable" },
  { fr: "BitLocker", en: "BitLocker" },
  { fr: "Microsoft Edge", en: "Microsoft Edge" },
  { fr: "UAC & SMB", en: "UAC & SMB" },
];
