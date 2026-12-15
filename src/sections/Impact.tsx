import { motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { compareItems } from "../data/impact";
import { useLang } from "../lib/prefs";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Magnetic } from "../components/Magnetic";
import { cn, EASE, wait } from "../lib/utils";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { PasswordLab } from "../components/PasswordLab";

export function Impact({ reduce }: { reduce: boolean }) {
  const { d } = useLang();
  return (
    <section id="impact" aria-labelledby="impact-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="impact-title" index={d.sections.impact.idx} title={d.sections.impact.title} />
      <NetMap reduce={reduce} />
      <Compare reduce={reduce} />
      <PasswordLab />
    </section>
  );
}

/* ───────────── Schéma réseau : le script part du poste admin et durcit chaque poste ───────────── */

type Box = { x: number; y: number; w: number; h: number };
type Layout = { view: string; admin: Box; net: Box; pcs: (Box & { id: number })[]; vertical: boolean };

// Schéma large (ordinateur) : de gauche à droite
const WIDE: Layout = {
  view: "0 0 1000 440",
  vertical: false,
  admin: { x: 110, y: 220, w: 190, h: 66 },
  net: { x: 420, y: 220, w: 160, h: 66 },
  pcs: [700, 885].flatMap((x, ci) => [55, 165, 275, 385].map((y, ri) => ({ x, y, w: 150, h: 58, id: ci * 4 + ri + 1 }))),
};
// Schéma étroit (mobile) : de haut en bas
const TALL: Layout = {
  view: "0 0 400 600",
  vertical: true,
  admin: { x: 200, y: 45, w: 230, h: 62 },
  net: { x: 200, y: 175, w: 190, h: 62 },
  pcs: [0, 1, 2, 3].flatMap((ri) => [103, 297].map((x, ci) => ({ x, y: 300 + ri * 82, w: 180, h: 56, id: ri * 2 + ci + 1 }))),
};
const PC_COUNT = WIDE.pcs.length;

