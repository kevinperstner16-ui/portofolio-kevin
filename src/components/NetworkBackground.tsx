import { useEffect, useRef } from "react";
import { useMousePosition } from "../hooks/useMousePosition";

/**
 * Fond animé : un réseau de nœuds verts reliés entre eux, qui se connecte à la souris.
 * Canvas 2D, s'arrête quand l'onglet est caché. Fixe (sans animation) en mouvement réduit.
 */
export function NetworkBackground({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useMousePosition();

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0;
    let nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let line = "53 242 164",
      dot = "160 255 214",
      alpha = 1;

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      line = s.getPropertyValue("--net-line").trim() || line;
      dot = s.getPropertyValue("--net-dot").trim() || dot;
      alpha = parseFloat(s.getPropertyValue("--net-alpha")) || 1;
    };

    const init = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Moins de nœuds sur petit écran : moins de calculs sur mobile
      const count = Math.min(w < 768 ? 40 : 85, Math.floor((w * h) / 18000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const max = 140;
      const mx = mouse.x.get(),
        my = mouse.y.get();
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          // La souris repousse doucement les nœuds proches
          const dxm = a.x - mx,
            dym = a.y - my,
            dm2 = dxm * dxm + dym * dym;
          if (dm2 < 14400) {
            const f = (1 - Math.sqrt(dm2) / 120) * 0.6;
            a.x += (dxm / 120) * f;
            a.y += (dym / 120) * f;
          }
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < max * max) {
            ctx.strokeStyle = `rgb(${line} / ${0.12 * alpha * (1 - Math.sqrt(d2) / max)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 180) {
          ctx.strokeStyle = `rgb(58 184 255 / ${0.28 * alpha * (1 - dm / 180)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
        ctx.fillStyle = `rgb(${dot} / ${0.55 * alpha})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) draw();
    };
    const onResize = () => {
      init();
      if (reduce) draw();
    };
    // Relit les couleurs quand on change de thème
    const themeObs = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    readColors();
    init();
    draw();
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce, mouse]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
