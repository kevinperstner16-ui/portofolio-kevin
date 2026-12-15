import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { useLang } from "../lib/prefs";
import { wait } from "../lib/utils";

/** Rôle tapé au clavier, puis effacé, puis le suivant... */
export function TypedRole({ start, reduce }: { start: boolean; reduce: boolean }) {
  const { t } = useLang();
  const roles = profile.roles.map(t);
  const [text, setText] = useState(roles[0]);
  const key = roles.join("|");

  useEffect(() => {
    const list = key.split("|");
    setText(list[0]);
    if (reduce || !start) return;
    let alive = true;
    (async () => {
      let i = 0;
      await wait(2400);
      while (alive) {
        const cur = list[i % list.length];
        for (let n = cur.length; n >= 0 && alive; n--) {
          setText(cur.slice(0, n));
          await wait(22);
        }
        i++;
        const next = list[i % list.length];
        for (let n = 0; n <= next.length && alive; n++) {
          setText(next.slice(0, n));
          await wait(45);
        }
        await wait(2200);
      }
    })();
    return () => {
      alive = false;
    };
  }, [key, start, reduce]);

  return (
    <p className="mt-6 min-h-[1.6em] font-mono text-[clamp(0.95rem,1.8vw,1.15rem)]">
      <span className="text-accent">&gt; </span>
      <span>{text}</span>
      <span className="caret" aria-hidden />
    </p>
  );
}
