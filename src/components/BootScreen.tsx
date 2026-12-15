import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { bootLines } from "../data/terminal";
import { useLang } from "../lib/prefs";
import { wait } from "../lib/utils";

/** Écran de démarrage façon terminal, une fois par session. Clic ou touche pour passer. */
export function BootScreen({ onDone }: { onDone: () => void }) {
  const { t, d } = useLang();
  const [show, setShow] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stop = false;
    const finish = () => {
      if (stop) return;
      stop = true;
      setShow(false);
    };
    addEventListener("keydown", finish, { once: true });
    addEventListener("pointerdown", finish, { once: true });
    (async () => {
      for (let i = 0; i < bootLines.length; i++) {
        const text = t(bootLines[i].text);
        for (let n = 1; n <= text.length; n += 2) {
          if (stop) return;
          setLines((ls) => [...ls.slice(0, i), text.slice(0, n)]);
          await wait(12);
        }
        setLines((ls) => [...ls.slice(0, i), text]);
        setProgress((i + 1) / bootLines.length);
        await wait(90);
      }
      await wait(450);
      finish();
    })();
    return () => {
      stop = true;
      removeEventListener("keydown", finish);
      removeEventListener("pointerdown", finish);
    };
    // La séquence ne se joue qu'une fois, même si la langue change entre-temps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[200] grid place-items-center bg-[#06080c] px-6"
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
        >
          <div className="w-full max-w-xl font-mono text-[13px] leading-7 text-[#e6edf3] sm:text-sm">
            {lines.map((l, i) => (
              <div key={i} className={bootLines[i].cls}>
                {l}
              </div>
            ))}
            <div className="mt-5 h-[3px] overflow-hidden rounded bg-white/10">
              <motion.div className="h-full origin-left bg-[#ff4d6d]" animate={{ scaleX: progress }} transition={{ duration: 0.25 }} />
            </div>
            <p className="mt-4 text-xs text-[#8b98a9]">{d.boot.skip}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
