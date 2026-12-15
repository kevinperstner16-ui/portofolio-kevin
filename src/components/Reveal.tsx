import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE } from "../lib/utils";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number; as?: "div" | "li" };

/** Fait apparaître son contenu (fondu + montée) quand il entre dans l'écran. */
export function Reveal({ delay = 0, y = 28, as = "div", ...props }: Props) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...(props as HTMLMotionProps<"div"> & HTMLMotionProps<"li">)}
    />
  );
}
