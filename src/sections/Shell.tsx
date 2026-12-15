import { motion, useAnimationControls } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { aliases, buildCommands, hints, type Line } from "../data/shell";
import { profile } from "../data/profile";
import { useLang, useTheme } from "../lib/prefs";
import { scrollToTarget } from "../hooks/useLenis";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { wait } from "../lib/utils";
import { FLAG_SHA256, ctfSolved, hexToText, markSolved, sha256 } from "../lib/ctf";

type Out = { id: number; cls: string; content: React.ReactNode };

/** Terminal interactif : historique (↑ ↓), complétion (Tab), et quelques surprises. */
export function Shell({ reduce }: { reduce: boolean }) {
  const { d, lang, setLang } = useLang();
  const { toggleTheme } = useTheme();
  const tr = useCallback((fr: string, en: string) => (lang === "en" ? en : fr), [lang]);
  const commands = useMemo(() => buildCommands(tr), [tr]);

  const [out, setOut] = useState<Out[]>([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const history = useRef<string[]>([]);
  const hIndex = useRef(0);
  const nextId = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matrixRef = useRef<HTMLCanvasElement>(null);
  const shake = useAnimationControls();

  const print = useCallback((cls: string, content: React.ReactNode) => {
    setOut((o) => [...o, { id: nextId.current++, cls, content }]);
  }, []);
  const printLines = async (lines: Line[]) => {
    for (const [cls, content] of lines) {
      print(cls, content);
      if (!reduce) await wait(28);
    }
  };

  // Message d'accueil, réécrit si on change de langue avant d'avoir tapé quoi que ce soit
  useEffect(() => {
    if (history.current.length) return;
    setOut([
      { id: nextId.current++, cls: "t-head", content: tr("KP-shell 2.0 · portfolio de Kévin Perstner", "KP-shell 2.0 · Kévin Perstner's portfolio") },
      {
        id: nextId.current++,
        cls: "t-info",
        content: tr("Tape « help » pour commencer. (↑ historique · Tab complétion)", 'Type "help" to get started. (↑ history · Tab completion)'),
      },
      { id: nextId.current++, cls: "gap", content: "" },
    ]);
  }, [tr]);

  useEffect(() => {
    const b = bodyRef.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [out]);

  const scan = async () => {
    print("t-info", tr("Analyse du poste en cours...", "Scanning workstation..."));
    const id = nextId.current++;
    for (let p = 0; p <= 100; p += 4) {
      const n = Math.round(p / 5);
      const bar = `[${"#".repeat(n)}${"-".repeat(20 - n)}] ${p}%`;
      setOut((o) => [...o.filter((x) => x.id !== id), { id, cls: "t-ok", content: bar }]);
      if (!reduce) await wait(35);
    }
    const ok = tr("conforme", "compliant");
    await printLines([
      ["t-ok", `[+] ${tr("Politique de mots de passe .......", "Password policy ..................")} ${ok}`],
      ["t-ok", `[+] ${tr("Verrouillage des comptes .........", "Account lockout ..................")} ${ok}`],
      ["t-ok", `[+] ${tr("Pare-feu (3 profils) .............", "Firewall (3 profiles) ............")} ${ok}`],
      ["t-ok", `[+] ${tr("Defender + règles ASR ............", "Defender + ASR rules .............")} ${ok}`],
      ["t-ok", `[+] ${tr("Audit et journaux ................", "Auditing and logs ................")} ${ok}`],
      ["t-ok", `[+] BitLocker ........................ ${ok}`],
      ["t-ok", tr("Résultat : poste durci selon le CIS Benchmark.", "Result: workstation hardened against the CIS Benchmark.")],
    ]);
  };

  const matrix = (ms = 4500) => {
    const c = matrixRef.current;
    const body = bodyRef.current;
    if (!c || !body || reduce) return;
    const ctx = c.getContext("2d")!;
    c.width = body.clientWidth;
    c.height = body.clientHeight;
    const size = 14;
    const drops = Array.from({ length: Math.floor(c.width / size) }, () => Math.random() * -30);
    const chars = "アカサタナハマヤラワ0123456789KPCIS<>/{}";
    c.style.opacity = "1";
    const t0 = performance.now();
    const step = () => {
      ctx.fillStyle = "rgba(10, 14, 20, 0.14)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#ff4d6d";
      ctx.font = `${size}px "JetBrains Mono Variable", monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        if (y * size > c.height && Math.random() > 0.96) drops[i] = 0;
        drops[i] += 1;
      });
      if (performance.now() - t0 < ms) setTimeout(step, 45);
      else {
        c.style.opacity = "0";
        setTimeout(() => ctx.clearRect(0, 0, c.width, c.height), 450);
      }
    };
    step();
  };

  const run = async (raw: string) => {
    const line = raw.trim();
    print("cmd", line);
    if (!line) return;
    history.current.push(line);
    hIndex.current = history.current.length;
    const [name, ...args] = line.split(/\s+/);
    const cmd = name.toLowerCase();
    const full = [cmd, ...args.map((a) => a.toLowerCase())].join(" ");

    if (cmd === "clear") return setOut([]);
    if (cmd === "matrix") {
      matrix();
      return printLines([["t-ok", tr("Réveille-toi, visiteur...", "Wake up, visitor...")]]);
    }
    if (cmd === "scan") return scan();
    if (cmd === "echo") return printLines([["", args.join(" ")]]);
    if (cmd === "lang") {
      const wanted = (args[0] || "").toLowerCase();
      const next = wanted === "fr" || wanted === "en" ? wanted : lang === "fr" ? "en" : "fr";
      setLang(next);
      return printLines([["t-ok", next === "en" ? "Language: English" : "Langue : français"]]);
    }
    if (cmd === "theme") {
      toggleTheme();
      return printLines([["t-ok", tr("Thème changé.", "Theme switched.")]]);
    }
    if (cmd === "github" || cmd === "linkedin") {
      window.open(cmd === "github" ? profile.github : profile.linkedin, "_blank", "noopener");
      return printLines([["t-ok", `${tr("Ouverture de", "Opening")} ${cmd}...`]]);
    }
    if (cmd === "sudo") {
      if (!reduce) shake.start({ x: [0, -8, 8, -8, 8, -4, 4, 0], transition: { duration: 0.45 } });
      if (/rm\s+-rf/.test(line))
        return printLines([
          ["t-err", tr("ACCÈS REFUSÉ", "ACCESS DENIED")],
          [
            "t-warn",
            tr("Bien tenté. Ce poste est durci CIS : action bloquée et journalisée.", "Nice try. This machine is CIS-hardened: action blocked and logged."),
          ],
        ]);
      return printLines([
        [
          "t-err",
          tr("visiteur n'est pas dans le fichier sudoers. Cet incident sera signalé.", "visitor is not in the sudoers file. This incident will be reported."),
        ],
      ]);
    }
    if (cmd === "message" || aliases[cmd] === "message") {
      setTimeout(() => {
        scrollToTarget("#contact");
        setTimeout(() => document.querySelector<HTMLInputElement>("#cf-name")?.focus({ preventScroll: true }), 900);
      }, 300);
      return printLines([["t-ok", tr("Ouverture du formulaire de contact...", "Opening the contact form...")]]);
    }
    if (cmd === "ping") {
      const host = args[0] || tr("recruteur", "recruiter");
      print("t-info", `PING ${host}: 56 data bytes`);
      for (let i = 0; i < 3; i++) {
        if (!reduce) await wait(450);
        print("", `64 bytes from ${host}: icmp_seq=${i} ttl=64 time=${(Math.random() * 20 + 8).toFixed(1)} ms`);
      }
      return printLines([
        [
          "t-ok",
          tr(
            `--- ${host} : joignable. Il ne reste qu'à m'écrire (commande « message »).`,
            `--- ${host}: reachable. All that is left is to write to me ("message").`,
          ),
        ],
      ]);
    }
    if (cmd === "ctf") {
      if (ctfSolved()) return printLines([["t-ok", tr("✓ CTF déjà résolu sur ce navigateur. Respect.", "✓ CTF already solved in this browser. Respect.")]]);
      return printLines([
        ["t-head", tr("Défi : un flag KP{...} est caché sur ce site", "Challenge: a KP{...} flag is hidden on this site")],
        ["", tr("  4 étapes. Aucun outil spécial, juste ton navigateur.", "  4 steps. No special tools, just your browser.")],
        ["t-info", tr("  Indice 1 : les développeurs ouvrent toujours la console (F12).", "  Hint 1: developers always open the console (F12).")],
        ["t-info", tr("  Une fois le flag trouvé : submit KP{...}", "  Once you have the flag: submit KP{...}")],
      ]);
    }
    if (cmd === "decrypt") {
      const text = hexToText(args.join(""));
      if (!text)
        return printLines([
          ["t-err", tr("decrypt : donne-moi une chaîne hexadécimale (ex. decrypt 48656c6c6f)", "decrypt: give me a hex string (e.g. decrypt 48656c6c6f)")],
        ]);
      print("t-info", tr("Déchiffrement...", "Decrypting..."));
      if (!reduce) await wait(500);
      return printLines([
        ["t-ok", `> ${text}`],
        ...(/^KP\{.*\}$/.test(text)
          ? ([["t-info", tr("Ça ressemble à un flag. Essaie : submit " + text, "Looks like a flag. Try: submit " + text)]] as Line[])
          : []),
      ]);
    }
    if (cmd === "submit") {
      const guess = line.slice(name.length).trim();
      if (!guess) return printLines([["t-err", tr("submit : il manque le flag (submit KP{...})", "submit: the flag is missing (submit KP{...})")]]);
      if ((await sha256(guess)) !== FLAG_SHA256) return printLines([["t-err", tr("✗ Flag incorrect. Continue de chercher.", "✗ Wrong flag. Keep looking.")]]);
      markSolved();
      matrix(3500);
      window.dispatchEvent(new CustomEvent("kp:ctf-solved", { detail: guess }));
      return printLines([
        ["t-done", tr(" FLAG VALIDÉ ", " FLAG ACCEPTED ")],
        [
          "t-ok",
          tr(
            "Bravo ! Console, robots.txt, code source, hexadécimal : tu as l'œil d'un pentesteur.",
            "Well done! Console, robots.txt, source code, hex: you have a pentester's eye.",
          ),
        ],
        [
          "t-info",
          tr(
            "Le formulaire de contact est pré-rempli avec ton flag. Écris-moi, on en parle ↓",
            "The contact form is pre-filled with your flag. Write to me, let's talk ↓",
          ),
        ],
      ]);
    }
    if (cmd === "exit") {
      setTimeout(() => scrollToTarget("#contact"), 600);
      return printLines([["t-warn", tr("Pas si vite... il reste la section contact ↓", "Not so fast... there is still the contact section ↓")]]);
    }
    if (cmd === "cat" && !commands[full]) return printLines([["t-err", `cat: ${args[0] ?? ""}: ${tr("fichier introuvable", "no such file")}`]]);

    const key = commands[full] ? full : aliases[cmd] || cmd;
    if (commands[key]) return printLines(commands[key]());
    return printLines([
      ["t-err", `${tr("commande introuvable", "command not found")} : ${name}`],
      ["t-info", tr("Tape « help » pour la liste des commandes.", 'Type "help" to list the commands.')],
    ]);
  };

  const submit = async (v: string) => {
    if (busy) return;
    setBusy(true);
    setValue("");
    await run(v);
    print("gap", "");
    setBusy(false);
  };

  const known = [
    ...Object.keys(commands).filter((k) => !k.includes(" ")),
    ...Object.keys(aliases),
    "message",
    "scan",
    "ping",
    "ctf",
    "decrypt",
    "submit",
    "matrix",
    "clear",
    "cat",
    "echo",
    "sudo",
    "github",
    "linkedin",
    "lang",
    "theme",
    "exit",
  ];
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      hIndex.current = Math.max(0, hIndex.current - 1);
      setValue(h[hIndex.current]);
    } else if (e.key === "ArrowDown" && h.length) {
      e.preventDefault();
      hIndex.current = Math.min(h.length, hIndex.current + 1);
      setValue(h[hIndex.current] || "");
    } else if (e.key === "Tab" && value) {
      e.preventDefault();
      const match = [...new Set(known)].filter((k) => k.startsWith(value.toLowerCase()));
      if (match.length === 1) setValue(match[0]);
      else if (match.length > 1) print("t-info", match.join("  "));
    }
  };

  return (
    <section id="shell" aria-labelledby="shell-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="shell-title" index={d.sections.shell.idx} title={d.sections.shell.title} />

      <Reveal>
        <motion.div animate={shake} className="terminal">
          <div className="terminal-bar">
            <span className="tb-dot bg-[#ff5f57]" />
            <span className="tb-dot bg-[#febc2e]" />
            <span className="tb-dot bg-[#28c840]" />
            <span className="terminal-title">visiteur@kevin-perstner : ~</span>
          </div>
          <div
            ref={bodyRef}
            data-lenis-prevent
            onClick={() => !getSelection()?.toString() && inputRef.current?.focus({ preventScroll: true })}
            className="relative h-[420px] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-[1.7]"
          >
            <canvas
              ref={matrixRef}
              aria-hidden
              className="pointer-events-none sticky top-0 -mb-[420px] block h-[420px] w-full opacity-0 transition-opacity duration-500"
            />
            <div aria-live="polite" className="relative whitespace-pre-wrap break-words">
              {out.map((l) =>
                l.cls === "cmd" ? (
                  <div key={l.id}>
                    <span className="t-prompt">visiteur@portfolio:~$</span> <span className="t-cmd">{l.content}</span>
                  </div>
                ) : (
                  <div key={l.id} className={l.cls === "gap" ? "h-3" : l.cls}>
                    {l.content}
                  </div>
                ),
              )}
            </div>
            <form
              className="relative flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                submit(value);
              }}
            >
              <label htmlFor="shell-input" className="t-prompt flex-none">
                visiteur@portfolio:~$
              </label>
              <input
                id="shell-input"
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                aria-label={d.shell.inputAria}
                className="min-w-0 flex-1 bg-transparent text-white caret-[#ff4d6d] outline-none focus-visible:outline-none"
              />
            </form>
          </div>
        </motion.div>
      </Reveal>

      <Reveal delay={0.1} className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-sm text-muted">{d.shell.try}</span>
        {hints.map((h) => (
          <motion.button
            key={h}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              const cmd = h === "projets" && lang === "en" ? "projects" : h;
              submit(cmd);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="rounded-lg border border-line-strong bg-surface px-3 py-1.5 font-mono text-[13px] text-text transition-colors hover:border-accent hover:text-accent"
          >
            {h === "projets" && lang === "en" ? "projects" : h}
          </motion.button>
        ))}
      </Reveal>
    </section>
  );
}
