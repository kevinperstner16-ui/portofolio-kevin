/** Un texte dans les deux langues. */
export type T = { fr: string; en: string };
export type Lang = keyof T;

/*
  Mise en forme possible dans les textes (voir components/Rich.tsx) :
  **gras**   ·   ^{e} pour un exposant   ·   \n pour un retour à la ligne
*/
