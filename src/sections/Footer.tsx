import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { useLang } from "../lib/prefs";
import { scrollToTarget } from "../hooks/useLenis";
import { Magnetic } from "../components/Magnetic";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";

export function Footer() {
  const { d } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(scrollY > 900);
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-8 font-mono text-xs text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </span>
          <span className="text-center">{d.footer.made}</span>
          <span className="flex gap-2">
            {[
              { href: profile.github, label: "GitHub", Icon: GitHubIcon },
              { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg transition-[color,transform] hover:-translate-y-0.5 hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.div
            className="fixed bottom-5 right-5 z-40"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
          >
            <Magnetic strength={0.4}>
              <a
                href="#top"
                aria-label={d.aria.top}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#top", 0);
                }}
                className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-surface-solid text-lg shadow-lg transition-colors hover:border-accent hover:text-accent"
              >
                ↑
              </a>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
