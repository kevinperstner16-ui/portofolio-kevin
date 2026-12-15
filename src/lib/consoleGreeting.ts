import { CONSOLE_HINT } from "./ctf";
import { scrollToTarget } from "../hooks/useLenis";

/* Message affiché dans la console du navigateur pour les curieux (et 1re étape du CTF). */

declare global {
  interface Window {
    hire: () => string;
    ctf: () => string;
  }
}

export function consoleGreeting() {
  const fr = document.documentElement.lang !== "en";
  const art = [" ██╗  ██╗██████╗ ", " ██║ ██╔╝██╔══██╗", " █████╔╝ ██████╔╝", " ██╔═██╗ ██╔═══╝ ", " ██║  ██╗██║     ", " ╚═╝  ╚═╝╚═╝     "].join("\n");
  console.log(`%c${art}`, "color:#ff4d6d;font-family:monospace;font-size:12px;line-height:1.1");
  console.log(
    `%c${fr ? "Tu inspectes mon code ? On devrait parler." : "Inspecting my code? We should talk."}%c\n` +
      (fr ? "→ tape hire() pour me contacter\n→ tape ctf() si tu aimes les défis" : "→ type hire() to get in touch\n→ type ctf() if you like challenges"),
    "color:#3ab8ff;font:700 14px monospace",
    "color:#8b98a9;font:12px monospace",
  );

  window.hire = () => {
    scrollToTarget("#contact");
    setTimeout(() => document.querySelector<HTMLInputElement>("#cf-name")?.focus({ preventScroll: true }), 900);
    return fr ? "Excellent choix. Formulaire ouvert ↓" : "Great choice. Form opened ↓";
  };
  window.ctf = () => {
    console.log("%c" + CONSOLE_HINT, "color:#ff4d6d;font:13px monospace");
    return fr
      ? "Un flag KP{...} est caché sur ce site. Étape 1 : décode la ligne ci-dessus (base64)."
      : "A KP{...} flag is hidden on this site. Step 1: decode the line above (base64).";
  };
}
