import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMousePosition } from "../hooks/useMousePosition";

type Mode = "default" | "link" | "text" | "hidden";

/**
 * Curseur personnalisé : un point rose qui devient un anneau sur les éléments
 * cliquables et une barre « ▌ » sur les champs de texte. Monté seulement sur
 * ordinateur (voir App.tsx).
 */
export function Cursor() {
  const { x, y } = useMousePosition();
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.3 });
  const [mode, setMode] = useState<Mode>("hidden");
  const [down, setDown] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("has-cursor");
    const over = (e: PointerEvent) => {
      const el = e.target as Element | null;
      if (!el?.closest) return;
      if (el.closest("input:not([type=radio]):not([type=checkbox]), textarea")) setMode("text");
      else if (el.closest("a, button, label, [role=button], [data-cursor=link], select")) setMode("link");
      else setMode("default");
    };
    const leave = () => setMode("hidden");
    const pd = () => setDown(true);
    const pu = () => setDown(false);
    addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    addEventListener("pointerdown", pd);
    addEventListener("pointerup", pu);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("pointerdown", pd);
      removeEventListener("pointerup", pu);
    };
  }, []);

  const ring = mode === "link";
  const text = mode === "text";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      {/* Anneau qui suit avec un léger retard */}
      <motion.div
        className="absolute left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-accent"
        style={{ x: sx, y: sy }}
        animate={{ scale: ring ? (down ? 1.1 : 1.5) : text ? 0 : down ? 0.6 : 0.85, opacity: mode === "hidden" ? 0 : ring ? 1 : 0.35 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />
      {/* Point (ou barre de texte) collé à la souris */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div
          className="-ml-[3px] -mt-[3px] bg-accent"
          animate={{
            width: text ? 2 : 6,
            height: text ? 22 : 6,
            borderRadius: text ? 1 : 6,
            translateY: text ? -8 : 0,
            scale: ring ? 0 : 1,
            opacity: mode === "hidden" ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.div>
    </div>
  );
}
