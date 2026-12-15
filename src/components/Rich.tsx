import { Fragment, type ReactNode } from "react";

/**
 * Affiche un texte avec une mise en forme simple :
 * **gras**, `code`, ^{exposant}, et \n pour un retour à la ligne.
 */
export function Rich({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {parse(line)}
        </Fragment>
      ))}
    </>
  );
}

function parse(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|`(.+?)`|\^\{(.+?)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{parse(m[1])}</strong>);
    else if (m[2])
      out.push(
        <code key={m.index} className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
          {m[2]}
        </code>,
      );
    else out.push(<sup key={m.index}>{m[3]}</sup>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
