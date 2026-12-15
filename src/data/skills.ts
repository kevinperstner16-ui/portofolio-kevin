import type { T } from "./types";

/* Pour ajouter une compétence, ajoute une ligne dans « items ». */

export type SkillGroup = { id: string; icon: string; title: T; items: T[] };

const same = (s: string): T => ({ fr: s, en: s });

export const skillGroups: SkillGroup[] = [
  {
    id: "secu",
    icon: "#",
    title: { fr: "Cybersécurité & systèmes", en: "Cybersecurity & systems" },
    items: [
      { fr: "Durcissement CIS", en: "CIS hardening" },
      same("Windows 11"),
      same("Linux"),
      same("Bash"),
      same("PowerShell"),
      { fr: "Administration systèmes & réseaux", en: "Systems & network administration" },
      { fr: "Audit de sécurité", en: "Security auditing" },
    ],
  },
  {
    id: "dev",
    icon: "</>",
    title: { fr: "Développement", en: "Development" },
    items: ["Python", "JavaScript", "TypeScript", "HTML / CSS", "PHP", "SQL / MySQL", "API", "Lua"].map(same),
  },
  {
    id: "method",
    icon: "§",
    title: { fr: "Documentation & méthode", en: "Documentation & method" },
    items: [
      { fr: "Documentation technique", en: "Technical documentation" },
      { fr: "Schémas réseau", en: "Network diagrams" },
      { fr: "Procédures & rollback", en: "Procedures & rollback" },
      { fr: "Analyse de problèmes", en: "Problem solving" },
      same("Microsoft 365"),
    ],
  },
];

export const languages: { name: T; level: T; pct: number }[] = [
  { name: { fr: "Français", en: "French" }, level: { fr: "natif", en: "native" }, pct: 100 },
  { name: { fr: "Anglais", en: "English" }, level: same("B1"), pct: 60 },
  { name: { fr: "Allemand", en: "German" }, level: same("A2"), pct: 35 },
];

export const qualities: T[] = [
  { fr: "Autonomie", en: "Autonomy" },
  { fr: "Adaptabilité", en: "Adaptability" },
  { fr: "Esprit d'équipe", en: "Team spirit" },
  { fr: "Curiosité", en: "Curiosity" },
  { fr: "Analyse", en: "Analysis" },
  { fr: "Communication", en: "Communication" },
];
