/*
  Estimation simple de la robustesse d'un mot de passe (sans bibliothèque).
  Entropie = longueur × log2(taille de l'alphabet utilisé), avec des pénalités
  pour les mots courants, les répétitions et les suites (abc, 123, azerty...).
*/

const COMMON = [
  "password",
  "motdepasse",
  "azerty",
  "qwerty",
  "123456",
  "admin",
  "welcome",
  "bienvenue",
  "soleil",
  "iloveyou",
  "jetaime",
  "dragon",
  "football",
  "monkey",
  "letmein",
  "master",
  "doudou",
  "chouchou",
  "loulou",
  "marseille",
  "paris",
  "nancy",
  "princesse",
  "superman",
  "batman",
  "secret",
  "root",
  "toor",
  "test",
  "changeme",
];
const SEQUENCES = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "azertyuiop", "qwertyuiop", "qsdfghjklm", "asdfghjkl", "wxcvbn", "zxcvbnm"];

export type PasswordReport = {
  entropy: number;
  score: 0 | 1 | 2 | 3 | 4;
  seconds: number;
  checks: { length: boolean; complexity: boolean; common: boolean };
};

export function analyzePassword(pw: string): PasswordReport {
  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^a-zA-Z0-9]/].map((r) => r.test(pw));
  const pool = [26, 26, 10, 33].reduce((sum, size, i) => sum + (classes[i] ? size : 0), 0);
  let entropy = pw.length * Math.log2(pool || 1);

  const lower = pw.toLowerCase();
  const leet = lower.replace(/[@4]/g, "a").replace(/3/g, "e").replace(/[1!]/g, "i").replace(/0/g, "o").replace(/[5$]/g, "s");
  const isCommon = COMMON.some((w) => leet.includes(w) || lower.includes(w));
  if (isCommon) entropy = Math.min(entropy, 18 + Math.max(0, pw.length - 8) * 2);

  // Répétitions (aaa) et suites (abc, 123, azerty) : moins de hasard qu'il n'y paraît
  const repeats = (pw.match(/(.)\1{2,}/g) || []).length;
  let seq = 0;
  for (const s of SEQUENCES)
    for (let i = 0; i + 3 <= s.length; i++) if (lower.includes(s.slice(i, i + 3)) || lower.includes([...s.slice(i, i + 3)].reverse().join(""))) seq++;
  // Années (1990, 2026...) et schéma classique « Prenom2026! » : très prévisibles
  const years = (pw.match(/(19|20)\d{2}/g) || []).length;
  const humanPattern = /^[A-Z]?[a-z]+\d+[^a-zA-Z0-9]{0,2}$/.test(pw);
  entropy = Math.max(0, entropy - repeats * 6 - Math.min(seq, 6) * 4 - years * 10 - (humanPattern ? 14 : 0));

  const seconds = Math.pow(2, entropy) / 2 / 1e10;
  const score = (entropy < 35 ? 0 : entropy < 50 ? 1 : entropy < 65 ? 2 : entropy < 80 ? 3 : 4) as PasswordReport["score"];
  return {
    entropy,
    score,
    seconds,
    checks: { length: pw.length >= 14, complexity: classes.filter(Boolean).length >= 3, common: !isCommon && pw.length > 0 },
  };
}

/** Transforme une durée en secondes en texte lisible. */
export function humanTime(sec: number, units: Record<"s" | "min" | "h" | "d" | "y" | "c", string>, instant: string) {
  if (sec < 1) return instant;
  const steps: [number, keyof typeof units][] = [
    [60, "s"],
    [60, "min"],
    [24, "h"],
    [365, "d"],
    [100, "y"],
  ];
  let v = sec;
  for (const [div, unit] of steps) {
    if (v < div) return `${Math.round(v)} ${units[unit]}`;
    v /= div;
  }
  return v > 1e6 ? `> 1 000 000 ${units.c}` : `${Math.round(v).toLocaleString()} ${units.c}`;
}
