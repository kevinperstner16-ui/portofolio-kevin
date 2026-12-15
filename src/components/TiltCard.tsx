import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { useIsTouch, useReducedMotion } from "../hooks/useMediaQuery";
import { cn } from "../lib/utils";

type Props = HTMLMotionProps<"div"> & { max?: number; lift?: number };

/**
 * Carte qui s'incline en 3D vers la souris, avec un halo qui la suit.
 * Rien ne s'incline sur tactile ou en mouvement réduit.
 */
export function TiltCard({ max = 8, lift = 4, className, children, style, onPointerMove, onPointerLeave, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const off = useIsTouch() || useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const y = useSpring(0, spring);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (off) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    y.set(-lift);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    px.set(0.5);
    py.set(0.5);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("spotlight", className)}
      style={{ ...style, rotateX: off ? 0 : rotateX, rotateY: off ? 0 : rotateY, y: off ? 0 : y, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={leave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
