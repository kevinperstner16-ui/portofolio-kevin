import type { ReactNode } from "react";
import { profile } from "./profile";

/*
  Commandes du terminal interactif.
  Chaque commande renvoie une liste de lignes : [classe CSS, contenu].
  Classes : t-head (titre bleu), t-ok (rose), t-info (gris), t-warn (ambre), t-err (rouge), "" (normal).
  Pour ajouter une commande : ajoute une entrée dans `commands` (et dans `help`).
*/

export type Line = [cls: string, content: ReactNode];
type Tr = (fr: string, en: string) => string;

const link = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
);

export function buildCommands(tr: Tr): Record<string, () => Line[]> {
  const whoami: Line[] = [
    ["t-ok", "Kévin Perstner"],
    ["", tr("Étudiant en 2e année du Bachelor Informatique à Epitech Nancy.", "Second-year Computer Science Bachelor student at Epitech Nancy.")],
    ["", tr("Orienté cybersécurité : systèmes, réseaux, durcissement de postes.", "Focused on cybersecurity: systems, networks, workstation hardening.")],
    ["t-info", tr("Basé entre Nancy et le Luxembourg · Permis B + véhicule", "Based between Nancy and Luxembourg · Driving licence + own car")],
  ];
  const dispo: Line[] = [
    ["t-ok", tr("● Stage conventionné : 4 mois, avril → juillet 2027", "● Internship: 4 months, April → July 2027")],
    ["t-ok", tr("● Alternance : 3e année, 2027/2028", "● Work-study: 3rd year, 2027/2028")],
    ["t-info", tr("Idéalement IT / cybersécurité, Luxembourg ou Grand Est.", "Ideally IT / cybersecurity, Luxembourg or Grand Est.")],
  ];
  const contact: Line[] = [
    ["t-head", "Contact"],
    ["", <> email {link(`mailto:${profile.email}`, profile.email)}</>],
    ["", <> linkedin {link(profile.linkedin, "kévin-perstner")}</>],
    ["", <> github {link(profile.github, profile.githubUser)}</>],
    ["t-info", tr("Tape « message » pour m'écrire directement.", 'Type "message" to write to me directly.')],
  ];

  return {
    help: () => [
      ["t-head", tr("Commandes disponibles", "Available commands")],
      ["", tr("  whoami      qui je suis", "  whoami      who I am")],
      ["", tr("  cis         le projet phare (déployé chez Dalkia)", "  cis         the flagship project (deployed at Dalkia)")],
      ["", tr("  scan        lancer un audit du poste", "  scan        run a workstation audit")],
      ["", tr("  projets     mes autres projets", "  projects    my other projects")],
      ["", tr("  experience  mon parcours pro", "  experience  my work history")],
      ["", tr("  skills      mes compétences", "  skills      my skills")],
      ["", tr("  formation   mes études", "  education   my studies")],
      ["", tr("  dispo       mes disponibilités", "  dispo       my availability")],
      ["", tr("  contact     me joindre", "  contact     get in touch")],
      ["", tr("  message     m'écrire via le formulaire", "  message     write to me via the form")],
      ["", tr("  lang        passer en anglais", "  lang        switch to French")],
      ["", tr("  theme       mode sombre / clair", "  theme       dark / light mode")],
      ["", tr("  ls / cat    fouiller un peu...", "  ls / cat    have a look around...")],
      ["", "  matrix      ;)"],
      ["", tr("  nmap        scanner Kévin", "  nmap        scan Kévin")],
      ["", tr("  ctf         un défi caché sur ce site...", "  ctf         a challenge hidden on this site...")],
      ["", tr("  clear       effacer l'écran", "  clear       clear the screen")],
    ],
    whoami: () => whoami,
    cis: () => [
      ["t-head", tr("Durcissement Windows 11 · CIS Benchmark", "Windows 11 hardening · CIS Benchmark")],
      ["", tr("Script PowerShell qui applique automatiquement les recommandations", "PowerShell script that automatically applies the CIS Benchmark")],
      ["", tr("du CIS Benchmark Windows 11 : 96 fonctions, 16 domaines.", "recommendations for Windows 11: 96 functions, 16 domains.")],
      ["t-ok", tr("✓ Déployé chez Dalkia · Groupe EDF · Direction Régionale Grand Est", "✓ Deployed at Dalkia · EDF Group · Grand Est Regional Division")],
      ["t-info", tr("Livré avec procédure d'installation, rollback et rapport de test.", "Shipped with installation procedure, rollback and test report.")],
      ["t-info", tr("Tape « scan » pour voir ce qu'il vérifie.", 'Type "scan" to see what it checks.')],
    ],
    projets: () => [
      ["t-head", tr("Projets", "Projects")],
      [
        "",
        tr("  [1] Durcissement Windows 11 CIS   PowerShell · déployé en entreprise", "  [1] Windows 11 CIS hardening      PowerShell · deployed in production"),
      ],
      ["", tr("  [2] Optimisation PC Windows       PowerShell · Batch · winget", "  [2] Windows PC optimisation      PowerShell · Batch · winget")],
      [
        "",
        <>
          {tr("  [3] E&K Immobilier                ", "  [3] E&K real estate               ")}Next.js · TypeScript ·{" "}
          {link("https://kevinperstner16-ui.github.io/E-Kimmobilier/", tr("voir le site", "see the website"))}
        </>,
      ],
      ["", tr("  [4] Scripts FiveM                 Lua · JavaScript", "  [4] FiveM scripts                Lua · JavaScript")],
    ],
    experience: () => [
      ["t-head", tr("Expérience", "Experience")],
      ["t-ok", tr("  2026     Dalkia · Groupe EDF, stagiaire cybersécurité (Nancy)", "  2026     Dalkia · EDF Group, cybersecurity intern (Nancy)")],
      ["", tr("  2024-26  Archi Tech Lighting, gestionnaire de commandes (Luxembourg)", "  2024-26  Archi Tech Lighting, order manager (Luxembourg)")],
      ["", tr("  2024-25  SNHBM, assistant administratif RH (Luxembourg)", "  2024-25  SNHBM, HR administrative assistant (Luxembourg)")],
      ["", tr("  2022     Eltech, stage d'observation (Sarreguemines)", "  2022     Eltech, observation internship (Sarreguemines)")],
    ],
    skills: () => [
      ["t-head", tr("Compétences", "Skills")],
      ["", tr("  sécu     CIS · Windows 11 · Linux · Bash · PowerShell · audit", "  security CIS · Windows 11 · Linux · Bash · PowerShell · auditing")],
      ["", "  dev      Python · JS/TS · HTML/CSS · PHP · SQL · API · Lua"],
      ["", tr("  méthode  documentation technique · schémas réseau · rollback", "  method   technical docs · network diagrams · rollback")],
      ["", tr("  langues  français (natif) · anglais B1 · allemand A2", "  langs    French (native) · English B1 · German A2")],
    ],
    formation: () => [
      ["t-head", tr("Formation", "Education")],
      ["", tr("  2025-2028  Epitech Nancy, Bachelor Informatique", "  2025-2028  Epitech Nancy, Computer Science Bachelor")],
      ["", tr("  2025       Bac STI2D SIN, mention AB (Saint-Avold)", "  2025       French baccalaureate STI2D, with honours (Saint-Avold)")],
      ["t-info", tr("  + BIA · BIMER · pilote de drone · Jeune Sapeur-Pompier", "  + BIA · BIMER · drone pilot · Young Firefighter")],
    ],
    dispo: () => dispo,
    contact: () => contact,
    ls: () => [
      [
        "",
        <>
          <span className="t-head">projets/</span> <span className="t-head">cis/</span> cv.txt contact.txt secret.txt
        </>,
      ],
    ],
    "cat cv.txt": () => [...whoami, ["", ""], ...dispo],
    "cat contact.txt": () => contact,
    "cat secret.txt": () => [
      ["t-err", tr("cat: secret.txt: Permission refusée", "cat: secret.txt: Permission denied")],
      ["t-info", tr("(un indice : sudo ?)", "(hint: sudo?)")],
    ],
    date: () => [["", new Date().toLocaleString(tr("fr-FR", "en-GB"))]],
    nmap: () => [
      ["t-info", tr("Starting Nmap 7.95 ( https://nmap.org )", "Starting Nmap 7.95 ( https://nmap.org )")],
      ["", tr("Rapport de scan pour kevin.perstner (127.0.0.1)", "Nmap scan report for kevin.perstner (127.0.0.1)")],
      ["t-info", "PORT      STATE  SERVICE"],
      ["t-ok", tr("22/tcp    open   curiosite", "22/tcp    open   curiosity")],
      ["t-ok", tr("80/tcp    open   motivation", "80/tcp    open   motivation")],
      ["t-ok", tr("443/tcp   open   cybersecurite (chiffrée, évidemment)", "443/tcp   open   cybersecurity (encrypted, obviously)")],
      ["t-ok", tr("2027/tcp  open   stage  (avril → juillet)", "2027/tcp  open   internship  (April → July)")],
      ["t-ok", tr("2028/tcp  open   alternance", "2028/tcp  open   work-study")],
      ["t-err", tr("666/tcp   closed procrastination", "666/tcp   closed procrastination")],
      ["t-info", tr("Nmap terminé : 1 humain motivé détecté.", "Nmap done: 1 motivated human found.")],
    ],
    cd: () => [["t-info", tr("Pas besoin de bouger : tout est ici. Essaie « ls ».", 'No need to move: everything is here. Try "ls".')]],
  };
}

export const aliases: Record<string, string> = {
  dalkia: "experience",
  xp: "experience",
  projects: "projets",
  education: "formation",
  availability: "dispo",
  mail: "message",
};

/** Raccourcis cliquables sous le terminal. */
export const hints = ["help", "whoami", "cis", "scan", "nmap", "projets", "ctf", "matrix", "sudo rm -rf /"];
