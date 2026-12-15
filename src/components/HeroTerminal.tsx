import { useEffect, useRef, useState } from "react";
import { heroScript, type TermLine } from "../data/terminal";
import { useLang } from "../lib/prefs";
import { wait } from "../lib/utils";

type Shown = { t: TermLine["t"]; text: string };

/** Terminal du hero : rejoue en boucle l'exécution du script CIS. */
export function HeroTerminal({ start, reduce }: { start: boolean; reduce: boolean }) {
  const { t, d } = useLang();
  const [lines, setLines] = useState<Shown[]>([]);
  const body = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const full = heroScript.map((l) => ({ t: l.t, text: t(l.text) }));
    if (reduce) return setLines(full);
    if (!start) return;
    let alive = true;
    (async () => {
      while (alive) {
        const buf: Shown[] = [];
        const show = () => alive && setLines([...buf]);
        for (const l of full) {
          if (!alive) return;
          if (l.t === "cmd") {
            const line: Shown = { t: "cmd", text: "" };
            buf.push(line);
            for (let n = 1; n <= l.text.length && alive; n++) {
              line.text = l.text.slice(0, n);
              show();
              await wait(28 + Math.random() * 40);
            }
            await wait(350);
          } else {
            buf.push(l);
            show();
            await wait(l.t === "info" ? 260 : 170);
          }
        }
        await wait(5000);
      }
    })();
    return () => {
      alive = false;
    };
  }, [start, reduce, t]);

  // Garde la dernière ligne visible
  useEffect(() => {
    const el = body.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  return (
    <div className="terminal" role="img" aria-label={d.hero.terminalAria}>
      <div className="terminal-bar">
        <span className="tb-dot bg-[#ff5f57]" />
        <span className="tb-dot bg-[#febc2e]" />
        <span className="tb-dot bg-[#28c840]" />
        <span className="terminal-title">{d.hero.terminal}</span>
      </div>
      <pre ref={body} className="h-[320px] overflow-hidden px-5 py-4 font-mono text-[12.5px] leading-[1.75] whitespace-pre-wrap sm:h-[360px] sm:text-[13px]">
        {lines.map((l, i) => (
          <div key={i}>
            {l.t === "cmd" ? (
              <>
                <span className="t-prompt">PS C:\&gt;</span> <span className="t-cmd">{l.text}</span>
              </>
            ) : (
              <span className={`t-${l.t}`}>{l.t === "ok" ? `[+] ${l.text}` : l.t === "warn" ? `[!] ${l.text}` : l.text}</span>
            )}
          </div>
        ))}
        <span className="caret" />
      </pre>
    </div>
  );
}
