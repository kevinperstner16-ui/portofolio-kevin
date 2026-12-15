import type { T } from "./types";

/** Lignes du terminal PowerShell animé dans le hero. */
export type TermLine = { t: "cmd" | "info" | "ok" | "warn" | "done"; text: T | string };

export const heroScript: TermLine[] = [
  { t: "cmd", text: "Set-ExecutionPolicy Bypass -Scope Process -Force" },
  { t: "cmd", text: ".\\script_securite.ps1" },
  { t: "info", text: { fr: "Vérification des privilèges administrateur...", en: "Checking administrator privileges..." } },
  { t: "ok", text: { fr: "OK - Session administrateur détectée", en: "OK - Administrator session detected" } },
  { t: "info", text: { fr: "== MOTS DE PASSE ==", en: "== PASSWORDS ==" } },
  { t: "ok", text: { fr: "OK - Historique : 24 mots de passe mémorisés", en: "OK - History: 24 passwords remembered" } },
  { t: "ok", text: { fr: "OK - Complexité des mots de passe activée", en: "OK - Password complexity enabled" } },
  { t: "info", text: { fr: "== VERROUILLAGE DE COMPTE ==", en: "== ACCOUNT LOCKOUT ==" } },
  { t: "ok", text: { fr: "OK - Seuil de verrouillage configuré", en: "OK - Lockout threshold configured" } },
  { t: "info", text: { fr: "== COMPTES ==", en: "== ACCOUNTS ==" } },
  { t: "ok", text: { fr: "OK - Compte Administrateur intégré renommé", en: "OK - Built-in Administrator renamed" } },
  { t: "ok", text: { fr: "OK - Compte Invité désactivé", en: "OK - Guest account disabled" } },
  { t: "info", text: { fr: "== PARE-FEU WINDOWS DEFENDER ==", en: "== WINDOWS DEFENDER FIREWALL ==" } },
  { t: "ok", text: { fr: "OK - Profils Domaine / Privé / Public durcis", en: "OK - Domain / Private / Public profiles hardened" } },
  { t: "info", text: { fr: "== DEFENDER & RÈGLES ASR ==", en: "== DEFENDER & ASR RULES ==" } },
  { t: "ok", text: { fr: "OK - Règles de réduction de surface d'attaque actives", en: "OK - Attack surface reduction rules enabled" } },
  { t: "info", text: "== AUDIT · BITLOCKER · EDGE ==" },
  { t: "ok", text: { fr: "OK - Politiques d'audit appliquées", en: "OK - Audit policies applied" } },
  { t: "ok", text: { fr: "OK - Politiques BitLocker appliquées", en: "OK - BitLocker policies applied" } },
  { t: "warn", text: { fr: "Redémarrage requis pour UAC, SMB, BitLocker, Defender", en: "Reboot required for UAC, SMB, BitLocker, Defender" } },
  { t: "done", text: { fr: " DURCISSEMENT TERMINÉ ", en: " HARDENING COMPLETE " } },
];

/** Lignes de l'écran de chargement (affiché une fois par session). */
export const bootLines: { cls: string; text: T | string }[] = [
  { cls: "t-head", text: "KP-OS 3.0 · kevin-perstner.portfolio" },
  { cls: "t-info", text: { fr: "Initialisation du système...", en: "System initialisation..." } },
  { cls: "t-ok", text: { fr: "[ OK ] Profil chargé : Kévin Perstner", en: "[ OK ] Profile loaded: Kévin Perstner" } },
  { cls: "t-ok", text: { fr: "[ OK ] Formation : Epitech Nancy, Bachelor 2e année", en: "[ OK ] Education: Epitech Nancy, Bachelor year 2" } },
  { cls: "t-ok", text: { fr: "[ OK ] Module cybersécurité ............ actif", en: "[ OK ] Cybersecurity module ............ active" } },
  { cls: "t-ok", text: { fr: "[ OK ] Durcissement CIS Windows 11 ...... déployé", en: "[ OK ] CIS Windows 11 hardening ........ deployed" } },
  { cls: "t-ok", text: { fr: "[ OK ] Dalkia · Groupe EDF · DR Grand Est", en: "[ OK ] Dalkia · EDF Group · Grand Est division" } },
  { cls: "t-info", text: { fr: "Vérification des accès...", en: "Checking access..." } },
  { cls: "t-done", text: { fr: "ACCÈS AUTORISÉ", en: "ACCESS GRANTED" } },
];
