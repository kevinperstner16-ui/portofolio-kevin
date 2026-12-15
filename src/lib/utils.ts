export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
/** Courbe utilisée partout : départ rapide, arrivée douce. */
export const EASE = [0.16, 1, 0.3, 1] as const;
