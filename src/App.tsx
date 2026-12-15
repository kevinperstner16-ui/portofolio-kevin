import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./lib/prefs";
import { useIsTouch, useReducedMotion } from "./hooks/useMediaQuery";
import { useLenis } from "./hooks/useLenis";
import { BootScreen } from "./components/BootScreen";
import { Cursor } from "./components/Cursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { NetworkBackground } from "./components/NetworkBackground";
import { Marquee } from "./components/Marquee";
import { Toast } from "./components/Toast";
import { HackerMode } from "./components/HackerMode";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Impact } from "./sections/Impact";
import { Skills } from "./sections/Skills";
import { Timeline } from "./sections/Timeline";
import { Shell } from "./sections/Shell";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  const { d } = useLang();
  const reduce = useReducedMotion();
  const touch = useIsTouch();
  // L'écran de boot ne s'affiche qu'une fois par session, et jamais en mouvement réduit
  const [booting, setBooting] = useState(() => !reduce && !sessionStorage.getItem("kp-booted"));
  const ready = !booting;

  useLenis(!reduce);

  useEffect(() => {
    if (!booting) return;
    sessionStorage.setItem("kp-booted", "1");
  }, [booting]);

  // Recalcule les positions des animations au scroll une fois tout affiché
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(id);
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      {booting && <BootScreen onDone={() => setBooting(false)} />}
      <a
        href="#main"
        className="fixed left-4 top-4 z-[150] -translate-y-24 rounded-lg bg-accent px-4 py-2 font-semibold text-accent-ink transition-transform focus:translate-y-0"
      >
        {d.aria.skip}
      </a>
      <NetworkBackground reduce={reduce} />
      <ScrollProgress />
      {!touch && !reduce && <Cursor />}
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={ready} reduce={reduce} />
        <Marquee />
        <About reduce={reduce} />
        <Projects reduce={reduce} />
        <Impact reduce={reduce} />
        <Skills />
        <Timeline reduce={reduce} />
        <Shell reduce={reduce} />
        <Contact reduce={reduce} />
      </main>
      <Footer />
      <Toast />
      <HackerMode reduce={reduce} />
    </MotionConfig>
  );
}
