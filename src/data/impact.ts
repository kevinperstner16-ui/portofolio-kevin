import type { T } from "./types";

/** Les 12 contrôles du comparatif avant / après. */
export const compareItems: T[] = [
  { fr: "Historique de 24 mots de passe", en: "24-password history" },
  { fr: "Complexité des mots de passe exigée", en: "Password complexity required" },
  { fr: "Verrouillage après échecs de connexion", en: "Lockout after failed sign-ins" },
  { fr: "Compte Administrateur intégré renommé et désactivé", en: "Built-in Administrator renamed and disabled" },
  { fr: "Compte Invité désactivé", en: "Guest account disabled" },
  { fr: "Comptes Microsoft personnels bloqués", en: "Personal Microsoft accounts blocked" },
  { fr: "Dernier utilisateur masqué à la connexion", en: "Last signed-in user hidden" },
  { fr: "Pare-feu actif sur les 3 profils", en: "Firewall on for all 3 profiles" },
  { fr: "Règles ASR Microsoft Defender actives", en: "Microsoft Defender ASR rules on" },
  { fr: "Audit et journaux de sécurité activés", en: "Security auditing and logs on" },
  { fr: "Politiques BitLocker appliquées", en: "BitLocker policies applied" },
  { fr: "Services inutiles désactivés", en: "Unneeded services disabled" },
];
