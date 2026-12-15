import { motion } from "framer-motion";
import { EASE } from "../lib/utils";

/**
 * Révèle un texte lettre par lettre (ou mot par mot).
 * Le texte complet reste lisible par les lecteurs d'écran (aria-label).
 */
export function SplitText({
  text,
  by = "letter",
  delay = 0,
  stagger = 0.035,
  className,
}: {
  text: string;
  by?: "letter" | "word";
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const parts = by === "letter" ? [...text] : text.split(/(\s+)/);
  return (
    <span className={className} aria-label={text} role="text">
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? (
          <span key={i}>{p}</span>
        ) : (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: delay + i * stagger }}
            >
              {p}
            </motion.span>
          </span>
        ),
      )}
    </span>
  );
}
