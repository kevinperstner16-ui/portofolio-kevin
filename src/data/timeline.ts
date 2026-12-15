import type { T } from "./types";

/* Parcours : expériences et formation, du plus récent au plus ancien. */

export type TimelineItem = {
  kind: "work" | "school" | "cert";
  date: T;
  title: T;
  meta?: T;
  text?: T;
  bullets?: T[];
  badge?: T;
  major?: boolean;
};

const same = (s: string): T => ({ fr: s, en: s });

export const timeline: TimelineItem[] = [
  {
    kind: "work",
    major: true,
    date: { fr: "Juin 2026", en: "June 2026" },
    title: { fr: "Dalkia · Groupe EDF", en: "Dalkia · EDF Group" },
    badge: { fr: "Cybersécurité", en: "Cybersecurity" },
    meta: {
      fr: "Stagiaire, service cybersécurité · Nancy, Direction Régionale Grand Est",
      en: "Intern, cybersecurity department · Nancy, Grand Est Regional Division",
    },
    bullets: [
      { fr: "Contribution à des **audits et contrôles de sécurité**", en: "Contributed to **security audits and controls**" },
      {
        fr: "Durcissement et conformité de postes **Windows 11 selon le CIS Benchmark** : script déployé sur la DR Grand Est",
        en: "Hardening and compliance of **Windows 11 workstations against the CIS Benchmark**: script deployed across the Grand Est division",
      },
      { fr: "Documentation technique et **schémas réseau**", en: "Technical documentation and **network diagrams**" },
      { fr: "Sensibilisation à la sécurisation des infrastructures, des accès et des données", en: "Awareness of securing infrastructure, access and data" },
    ],
  },
  {
    kind: "school",
    date: same("2025 – 2028"),
    title: same("Epitech Nancy"),
    meta: { fr: "Bachelor Informatique · 2^{e} année", en: "Computer Science Bachelor · 2^{nd} year" },
    text: {
      fr: "Programmation & algorithmique, bases de données & API, administration systèmes & réseaux, développement web, cybersécurité, data & IA.",
      en: "Programming & algorithms, databases & APIs, systems & network administration, web development, cybersecurity, data & AI.",
    },
  },
  {
    kind: "work",
    date: same("2024 – 2026"),
    title: same("Archi Tech Lighting"),
    meta: {
      fr: "Gestionnaire de commandes (job étudiant) · Bertrange / Dudelange, Luxembourg",
      en: "Order manager (student job) · Bertrange / Dudelange, Luxembourg",
    },
    text: {
      fr: "Préparation et expédition des commandes, inventaires, suivi des stocks et organisation logistique.",
      en: "Order picking and shipping, inventories, stock tracking and logistics.",
    },
  },
  {
    kind: "school",
    date: same("2025"),
    title: same("Lycée Charles Jully"),
    meta: { fr: "Baccalauréat STI2D, spécialité SIN · Mention Assez bien", en: "French baccalaureate STI2D, digital systems (SIN) · with honours" },
    text: { fr: "Systèmes d'information et numérique, Saint-Avold.", en: "Information systems and digital technology, Saint-Avold." },
  },
  {
    kind: "work",
    date: { fr: "2024 & 2025", en: "2024 & 2025" },
    title: same("SNHBM"),
    meta: {
      fr: "Assistant administratif, département RH (job étudiant) · Luxembourg",
      en: "Administrative assistant, HR department (student job) · Luxembourg",
    },
    text: {
      fr: "Gestion documentaire RH, classement, suivi administratif et communication avec les interlocuteurs.",
      en: "HR document management, filing, administrative follow-up and liaising with contacts.",
    },
  },
  {
    kind: "work",
    date: { fr: "Fév. 2022", en: "Feb. 2022" },
    title: same("Eltech"),
    meta: { fr: "Stage d'observation · Sarreguemines", en: "Observation internship · Sarreguemines" },
    text: { fr: "Première immersion professionnelle dans le secteur électrique.", en: "First professional experience, in the electrical sector." },
  },
  {
    kind: "cert",
    date: same("Certifications"),
    title: { fr: "Certifications hors informatique", en: "Certifications beyond IT" },
    bullets: [
      { fr: "BIA, Brevet d'Initiation Aéronautique", en: "BIA, Aeronautics Initiation Certificate" },
      { fr: "BIMER, Brevet d'Initiation à la Mer", en: "BIMER, Sea Initiation Certificate" },
      { fr: "Brevet de pilote de drone", en: "Drone pilot licence" },
      { fr: "Jeune Sapeur-Pompier (2019 – 2023)", en: "Young Firefighter (2019 – 2023)" },
    ],
  },
];
