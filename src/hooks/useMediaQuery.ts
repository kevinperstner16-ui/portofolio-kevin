import { useSyncExternalStore } from "react";

/** Suit une media query CSS et se met à jour si elle change. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

/** Vrai si l'utilisateur a demandé moins d'animations dans son système. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** Vrai sur écran tactile (pas de souris précise) : pas de curseur custom ni d'effets de survol. */
export const useIsTouch = () => !useMediaQuery("(hover: hover) and (pointer: fine)");
