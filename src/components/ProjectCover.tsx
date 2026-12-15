import { motion } from "framer-motion";
import type { Project } from "../data/projects";
import { cn } from "../lib/utils";

/**
 * Vignette d'un projet : son image si elle existe, sinon une vignette générée
 * (dégradé + grille + sigle). Le contenu zoome au survol de la carte (.group).
 */
export function ProjectCover({ project, className, big = false }: { project: Project; className?: string; big?: boolean }) {
  const h = project.hue;
  return (
    <motion.div layoutId={`cover-${project.id}`} className={cn("relative overflow-hidden rounded-xl", className)}>
      <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
        {project.image ? (
          <img src={`${import.meta.env.BASE_URL}${project.image}`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `radial-gradient(120% 90% at 85% 10%, hsl(${h} 90% 60% / 0.45), transparent 55%), radial-gradient(90% 80% at 10% 100%, hsl(${(h + 40) % 360} 85% 55% / 0.28), transparent 60%), #0b0f16`,
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:22px_22px]"
            />
            {/* Fausses lignes de code */}
            <div aria-hidden className="absolute bottom-4 left-4 space-y-1.5">
              {[62, 44, 78, 30].map((w, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full"
                  style={{ width: w * (big ? 1.6 : 1), background: `hsl(${h} 80% ${70 - i * 8}% / ${0.55 - i * 0.08})` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      {!project.image && (
        <span
          aria-hidden
          className={cn("absolute right-4 top-3 font-mono font-bold text-white/90 drop-shadow", big ? "text-5xl" : "text-3xl")}
          style={{ textShadow: `0 0 24px hsl(${h} 90% 60% / 0.8)` }}
        >
          {project.icon}
        </span>
      )}
    </motion.div>
  );
}
