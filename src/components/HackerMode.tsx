import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useKonami } from "../hooks/useKonami";
import { useLang, useToast } from "../lib/prefs";

/** Konami code → pluie de caractères plein écran pendant quelques secondes. */
export function HackerMode({ reduce }: { reduce: boolean }) {
  const { lang } = useLang();
  const { showToast } = useToast();
  const [on, setOn] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  const unlock = useCallback(() => {
    showToast(lang === "en" ? "🔓 Hacker mode unlocked" : "🔓 Mode hacker débloqué");
    if (!reduce) setOn(true);
  }, [lang, reduce, showToast]);
  useKonami(unlock);

  useEffect(() => {
    if (!on || !canvas.current) return;
    const c = canvas.current;
    const ctx = c.getContext("2d")!;
    c.width = innerWidth;
    c.height = innerHeight;
    const size = 16;
    const drops = Array.from({ length: Math.ceil(c.width / size) }, () => Math.random() * -40);
    const chars = "アカサタナハマヤラワ0123456789KPCIS<>/{}#$";
    let timer = 0;
    const step = () => {
      ctx.fillStyle = "rgba(6, 8, 12, 0.12)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = `${size}px "JetBrains Mono Variable", monospace`;
      drops.forEach((y, i) => {
        ctx.fillStyle = Math.random() > 0.97 ? "#ffffff" : "#ff4d6d";
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        if (y * size > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      });
      timer = window.setTimeout(step, 40);
    };
    step();
    const stop = setTimeout(() => setOn(false), 5500);
    return () => {
      clearTimeout(timer);
      clearTimeout(stop);
    };
  }, [on]);

  return (
    <AnimatePresence>
      {on && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[120] grid place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          <canvas ref={canvas} className="absolute inset-0 h-full w-full opacity-90" />
          <motion.p
            className="relative rounded-xl border border-[#ff4d6d]/50 bg-[#06080c]/85 px-6 py-4 text-center font-mono text-lg font-bold text-[#ff4d6d]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { delay: 0.4, type: "spring" } }}
          >
            ACCESS GRANTED
            <span className="mt-1 block text-xs font-normal text-[#8b98a9]">
              {lang === "en" ? "psst: type ctf in the terminal" : "psst : tape ctf dans le terminal"}
            </span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
