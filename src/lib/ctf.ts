/*
  Mini-CTF caché dans le site. Parcours :
  1. console du navigateur → indice en base64
  2. /robots.txt → page cachée vault.html
  3. vault.html → mot de passe dans un commentaire HTML → chaîne hexadécimale
  4. terminal du site : `decrypt <hex>` puis `submit <flag>`
  Seule l'empreinte SHA-256 du flag est stockée ici, pas le flag lui-même.
*/
export const FLAG_SHA256 = "9690021ead6b969073153a92644f44d842559f3cb3ae15f046bfeef58309ec4e";
export const CONSOLE_HINT = "RXRhcGUgMiAvIFN0ZXAgMiA6IGxlcyByb2JvdHMgZW4gc2F2ZW50IHBsdXMgcXVlIHRvaSAtPiAuL3JvYm90cy50eHQ=";

export async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function hexToText(hex: string) {
  const clean = hex.replace(/\s+/g, "").replace(/^0x/i, "");
  if (!/^([0-9a-f]{2})+$/i.test(clean)) return null;
  return new TextDecoder().decode(new Uint8Array(clean.match(/../g)!.map((h) => parseInt(h, 16))));
}

export const ctfSolved = () => localStorage.getItem("kp-ctf") === "solved";
export const markSolved = () => localStorage.setItem("kp-ctf", "solved");
