import type { T } from "./types";

export const profile = {
  firstName: "Kévin",
  lastName: "Perstner",
  email: "kevin.perstner16@gmail.com",
  github: "https://github.com/kevinperstner16-ui",
  githubUser: "kevinperstner16-ui",
  linkedin: "https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9",
  /** Mets ici le chemin d'une photo dans public/ (ex. "photo.webp") pour l'afficher dans « À propos ». */
  photo: "photo.webp" as string,

  status: { fr: "Disponible · Stage avril → juillet 2027", en: "Available · Internship April → July 2027" } as T,

  /** Les rôles tapés au clavier dans le hero, l'un après l'autre. */
  roles: [
    { fr: "Étudiant Epitech · Cybersécurité", en: "Epitech student · Cybersecurity" },
    { fr: "Durcissement Windows 11 · CIS Benchmark", en: "Windows 11 hardening · CIS Benchmark" },
    { fr: "Scripts PowerShell · Bash · Python", en: "PowerShell · Bash · Python scripting" },
    { fr: "Stage chez Dalkia · Groupe EDF", en: "Internship at Dalkia · EDF Group" },
    { fr: "Futur alternant IT / sécurité", en: "Future IT / security work-study student" },
  ] as T[],

  heroText: {
    fr: "Étudiant en 2^{e} année du Bachelor Informatique à **Epitech Nancy**, je me spécialise en **cybersécurité**. Mon script de durcissement Windows 11 selon le **CIS Benchmark** est déployé chez **Dalkia (Groupe EDF), Direction Régionale Grand Est**.",
    en: "Second-year Computer Science Bachelor student at **Epitech Nancy**, specialising in **cybersecurity**. My Windows 11 hardening script based on the **CIS Benchmark** is deployed at **Dalkia (EDF Group), Grand Est Regional Division**.",
  } as T,

  /** Texte de la section « À propos », révélé mot par mot au scroll. */
  about: {
    fr: "Je construis des systèmes plus sûrs, un poste à la fois. Pendant mon stage au service cybersécurité de Dalkia, j'ai transformé le CIS Benchmark Windows 11 en un script PowerShell déployé sur toute une direction régionale. Ma façon de travailler : un code commenté, documenté et réversible, pensé pour être repris par une équipe.",
    en: "I build safer systems, one workstation at a time. During my internship in Dalkia's cybersecurity department, I turned the Windows 11 CIS Benchmark into a PowerShell script deployed across an entire regional division. How I work: commented, documented and reversible code, designed for a team to pick up.",
  } as T,

  facts: [
    { k: "loc", v: { fr: "Nancy · Luxembourg", en: "Nancy · Luxembourg" } },
    { k: { fr: "permis", en: "licence" }, v: { fr: "B + véhicule", en: "B + own car" } },
    { k: "école", v: { fr: "Epitech Nancy", en: "Epitech Nancy" } },
  ] as { k: string | T; v: T }[],

  /** Chiffres clés avec compteur animé. Sans « value », le texte « display » est affiché tel quel. */
  stats: [
    { value: 96, label: { fr: "fonctions PowerShell\nde durcissement", en: "PowerShell hardening\nfunctions" } },
    { value: 16, label: { fr: "domaines CIS\ncouverts", en: "CIS domains\ncovered" } },
    { value: 1368, label: { fr: "lignes de script\ndocumentées", en: "documented\nscript lines" } },
    { display: "EDF", label: { fr: "déployé chez Dalkia\nDR Grand Est", en: "deployed at Dalkia\nGrand Est division" } },
  ] as { value?: number; display?: string; label: T }[],

  contactText: {
    fr: "Je recherche un **stage conventionné de 4 mois consécutifs (avril → juillet 2027)**, puis une **alternance en 3^{e} année (2027/2028)**, idéalement au sein d'une équipe IT / cybersécurité au Luxembourg ou dans le Grand Est.",
    en: "I am looking for a **4-month internship (April → July 2027)**, followed by a **work-study programme in my 3^{rd} year (2027/2028)**, ideally within an IT / cybersecurity team in Luxembourg or the Grand Est region.",
  } as T,

  marquee: {
    fr: [
      "CIS Benchmark",
      "PowerShell",
      "Windows 11",
      "Durcissement",
      "Pare-feu",
      "BitLocker",
      "Règles ASR",
      "Audit",
      "Linux",
      "Bash",
      "Python",
      "Réseaux",
      "LAPS",
      "Defender",
    ],
    en: [
      "CIS Benchmark",
      "PowerShell",
      "Windows 11",
      "Hardening",
      "Firewall",
      "BitLocker",
      "ASR rules",
      "Auditing",
      "Linux",
      "Bash",
      "Python",
      "Networking",
      "LAPS",
      "Defender",
    ],
  },
};