const curve = (a: { x: number; y: number }, b: { x: number; y: number }, vertical: boolean) => {
  if (vertical) {
    const my = (a.y + b.y) / 2;
    return `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
  }
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
};
const outOf = (n: Box, v: boolean) => (v ? { x: n.x, y: n.y + n.h / 2 } : { x: n.x + n.w / 2, y: n.y });
const into = (n: Box, v: boolean) => (v ? { x: n.x, y: n.y - n.h / 2 } : { x: n.x - n.w / 2, y: n.y });
const ICON = {
  term: (h: number) => `M14 ${h / 2 - 11} h22 v22 h-22 Z M18 ${h / 2 - 4} l4 4 l-4 4 M25 ${h / 2 + 5} h6`,
  sw: (h: number) => `M13 ${h / 2 - 9} h24 v7 h-24 Z M13 ${h / 2 + 2} h24 v7 h-24 Z M17 ${h / 2 - 5.5} h2 M17 ${h / 2 + 5.5} h2`,
  pc: (h: number) => `M14 ${h / 2 - 10} h22 v15 h-22 Z M21 ${h / 2 + 9} h8 M25 ${h / 2 + 5} v4`,
};

function Node({ n, icon, label, sub, core, state }: { n: Box; icon: string; label: string; sub: string; core?: boolean; state?: "ok" | "pending" }) {
  return (
    <g transform={`translate(${n.x - n.w / 2},${n.y - n.h / 2})`}>
      {/* Fond opaque : les traits ne se voient pas à travers la case */}
      <rect width={n.w} height={n.h} rx={10} className="fill-surface-solid" />
      <rect
        width={n.w}
        height={n.h}
        rx={10}
        className={cn(
          "transition-[fill,stroke] duration-500",
          core || state === "ok" ? "fill-[var(--accent-soft)] stroke-accent" : "fill-surface-solid stroke-line-strong",
        )}
        strokeWidth={1.5}
      />
      <path
        d={icon}
        fill="none"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("transition-[stroke] duration-500", core || state === "ok" ? "stroke-accent" : "stroke-muted")}
      />
      <text x={46} y={n.h / 2 - 3} className="fill-text font-sans text-[14px] font-semibold">
        {label}
      </text>
      <text x={46} y={n.h / 2 + 14} className={cn("font-mono text-[11px] transition-[fill] duration-500", state === "ok" ? "fill-accent" : "fill-muted")}>
        {sub}
      </text>
    </g>
  );
}

function NetMap({ reduce }: { reduce: boolean }) {
  const { d } = useLang();
  const narrow = useMediaQuery("(max-width: 640px)");
  const L = narrow ? TALL : WIDE;
  const { admin: ADMIN, net: NET, pcs: PCS, vertical: V } = L;
  const svgRef = useRef<SVGSVGElement>(null);
  const mainRef = useRef<SVGPathElement>(null);
  const pcRefs = useRef<(SVGPathElement | null)[]>([]);
  const packets = useRef<SVGGElement>(null);
  const token = useRef(0);
  const inView = useInView(svgRef, { once: true, amount: 0.45 });
  const [mainLit, setMainLit] = useState(false);
  const [lit, setLit] = useState<boolean[]>(() => Array(PC_COUNT).fill(false));
  const [ok, setOk] = useState<boolean[]>(() => Array(PC_COUNT).fill(false));

  // Un « paquet » qui suit un chemin du schéma
  const packet = (path: SVGPathElement, duration: number, my: number) =>
    new Promise<boolean>((resolve) => {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", "5");
      dot.setAttribute("class", "fill-accent");
      dot.style.filter = "drop-shadow(0 0 6px var(--accent))";
      packets.current?.appendChild(dot);
      const len = path.getTotalLength();
      const t0 = performance.now();
      const step = (now: number) => {
        if (my !== token.current) return (dot.remove(), resolve(false));
        const p = Math.min((now - t0) / duration, 1);
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const pt = path.getPointAtLength(len * e);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
        if (p < 1) requestAnimationFrame(step);
        else (dot.remove(), resolve(true));
      };
      requestAnimationFrame(step);
    });

  const run = useCallback(async () => {
    const my = ++token.current;
    packets.current?.replaceChildren();
    setMainLit(false);
    setLit(Array(PC_COUNT).fill(false));
    setOk(Array(PC_COUNT).fill(false));
    if (reduce) {
      setMainLit(true);
      setLit(Array(PC_COUNT).fill(true));
      setOk(Array(PC_COUNT).fill(true));
      return;
    }
    await wait(400);
    if (my !== token.current) return;
    setMainLit(true);
    if (!(await packet(mainRef.current!, 900, my))) return;
    await Promise.all(
      Array.from({ length: PC_COUNT }, async (_, i) => {
        await wait(i * 200);
        if (my !== token.current) return;
        setLit((l) => l.map((v, j) => (j === i ? true : v)));
        if (await packet(pcRefs.current[i]!, 850, my)) setOk((o) => o.map((v, j) => (j === i ? true : v)));
      }),
    );
  }, [reduce]);

  useEffect(() => {
    if (inView) run();
  }, [inView, run]);
  useEffect(() => () => void token.current++, []);

  const count = ok.filter(Boolean).length;

  return (
    <Reveal className="card spotlight p-5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">{d.impact.netKicker}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-strong">{d.impact.netTitle}</h3>
        </div>
        <Magnetic>
          <button type="button" onClick={run} className="btn btn-ghost min-h-10 px-4 text-sm">
            {d.impact.replay}
          </button>
        </Magnetic>
      </div>

      <div>
        <svg ref={svgRef} viewBox={L.view} role="img" aria-label={d.impact.netAria} className="mx-auto w-full max-w-[420px] overflow-visible sm:max-w-none">
          <g fill="none" strokeWidth={2}>
            <path
              ref={mainRef}
              d={curve(outOf(ADMIN, V), into(NET, V), V)}
              className={cn("transition-[stroke] duration-500", mainLit ? "stroke-accent" : "stroke-line-strong")}
              strokeDasharray={mainLit ? "0" : "4 6"}
            />
            {PCS.map((p, i) => (
              <path
                key={p.id}
                ref={(el) => {
                  pcRefs.current[i] = el;
                }}
                d={curve(outOf(NET, V), into(p, V), V)}
                className={cn("transition-[stroke] duration-500", lit[i] ? "stroke-accent/70" : "stroke-line-strong")}
                strokeDasharray={lit[i] ? "0" : "4 6"}
              />
            ))}
          </g>
          <g ref={packets} />
          {!reduce && (
            <motion.circle
              cx={ADMIN.x}
              cy={ADMIN.y}
              r={V ? 40 : 48}
              fill="none"
              className="stroke-accent"
              strokeWidth={1.5}
              animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <Node n={ADMIN} icon={ICON.term(ADMIN.h)} label={d.impact.admin} sub="script_securite.ps1" core />
          <Node n={NET} icon={ICON.sw(NET.h)} label={d.impact.network} sub="Grand Est" />
          {PCS.map((p, i) => (
            <Node
              key={p.id}
              n={p}
              icon={ICON.pc(p.h)}
              label={`${d.impact.pc} ${String(p.id).padStart(2, "0")}`}
              sub={ok[i] ? d.impact.ok : d.impact.pending}
              state={ok[i] ? "ok" : "pending"}
            />
          ))}
        </svg>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
        <span className="flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm border border-line-strong" />
          {d.impact.pending}
        </span>
        <span className="flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-accent" />
          {d.impact.ok}
        </span>
        <span className="text-text" aria-live="polite">
          <strong className="text-accent">{count}</strong> / {PC_COUNT} {d.impact.unit}
        </span>
        <span className="ml-auto opacity-70">{d.impact.note}</span>
      </div>
    </Reveal>
  );
}

/* ───────────── Avant / après : jauge des contrôles appliqués ───────────── */

function Compare({ reduce }: { reduce: boolean }) {
  const { d, t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [state, setState] = useState<"before" | "after">("before");
  const [on, setOn] = useState(0);
  const token = useRef(0);
  const total = compareItems.length;

  const go = useCallback(
    async (next: "before" | "after") => {
      const my = ++token.current;
      setState(next);
      if (next === "after") {
        for (let i = 1; i <= total; i++) {
          if (my !== token.current) return;
          setOn(i);
          await wait(reduce ? 0 : 130);
        }
      } else {
        for (let i = total - 1; i >= 0; i--) {
          if (my !== token.current) return;
          setOn(i);
          await wait(reduce ? 0 : 45);
        }
      }
    },
    [reduce, total],
  );

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => go("after"), reduce ? 0 : 900);
    return () => clearTimeout(id);
  }, [inView, go, reduce]);

  const C = 2 * Math.PI * 52;
  const full = on === total;

  return (
    <Reveal className="card spotlight mt-5 grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div ref={ref}>
        <p className="kicker">{d.impact.cmpKicker}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-strong">{d.impact.cmpTitle}</h3>

        <div role="group" aria-label={d.impact.switchAria} className="relative mt-6 inline-grid grid-cols-2 rounded-xl border border-line-strong p-1">
          {(["before", "after"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={state === s}
              onClick={() => go(s)}
              className={cn(
                "relative z-10 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
                state === s ? (s === "after" ? "text-accent-ink" : "text-[#1a1203]") : "text-muted hover:text-text",
              )}
            >
              {state === s && (
                <motion.span
                  layoutId="compare-thumb"
                  className={cn("absolute inset-0 -z-10 rounded-lg", s === "after" ? "bg-accent" : "bg-warn")}
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              {s === "before" ? d.impact.before : d.impact.after}
            </button>
          ))}
        </div>

        <div className="relative mt-8 h-[190px] w-[190px]">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" className="stroke-line" />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={C}
              animate={{ strokeDashoffset: C * (1 - on / total), opacity: on === 0 ? 0 : 1 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
              className={cn("transition-[stroke] duration-300", full ? "stroke-accent" : "stroke-warn")}
            />
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center">
            <p>
              <strong className="font-mono text-5xl font-bold leading-none tabular-nums text-strong">{on}</strong>
              <span className="font-mono text-muted"> / {total}</span>
            </p>
            <small className="mt-1 text-xs text-muted">{d.impact.applied}</small>
          </div>
        </div>
        <p className="mt-6 font-mono text-xs text-muted">{d.impact.cmpNote}</p>
      </div>

      <ul className="grid content-start gap-2">
        {compareItems.map((item, i) => {
          const active = i < on;
          return (
            <motion.li
              key={i}
              animate={{ x: active ? 6 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition-colors duration-300",
                active ? "border-accent/30 bg-accent-soft text-strong" : "border-line text-muted",
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 flex-none place-items-center rounded-md font-mono text-xs transition-colors",
                  active ? "bg-accent-soft text-accent" : "bg-line text-muted",
                )}
              >
                {active ? "✓" : "✕"}
              </span>
              {t(item)}
            </motion.li>
          );
        })}
      </ul>
    </Reveal>
  );
}
