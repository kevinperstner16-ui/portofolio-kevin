// ==========================================================
// Kévin Perstner · Portfolio
// ==========================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ==========================================================
// LANGUE (FR / EN)
// Le français est écrit dans le HTML. L'anglais est ici, rangé
// par clé data-i18n. On garde le français en mémoire au chargement
// pour pouvoir revenir en arrière.
// ==========================================================

const EN = {
  "boot.skip": "click or press a key to skip",
  "nav.projects": "Projects",
  "nav.exp": "Experience",
  "nav.skills": "Skills",
  "hero.status": '<span class="dot"></span>Available · Internship April → July 2027',
  "hero.text": `Second-year Computer Science Bachelor student at <strong>Epitech Nancy</strong>,
    specialising in <strong>cybersecurity</strong>. My Windows 11 hardening script based on the
    <strong>CIS Benchmark</strong> is deployed at
    <strong>Dalkia (EDF Group), Grand Est Regional Division</strong>.`,
  "hero.cta1": 'See my projects <span aria-hidden="true">→</span>',
  "hero.cta2": "Get in touch",
  "stat.1": "PowerShell hardening<br>functions",
  "stat.2": "CIS domains<br>covered",
  "stat.3": "documented<br>script lines",
  "stat.4": "deployed at Dalkia<br>Grand Est division",
  "marquee": ["CIS Benchmark", "PowerShell", "Windows 11", "Hardening", "Firewall", "BitLocker", "ASR rules", "Auditing", "Linux", "Bash", "Python", "Networking", "LAPS", "Defender"],
  "idx.1": "01 / Projects",
  "h2.projects": "What I have built",
  "feat.b1": '<span class="dot"></span>Deployed in production',
  "feat.b2": "Dalkia · EDF Group",
  "feat.b3": "Grand Est Regional Division",
  "feat.kicker": "Flagship project · Cybersecurity",
  "feat.h3": 'Windows 11 hardening<br><span class="accent">CIS Benchmark</span>',
  "feat.p": `PowerShell script that automatically applies the
    <strong>CIS Benchmark for Windows 11</strong> recommendations to secure a workstation.
    Built during my internship in the cybersecurity department of Dalkia (EDF Group),
    it was <strong>deployed on the workstations of the Grand Est Regional Division</strong>.`,
  "feat.list": `<li>Checks administrator rights before doing anything, applies each rule and logs an <code>OK</code> trace for every one</li>
    <li>Shipped with an <strong>installation procedure</strong>, a <strong>rollback procedure</strong> and a <strong>test report</strong></li>
    <li>Designed for a team to run: commented, modular (96 functions), reversible</li>`,
  "feat.note": "// private repository, code available on request",
  "dom.1": "Password policy",
  "dom.2": "Account lockout",
  "dom.3": "Built-in accounts (Admin / Guest)",
  "dom.4": "LAPS",
  "dom.5": "Authentication &amp; network access",
  "dom.6": "Firewall: domain profile",
  "dom.7": "Firewall: private profile",
  "dom.8": "Firewall: public profile",
  "dom.9": "Auditing &amp; logs",
  "dom.10": "Microsoft Defender",
  "dom.11": "ASR rules",
  "dom.12": "Windows Update",
  "dom.13": "Services to disable",
  "dom.14": "BitLocker",
  "dom.15": "Microsoft Edge",
  "dom.16": "UAC &amp; SMB",
  "p1.k": "Systems · Automation",
  "p1.h": "Windows PC optimisation",
  "p1.p": `USB toolkit to optimise a fresh Windows 10/11 PC: hardware detection and driver
    installation (NVIDIA / AMD / Intel), debloat, performance tweaks. Restore point and backup
    of every modified value, with a full undo script.`,
  "p2.p": `Real-estate agency website: property catalogue, real-time availability,
    detail pages with an enquiry form, admin area and authentication.`,
  "p2.link": "See the website ↗",
  "p3.k": "Scripting · Multiplayer game",
  "p3.h": "FiveM scripts",
  "p3.p": `Creating and adapting Lua / JavaScript scripts for FiveM multiplayer servers:
    business logic, custom features and player experience.`,
  "p4.k": "Epitech · Project-based learning",
  "p4.h": "Epitech projects",
  "p4.p": `Algorithms, web development and APIs, SQL / MySQL databases,
    object-oriented programming, Linux and Bash environments.`,
  "h2.impact": "From script to fleet",
  "net.k": "Deployment · Dalkia Grand Est",
  "net.h": "One script, every workstation hardened",
  "net.replay": "↻ Replay",
  "net.pending": '<i class="lg lg-pending"></i>not hardened',
  "net.ok": '<i class="lg lg-ok"></i>CIS compliant',
  "net.unit": "workstations",
  "net.note": "illustrative diagram",
  "cmp.k": "Before / after",
  "cmp.h": "What the script changes on a workstation",
  "cmp.before": "Standard workstation",
  "cmp.after": "After CIS script",
  "cmp.small": "controls applied",
  "cmp.note": "// illustrative comparison, based on the script's rules",
  "cmpl.1": "24-password history",
  "cmpl.2": "Password complexity required",
  "cmpl.3": "Lockout after failed sign-ins",
  "cmpl.4": "Built-in Administrator renamed and disabled",
  "cmpl.5": "Guest account disabled",
  "cmpl.6": "Personal Microsoft accounts blocked",
  "cmpl.7": "Last signed-in user hidden",
  "cmpl.8": "Firewall on for all 3 profiles",
  "cmpl.9": "Microsoft Defender ASR rules on",
  "cmpl.10": "Security auditing and logs on",
  "cmpl.11": "BitLocker policies applied",
  "cmpl.12": "Unneeded services disabled",
  "idx.3": "03 / Experience",
  "h2.exp": "In the field",
  "exp.d1": "June 2026",
  "exp.h1": "Dalkia · EDF Group",
  "exp.b1": '<span class="dot"></span>Cybersecurity',
  "exp.m1": "Intern, cybersecurity department · Nancy, Grand Est Regional Division",
  "exp.l1": `<li>Contributed to <strong>security audits and controls</strong></li>
    <li>Hardening and compliance of <strong>Windows 11 workstations against the CIS Benchmark</strong>: script deployed across the Grand Est division</li>
    <li>Technical documentation and <strong>network diagrams</strong></li>
    <li>Awareness of securing infrastructure, access and data</li>`,
  "exp.m2": "Order manager (student job) · Bertrange / Dudelange, Luxembourg",
  "exp.p2": "Order picking and shipping, inventories, stock tracking and logistics.",
  "exp.m3": "Administrative assistant, HR department (student job) · Luxembourg",
  "exp.p3": "HR document management, filing, administrative follow-up and liaising with contacts.",
  "exp.d4": "Feb. 2022",
  "exp.m4": "Observation internship · Sarreguemines",
  "exp.p4": "First professional experience, in the electrical sector.",
  "idx.4": "04 / Skills",
  "h2.skills": "My toolbox",
  "sk.h1": '<span class="mono accent">#</span> Cybersecurity &amp; systems',
  "sk.h2": '<span class="mono accent">#</span> Development',
  "sk.h3": '<span class="mono accent">#</span> Documentation &amp; method',
  "sk.h4": '<span class="mono accent">#</span> Languages',
  "sk.c1": `<li>CIS hardening</li><li>Windows 11</li><li>Linux</li><li>Bash</li><li>PowerShell</li>
    <li>Systems &amp; network administration</li><li>Security auditing</li>`,
  "sk.c3": `<li>Technical documentation</li><li>Network diagrams</li><li>Procedures &amp; rollback</li>
    <li>Problem solving</li><li>Microsoft 365</li>`,
  "sk.l1": '<span>French</span><span class="mono">native</span>',
  "sk.l2": '<span>English</span><span class="mono">B1</span>',
  "sk.l3": '<span>German</span><span class="mono">A2</span>',
  "sk.q": `<span>Autonomy</span><span>Adaptability</span><span>Team spirit</span>
    <span>Curiosity</span><span>Analysis</span><span>Communication</span>`,
  "idx.5": "05 / Education",
  "h2.edu": "Education &amp; certifications",
  "edu.m1": "Computer Science Bachelor · 2<sup>nd</sup> year",
  "edu.p1": "Programming &amp; algorithms, databases &amp; APIs, systems &amp; network administration, web development, cybersecurity, data &amp; AI.",
  "edu.m2": "French baccalaureate STI2D, digital systems (SIN) · with honours",
  "edu.p2": "Information systems and digital technology, Saint-Avold.",
  "edu.h3": "Beyond IT",
  "edu.certs": `<li>BIA, Aeronautics Initiation Certificate</li>
    <li>BIMER, Sea Initiation Certificate</li>
    <li>Drone pilot licence</li>
    <li>Young Firefighter (2019 – 2023)</li>`,
  "h2.shell": "Your turn to type",
  "sh.try": "try:",
  "sh.projets": "projects",
  "h2.contact": 'Looking for a<br><span class="accent">cybersecurity intern?</span>',
  "ct.p": `I am looking for a <strong>4-month internship (April → July 2027)</strong>,
    followed by a <strong>work-study programme in my 3<sup>rd</sup> year (2027/2028)</strong>, ideally within
    an IT / cybersecurity team in Luxembourg or the Grand Est region.`,
  "ct.copy": "Copy email",
  "ct.permis": "<span>licence</span> B + own car",
  "ft.made": "Handmade · HTML / CSS / JS",
  "aria.skip": "Skip to content",
  "ct.write": 'Send a message <span aria-hidden="true">→</span>',
  "cf.title": "Write to me directly",
  "cf.sub": "Your message lands straight in my inbox. I reply quickly.",
  "cf.name": "Name",
  "cf.email": "Email",
  "cf.company": "Company (optional)",
  "cf.topic": "Subject",
  "cf.t1": "Internship",
  "cf.t2": "Work-study",
  "cf.t3": "Other",
  "cf.msg": "Message",
  "cf.send": 'Send <span aria-hidden="true">↵</span>',
  "cf.or": "or open in:",
};

const EN_ARIA = {
  "aria.top": "Back to top",
  "aria.menu": "Open menu",
  "aria.close": "Close",
};

// Textes utilisés par le JavaScript (rôles, terminal, toast...)
const TXT = {
  fr: {
    roles: [
      "Étudiant Epitech · Cybersécurité",
      "Durcissement Windows 11 · CIS Benchmark",
      "Scripts PowerShell · Bash · Python",
      "Stage chez Dalkia · Groupe EDF",
      "Futur alternant IT / sécurité",
    ],
    copied: "✓ Email copié",
    langSwitch: "Switch to English",
  },
  en: {
    roles: [
      "Epitech student · Cybersecurity",
      "Windows 11 hardening · CIS Benchmark",
      "PowerShell · Bash · Python scripting",
      "Internship at Dalkia · EDF Group",
      "Future IT / security work-study student",
    ],
    copied: "✓ Email copied",
    langSwitch: "Passer en français",
  },
};

const FR_CACHE = {};
const FR_ARIA = {};
let lang = "fr";
let langVersion = 0;
const t = (fr, en) => (lang === "en" ? en : fr);

function detectLang() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "fr" || param === "en") return param;
  const saved = localStorage.getItem("kp-lang");
  if (saved === "fr" || saved === "en") return saved;
  return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
}

function applyLang(next) {
  lang = next;
  langVersion++;
  document.documentElement.lang = lang;
  localStorage.setItem("kp-lang", lang);

  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in FR_CACHE)) FR_CACHE[key] = el.innerHTML;
    let value = lang === "en" ? EN[key] : FR_CACHE[key];
    if (value === undefined) return;
    if (Array.isArray(value)) value = [...value, ...value].map((w) => `<span>${w}</span>`).join("");
    el.innerHTML = value;
  });

  $$("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!(key in FR_ARIA)) FR_ARIA[key] = el.getAttribute("aria-label");
    el.setAttribute("aria-label", lang === "en" ? EN_ARIA[key] : FR_ARIA[key]);
  });

  const toggle = $("#lang-toggle");
  if (toggle) {
    toggle.dataset.lang = lang;
    toggle.setAttribute("aria-label", TXT[lang].langSwitch);
  }
  const role = $("#typed-role");
  if (role) role.textContent = TXT[lang].roles[0];

  document.dispatchEvent(new CustomEvent("langchange"));
}

applyLang(detectLang());
$("#lang-toggle")?.addEventListener("click", () => applyLang(lang === "fr" ? "en" : "fr"));

// ---------- Année du footer ----------
const yearTarget = $("#current-year");
if (yearTarget) yearTarget.textContent = new Date().getFullYear();

// ---------- Header + menu mobile + retour en haut ----------
const header = $(".site-header");
const navToggle = $(".nav-toggle");
const navLinks = $$(".site-nav a");
const toTop = $("#to-top");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
  toTop?.classList.toggle("show", window.scrollY > 900);
}, { passive: true });

navToggle?.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.forEach((link) => link.addEventListener("click", () => {
  header.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
}));

// Lien actif selon la section visible
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
$$("section[id]").forEach((s) => sectionObserver.observe(s));

// ---------- Apparition au scroll ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- Compteurs ----------
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    counterObserver.unobserve(el);
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
$$("[data-count]").forEach((el) => counterObserver.observe(el));

// ---------- Liste des domaines CIS qui passe en [ OK ] ----------
const domainItems = $$(".domain-list li");
const domainObserver = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  domainObserver.disconnect();
  domainItems.forEach((li, i) => setTimeout(() => li.classList.add("done"), reduceMotion ? 0 : 140 * i));
}, { threshold: 0.4 });
if (domainItems.length) domainObserver.observe($(".domain-list"));

// ---------- Rôle tapé au clavier ----------
const typedEl = $("#typed-role");

async function typeRoles() {
  if (!typedEl || reduceMotion) return;
  let i = 0;
  await wait(2200);
  while (true) {
    const current = typedEl.textContent;
    for (let n = current.length; n >= 0; n--) { typedEl.textContent = current.slice(0, n); await wait(22); }
    i++;
    const roles = TXT[lang].roles;
    const next = roles[i % roles.length];
    for (let n = 0; n <= next.length; n++) { typedEl.textContent = next.slice(0, n); await wait(45); }
    await wait(2200);
  }
}
typeRoles();

// ---------- Terminal : exécution du script CIS ----------
const termBody = $("#terminal-body");
const termScript = () => [
  { t: "cmd", text: "Set-ExecutionPolicy Bypass -Scope Process -Force" },
  { t: "cmd", text: ".\\script_securite.ps1" },
  { t: "info", text: t("Vérification des privilèges administrateur...", "Checking administrator privileges...") },
  { t: "ok", text: t("OK - Session administrateur détectée", "OK - Administrator session detected") },
  { t: "info", text: t("== MOTS DE PASSE ==", "== PASSWORDS ==") },
  { t: "ok", text: t("OK - Historique : 24 mots de passe mémorisés", "OK - History: 24 passwords remembered") },
  { t: "ok", text: t("OK - Complexité des mots de passe activée", "OK - Password complexity enabled") },
  { t: "info", text: t("== VERROUILLAGE DE COMPTE ==", "== ACCOUNT LOCKOUT ==") },
  { t: "ok", text: t("OK - Seuil de verrouillage configuré", "OK - Lockout threshold configured") },
  { t: "info", text: t("== COMPTES ==", "== ACCOUNTS ==") },
  { t: "ok", text: t("OK - Compte Administrateur intégré renommé", "OK - Built-in Administrator renamed") },
  { t: "ok", text: t("OK - Compte Invité désactivé", "OK - Guest account disabled") },
  { t: "info", text: t("== PARE-FEU WINDOWS DEFENDER ==", "== WINDOWS DEFENDER FIREWALL ==") },
  { t: "ok", text: t("OK - Profils Domaine / Privé / Public durcis", "OK - Domain / Private / Public profiles hardened") },
  { t: "info", text: t("== DEFENDER & RÈGLES ASR ==", "== DEFENDER & ASR RULES ==") },
  { t: "ok", text: t("OK - Règles de réduction de surface d'attaque actives", "OK - Attack surface reduction rules enabled") },
  { t: "info", text: "== AUDIT · BITLOCKER · EDGE ==" },
  { t: "ok", text: t("OK - Politiques d'audit appliquées", "OK - Audit policies applied") },
  { t: "ok", text: t("OK - Politiques BitLocker appliquées", "OK - BitLocker policies applied") },
  { t: "warn", text: t("Redémarrage requis pour UAC, SMB, BitLocker, Defender", "Reboot required for UAC, SMB, BitLocker, Defender") },
  { t: "done", text: t(" DURCISSEMENT TERMINÉ ", " HARDENING COMPLETE ") },
];

function termLine(item) {
  const line = document.createElement("div");
  if (item.t === "cmd") {
    line.innerHTML = `<span class="t-prompt">PS C:\\&gt;</span> <span class="t-cmd"></span>`;
  } else {
    const span = document.createElement("span");
    span.className = `t-${item.t}`;
    span.textContent = item.t === "ok" ? `[+] ${item.text}` : item.t === "warn" ? `[!] ${item.text}` : item.text;
    line.appendChild(span);
  }
  return line;
}

async function runTerminal() {
  if (!termBody) return;
  if (reduceMotion) {
    const draw = () => {
      termBody.innerHTML = "";
      termScript().forEach((item) => {
        const line = termLine(item);
        if (item.t === "cmd") $(".t-cmd", line).textContent = item.text;
        termBody.appendChild(line);
      });
    };
    draw();
    document.addEventListener("langchange", draw);
    return;
  }
  while (true) {
    termBody.innerHTML = "";
    for (const item of termScript()) {
      const line = termLine(item);
      termBody.appendChild(line);
      if (item.t === "cmd") {
        const target = $(".t-cmd", line);
        for (const ch of item.text) { target.textContent += ch; await wait(28 + Math.random() * 40); }
        await wait(350);
      } else {
        await wait(item.t === "info" ? 260 : 170);
      }
      termBody.scrollTop = termBody.scrollHeight;
    }
    await wait(5000);
  }
}
runTerminal();

// ---------- Glitch du nom ----------
const glitch = $(".glitch");
if (glitch && !reduceMotion) {
  setInterval(() => {
    glitch.classList.add("glitching");
    setTimeout(() => glitch.classList.remove("glitching"), 380);
  }, 4200);
}

// ---------- Effets souris (desktop seulement) ----------
if (finePointer && !reduceMotion) {
  const glow = $(".cursor-glow");
  window.addEventListener("pointermove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });

  // Halo qui suit la souris sur les cartes
  $$(".spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Inclinaison 3D du terminal
  const tilt = $(".tilt");
  if (tilt) {
    tilt.addEventListener("pointermove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    tilt.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
  }

  // Boutons magnétiques
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });

  // Cartes qui s'inclinent en 3D
  $$(".project-card, .edu-card, .skill-card").forEach((card) => {
    card.addEventListener("pointerenter", () => card.classList.add("tilt-card"));
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// ---------- Copier l'email ----------
const toast = $("#toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
}
$("#copy-email")?.addEventListener("click", async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(TXT[lang].copied);
  } catch {
    showToast(email);
  }
});

// ---------- Fond animé : réseau de nœuds ----------
(function networkBackground() {
  const canvas = $("#bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, nodes, dpr;
  const mouse = { x: -9999, y: -9999 };

  function init() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor((w * h) / 18000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.6,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const maxDist = 140;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxDist) {
          ctx.strokeStyle = `rgba(53, 242, 164, ${0.12 * (1 - d / maxDist)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 180) {
        ctx.strokeStyle = `rgba(58, 184, 255, ${0.25 * (1 - dm / 180)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(160, 255, 214, 0.55)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", init);
  window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  init();
  draw();
})();

// ---------- Écran de boot (une fois par session) ----------
(function boot() {
  const el = $("#boot");
  if (!el) return;
  if (reduceMotion || sessionStorage.getItem("kp-booted")) { el.remove(); return; }
  sessionStorage.setItem("kp-booted", "1");
  document.body.classList.add("booting");
  const log = $("#boot-log");
  const fill = $("#boot-fill");
  const lines = [
    ["b-title", "KP-OS 2.7 · kevin-perstner.portfolio"],
    ["", t("Initialisation du système...", "System initialisation...")],
    ["b-ok", t("[ OK ] Profil chargé : Kévin Perstner", "[ OK ] Profile loaded: Kévin Perstner")],
    ["b-ok", t("[ OK ] Formation : Epitech Nancy, Bachelor 2e année", "[ OK ] Education: Epitech Nancy, Bachelor year 2")],
    ["b-ok", t("[ OK ] Module cybersécurité ............ actif", "[ OK ] Cybersecurity module ............ active")],
    ["b-ok", t("[ OK ] Durcissement CIS Windows 11 ...... déployé", "[ OK ] CIS Windows 11 hardening ........ deployed")],
    ["b-ok", t("[ OK ] Dalkia · Groupe EDF · DR Grand Est", "[ OK ] Dalkia · EDF Group · Grand Est division")],
    ["", t("Vérification des accès...", "Checking access...")],
    ["b-final", t("ACCÈS AUTORISÉ", "ACCESS GRANTED")],
  ];
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    el.classList.add("hide");
    document.body.classList.remove("booting");
    setTimeout(() => el.remove(), 700);
  };
  el.addEventListener("click", finish);
  window.addEventListener("keydown", finish, { once: true });
  (async () => {
    for (let i = 0; i < lines.length; i++) {
      if (done) return;
      const [cls, text] = lines[i];
      const row = document.createElement("div");
      const span = document.createElement("span");
      span.className = cls;
      row.appendChild(span);
      log.appendChild(row);
      for (const ch of text) {
        if (done) return;
        span.textContent += ch;
        await wait(9);
      }
      fill.style.width = `${((i + 1) / lines.length) * 100}%`;
      await wait(110);
    }
    await wait(550);
    finish();
  })();
})();

// ---------- Barre de progression du scroll ----------
const scrollFill = $("#scroll-fill");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollFill.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// ---------- Titres qui se décryptent ----------
const glyphs = "!<>-_\\/[]{}=+*^?#$%&01";
function scramble(el) {
  const version = langVersion;
  const final = el.textContent;
  const queue = [...final].map((c, i) => ({
    c,
    start: Math.floor(Math.random() * 10),
    end: Math.floor(Math.random() * 14) + 10 + i * 0.7,
  }));
  let frame = 0;
  el.classList.add("scrambling");
  const tick = () => {
    // Si la langue change pendant l'effet, on laisse le nouveau texte tranquille
    if (version !== langVersion) { el.classList.remove("scrambling"); return; }
    let text = "";
    let complete = 0;
    for (const q of queue) {
      if (q.c === " " || frame >= q.end) { text += q.c; complete++; }
      else if (frame >= q.start) text += glyphs[Math.floor(Math.random() * glyphs.length)];
      else text += q.c;
    }
    el.textContent = text;
    frame++;
    if (complete < queue.length) setTimeout(tick, 28);
    else { el.textContent = final; el.classList.remove("scrambling"); }
  };
  tick();
}
if (!reduceMotion) {
  const scrambleObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      scrambleObserver.unobserve(entry.target);
      setTimeout(() => scramble(entry.target), 150);
    });
  }, { threshold: 0.6 });
  $$(".section-head h2").filter((h) => h.children.length === 0).forEach((h) => scrambleObserver.observe(h));
}

// ---------- Schéma réseau animé ----------
(function netmap() {
  const svg = $("#netmap");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  const admin = { x: 110, y: 220, w: 190, h: 66 };
  const net = { x: 420, y: 220, w: 160, h: 66 };
  const pcs = [];
  [700, 885].forEach((x, ci) => [55, 165, 275, 385].forEach((y, ri) => pcs.push({ x, y, w: 150, h: 58, id: ci * 4 + ri + 1 })));

  const curve = (a, b) => {
    const mx = (a.x + b.x) / 2;
    return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
  };
  const right = (n) => ({ x: n.x + n.w / 2, y: n.y });
  const left = (n) => ({ x: n.x - n.w / 2, y: n.y });

  const linkLayer = mk("g", {}, svg);
  const packetLayer = mk("g", {}, svg);
  const nodeLayer = mk("g", {}, svg);

  const mainLink = mk("path", { d: curve(right(admin), left(net)), class: "link" }, linkLayer);
  const pcLinks = pcs.map((p) => mk("path", { d: curve(right(net), left(p)), class: "link" }, linkLayer));

  mk("circle", { cx: admin.x, cy: admin.y, r: 48, class: "pulse-ring" }, nodeLayer);

  function node(n, cls, iconPath) {
    const g = mk("g", { class: `node ${cls}`, transform: `translate(${n.x - n.w / 2},${n.y - n.h / 2})` }, nodeLayer);
    mk("rect", { class: "node-box", width: n.w, height: n.h, rx: 10 }, g);
    mk("path", { class: "node-icon", d: iconPath(n.h) }, g);
    const label = mk("text", { class: "node-label", x: 46, y: n.h / 2 - 3 }, g);
    const sub = mk("text", { class: "node-sub", x: 46, y: n.h / 2 + 14 }, g);
    return { g, label, sub };
  }
  const iconTerminal = (h) => `M14 ${h / 2 - 11} h22 v22 h-22 Z M18 ${h / 2 - 4} l4 4 l-4 4 M25 ${h / 2 + 5} h6`;
  const iconSwitch = (h) => `M13 ${h / 2 - 9} h24 v7 h-24 Z M13 ${h / 2 + 2} h24 v7 h-24 Z M17 ${h / 2 - 5.5} h2 M17 ${h / 2 + 5.5} h2`;
  const iconPc = (h) => `M14 ${h / 2 - 10} h22 v15 h-22 Z M21 ${h / 2 + 9} h8 M25 ${h / 2 + 5} v4`;

  const adminNode = node(admin, "node-core", iconTerminal);
  const netNode = node(net, "", iconSwitch);
  const pcNodes = pcs.map((p) => node(p, "pc", iconPc));

  // Textes des nœuds, dans la langue courante
  function labels() {
    adminNode.label.textContent = t("Poste admin", "Admin workstation");
    adminNode.sub.textContent = "script_securite.ps1";
    netNode.label.textContent = t("Réseau DR", "Regional network");
    netNode.sub.textContent = "Grand Est";
    pcNodes.forEach((n, i) => {
      n.label.textContent = `${t("Poste", "PC")} ${String(pcs[i].id).padStart(2, "0")}`;
      const ok = n.g.classList.contains("ok");
      n.sub.textContent = ok ? t("conforme CIS", "CIS compliant") : t("non durci", "not hardened");
    });
  }
  labels();
  document.addEventListener("langchange", labels);

  const counter = $("#net-count");
  let token = 0;

  function reset() {
    mainLink.classList.remove("lit");
    pcLinks.forEach((l) => l.classList.remove("lit"));
    pcNodes.forEach((n) => n.g.classList.remove("ok"));
    packetLayer.replaceChildren();
    counter.textContent = "0";
    labels();
  }

  function packet(path, duration, my) {
    return new Promise((resolve) => {
      const dot = mk("circle", { r: 5, class: "packet" }, packetLayer);
      const length = path.getTotalLength();
      const t0 = performance.now();
      const step = (now) => {
        if (my !== token) { dot.remove(); return resolve(false); }
        const p = Math.min((now - t0) / duration, 1);
        const pt = path.getPointAtLength(length * p);
        dot.setAttribute("cx", pt.x);
        dot.setAttribute("cy", pt.y);
        if (p < 1) requestAnimationFrame(step);
        else { dot.remove(); resolve(true); }
      };
      requestAnimationFrame(step);
    });
  }

  async function run() {
    const my = ++token;
    reset();
    let count = 0;
    const markOk = (i) => {
      pcNodes[i].g.classList.add("ok");
      counter.textContent = String(++count);
      labels();
    };
    if (reduceMotion) {
      mainLink.classList.add("lit");
      pcLinks.forEach((l) => l.classList.add("lit"));
      pcs.forEach((_, i) => markOk(i));
      return;
    }
    await wait(400);
    mainLink.classList.add("lit");
    if (!(await packet(mainLink, 900, my))) return;
    await Promise.all(pcs.map(async (_, i) => {
      await wait(i * 200);
      if (my !== token) return;
      pcLinks[i].classList.add("lit");
      if (await packet(pcLinks[i], 850, my)) markOk(i);
    }));
  }

  const obs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { obs.disconnect(); run(); }
  }, { threshold: 0.45 });
  obs.observe(svg);
  $("#net-replay")?.addEventListener("click", run);
})();

// ---------- Avant / après ----------
(function compare() {
  const sw = $(".switch");
  if (!sw) return;
  const items = $$("#compare-list li");
  const num = $("#gauge-num");
  const fill = $("#gauge-fill");
  const C = 326.7;
  let token = 0;

  function setGauge(n) {
    num.textContent = n;
    fill.style.strokeDashoffset = C * (1 - n / items.length);
    fill.style.stroke = n === items.length ? "var(--accent)" : "var(--warn)";
    fill.style.opacity = n === 0 ? "0" : "1";
  }

  async function go(state) {
    const my = ++token;
    sw.classList.toggle("after", state === "after");
    $$(".switch-btn", sw).forEach((b) => b.classList.toggle("active", b.dataset.state === state));
    if (state === "after") {
      for (let i = 0; i < items.length; i++) {
        if (my !== token) return;
        items[i].classList.add("on");
        setGauge(i + 1);
        await wait(reduceMotion ? 0 : 130);
      }
    } else {
      for (let i = items.length - 1; i >= 0; i--) {
        if (my !== token) return;
        items[i].classList.remove("on");
        setGauge(i);
        await wait(reduceMotion ? 0 : 45);
      }
    }
  }

  $$(".switch-btn", sw).forEach((b) => b.addEventListener("click", () => go(b.dataset.state)));
  setGauge(0);

  const obs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { obs.disconnect(); setTimeout(() => go("after"), 900); }
  }, { threshold: 0.5 });
  obs.observe($(".compare"));
})();

// ---------- Terminal interactif ----------
(function shell() {
  const out = $("#shell-out");
  const form = $("#shell-form");
  const input = $("#shell-input");
  const body = $("#shell-body");
  const term = $(".shell");
  if (!form) return;

  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const print = (html, cls = "") => {
    const d = document.createElement("div");
    if (cls) d.className = cls;
    d.innerHTML = html;
    out.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  };

  const L = (cls, html) => [cls, html];
  const GAP = ["s-gap", ""];
  const EMAIL = "kevin.perstner16@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9";
  const GITHUB = "https://github.com/kevinperstner16-ui";

  const commands = {
    help: () => [
      L("s-head", t("Commandes disponibles", "Available commands")),
      L("", t("  whoami      qui je suis", "  whoami      who I am")),
      L("", t("  cis         le projet phare (déployé chez Dalkia)", "  cis         the flagship project (deployed at Dalkia)")),
      L("", t("  scan        lancer un audit du poste", "  scan        run a workstation audit")),
      L("", t("  projets     mes autres projets", "  projects    my other projects")),
      L("", t("  experience  mon parcours pro", "  experience  my work history")),
      L("", t("  skills      mes compétences", "  skills      my skills")),
      L("", t("  formation   mes études", "  education   my studies")),
      L("", t("  dispo       mes disponibilités", "  dispo       my availability")),
      L("", t("  contact     me joindre", "  contact     get in touch")),
      L("", t("  message     m'écrire via le formulaire", "  message     write to me via the form")),
      L("", t("  lang        passer en anglais", "  lang        switch to French")),
      L("", t("  ls / cat    fouiller un peu...", "  ls / cat    have a look around...")),
      L("", "  matrix      ;)"),
      L("", t("  clear       effacer l'écran", "  clear       clear the screen")),
    ],
    whoami: () => [
      L("s-ok", "Kévin Perstner"),
      L("", t("Étudiant en 2e année du Bachelor Informatique à Epitech Nancy.", "Second-year Computer Science Bachelor student at Epitech Nancy.")),
      L("", t("Orienté cybersécurité : systèmes, réseaux, durcissement de postes.", "Focused on cybersecurity: systems, networks, workstation hardening.")),
      L("s-info", t("Basé entre Nancy et le Luxembourg · Permis B + véhicule", "Based between Nancy and Luxembourg · Driving licence + own car")),
    ],
    cis: () => [
      L("s-head", t("Durcissement Windows 11 · CIS Benchmark", "Windows 11 hardening · CIS Benchmark")),
      L("", t("Script PowerShell qui applique automatiquement les recommandations", "PowerShell script that automatically applies the CIS Benchmark")),
      L("", t("du CIS Benchmark Windows 11 : 96 fonctions, 16 domaines.", "recommendations for Windows 11: 96 functions, 16 domains.")),
      L("s-ok", t("✓ Déployé chez Dalkia · Groupe EDF · Direction Régionale Grand Est", "✓ Deployed at Dalkia · EDF Group · Grand Est Regional Division")),
      L("s-info", t("Livré avec procédure d'installation, rollback et rapport de test.", "Shipped with installation procedure, rollback and test report.")),
      L("s-info", t("Tape « scan » pour voir ce qu'il vérifie.", "Type \"scan\" to see what it checks.")),
    ],
    projets: () => [
      L("s-head", t("Projets", "Projects")),
      L("", t("  [1] Durcissement Windows 11 CIS   PowerShell · déployé en entreprise", "  [1] Windows 11 CIS hardening      PowerShell · deployed in production")),
      L("", t("  [2] Optimisation PC Windows       PowerShell · Batch · winget", "  [2] Windows PC optimisation      PowerShell · Batch · winget")),
      L("", `  [3] E&amp;K ${t("Immobilier            ", "real estate           ")}Next.js · TypeScript · <a href="https://kevinperstner16-ui.github.io/E-Kimmobilier/" target="_blank" rel="noreferrer">${t("voir le site", "see the website")}</a>`),
      L("", t("  [4] Scripts FiveM                 Lua · JavaScript", "  [4] FiveM scripts                Lua · JavaScript")),
    ],
    experience: () => [
      L("s-head", t("Expérience", "Experience")),
      L("s-ok", t("  2026     Dalkia · Groupe EDF, stagiaire cybersécurité (Nancy)", "  2026     Dalkia · EDF Group, cybersecurity intern (Nancy)")),
      L("", t("  2024-26  Archi Tech Lighting, gestionnaire de commandes (Luxembourg)", "  2024-26  Archi Tech Lighting, order manager (Luxembourg)")),
      L("", t("  2024-25  SNHBM, assistant administratif RH (Luxembourg)", "  2024-25  SNHBM, HR administrative assistant (Luxembourg)")),
      L("", t("  2022     Eltech, stage d'observation (Sarreguemines)", "  2022     Eltech, observation internship (Sarreguemines)")),
    ],
    skills: () => [
      L("s-head", t("Compétences", "Skills")),
      L("", t("  sécu     CIS · Windows 11 · Linux · Bash · PowerShell · audit", "  security CIS · Windows 11 · Linux · Bash · PowerShell · auditing")),
      L("", "  dev      Python · JS/TS · HTML/CSS · PHP · SQL · API · Lua"),
      L("", t("  méthode  documentation technique · schémas réseau · rollback", "  method   technical docs · network diagrams · rollback")),
      L("", t("  langues  français (natif) · anglais B1 · allemand A2", "  langs    French (native) · English B1 · German A2")),
    ],
    formation: () => [
      L("s-head", t("Formation", "Education")),
      L("", t("  2025-2028  Epitech Nancy, Bachelor Informatique", "  2025-2028  Epitech Nancy, Computer Science Bachelor")),
      L("", t("  2025       Bac STI2D SIN, mention AB (Saint-Avold)", "  2025       French baccalaureate STI2D, with honours (Saint-Avold)")),
      L("s-info", t("  + BIA · BIMER · pilote de drone · Jeune Sapeur-Pompier", "  + BIA · BIMER · drone pilot · Young Firefighter")),
    ],
    dispo: () => [
      L("s-ok", t("● Stage conventionné : 4 mois, avril → juillet 2027", "● Internship: 4 months, April → July 2027")),
      L("s-ok", t("● Alternance : 3e année, 2027/2028", "● Work-study: 3rd year, 2027/2028")),
      L("s-info", t("Idéalement IT / cybersécurité, Luxembourg ou Grand Est.", "Ideally IT / cybersecurity, Luxembourg or Grand Est.")),
    ],
    contact: () => [
      L("s-head", "Contact"),
      L("", `  email     <a href="mailto:${EMAIL}">${EMAIL}</a>`),
      L("", `  linkedin  <a href="${LINKEDIN}" target="_blank" rel="noreferrer">kévin-perstner</a>`),
      L("", `  github    <a href="${GITHUB}" target="_blank" rel="noreferrer">kevinperstner16-ui</a>`),
      L("s-info", t("Tape « message » pour m'écrire directement d'ici.", "Type \"message\" to write to me right from here.")),
    ],
    ls: () => [L("", '<span class="s-head">projets/</span>  <span class="s-head">cis/</span>  cv.txt  contact.txt  secret.txt')],
    date: () => [L("", esc(new Date().toLocaleString(t("fr-FR", "en-GB"))))],
    exit: () => {
      setTimeout(() => $("#contact").scrollIntoView({ behavior: "smooth" }), 600);
      return [L("s-warn", t("Pas si vite... il reste la section contact ↓", "Not so fast... there is still the contact section ↓"))];
    },
  };
  const aliases = { dalkia: "experience", xp: "experience", projects: "projets", education: "formation", availability: "dispo" };

  const history = [];
  let hIndex = 0;
  let busy = false;

  async function printLines(lines) {
    for (const [cls, html] of lines) {
      print(html, cls);
      await wait(reduceMotion ? 0 : 28);
    }
  }

  async function scan() {
    print(t("Analyse du poste en cours...", "Scanning workstation..."), "s-info");
    const bar = print("", "s-ok");
    for (let p = 0; p <= 100; p += 4) {
      const n = Math.round(p / 5);
      bar.textContent = `[${"#".repeat(n)}${"-".repeat(20 - n)}] ${p}%`;
      await wait(reduceMotion ? 0 : 35);
    }
    const ok = t("conforme", "compliant");
    await printLines([
      L("s-ok", `[+] ${t("Politique de mots de passe .......", "Password policy ..................")} ${ok}`),
      L("s-ok", `[+] ${t("Verrouillage des comptes .........", "Account lockout ..................")} ${ok}`),
      L("s-ok", `[+] ${t("Pare-feu (3 profils) .............", "Firewall (3 profiles) ............")} ${ok}`),
      L("s-ok", `[+] ${t("Defender + règles ASR ............", "Defender + ASR rules .............")} ${ok}`),
      L("s-ok", `[+] ${t("Audit et journaux ................", "Auditing and logs ................")} ${ok}`),
      L("s-ok", `[+] BitLocker ........................ ${ok}`),
      L("s-ok", t("Résultat : poste durci selon le CIS Benchmark.", "Result: workstation hardened against the CIS Benchmark.")),
    ]);
  }

  function matrix(ms = 4500) {
    const c = $("#matrix");
    const ctx = c.getContext("2d");
    c.style.top = `${body.scrollTop}px`;
    c.style.height = `${body.clientHeight}px`;
    c.width = body.clientWidth;
    c.height = body.clientHeight;
    const size = 14;
    const drops = Array.from({ length: Math.floor(c.width / size) }, () => Math.random() * -30);
    const chars = "アカサタナハマヤラワ0123456789KPCIS<>/{}";
    c.classList.add("on");
    const t0 = performance.now();
    const step = () => {
      ctx.fillStyle = "rgba(6, 8, 12, 0.14)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#ff4d6d";
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        if (y * size > c.height && Math.random() > 0.96) drops[i] = 0;
        drops[i] += 1;
      });
      if (performance.now() - t0 < ms) setTimeout(step, 45);
      else { c.classList.remove("on"); setTimeout(() => ctx.clearRect(0, 0, c.width, c.height), 450); }
    };
    step();
  }

  async function run(raw) {
    const line = raw.trim();
    print(esc(line), "s-cmd");
    if (!line) return;
    history.push(line);
    hIndex = history.length;
    const [name, ...args] = line.split(/\s+/);
    const cmd = name.toLowerCase();

    if (cmd === "clear") { out.replaceChildren(); return; }
    if (cmd === "matrix") { matrix(); await printLines([L("s-ok", t("Réveille-toi, visiteur...", "Wake up, visitor..."))]); return; }
    if (cmd === "scan") { await scan(); return; }
    if (cmd === "echo") { await printLines([L("", esc(args.join(" ")))]); return; }
    if (cmd === "lang") {
      const wanted = (args[0] || "").toLowerCase();
      applyLang(wanted === "fr" || wanted === "en" ? wanted : lang === "fr" ? "en" : "fr");
      await printLines([L("s-ok", t("Langue : français", "Language: English"))]);
      return;
    }
    if (cmd === "github" || cmd === "linkedin") {
      window.open(cmd === "github" ? GITHUB : LINKEDIN, "_blank", "noopener");
      await printLines([L("s-ok", `${t("Ouverture de", "Opening")} ${cmd}...`)]);
      return;
    }
    if (cmd === "sudo") {
      term.classList.remove("shake");
      void term.offsetWidth;
      term.classList.add("shake");
      if (/rm\s+-rf/.test(line)) {
        await printLines([
          L("s-err", t("ACCÈS REFUSÉ", "ACCESS DENIED")),
          L("s-warn", t("Bien tenté. Ce poste est durci CIS : action bloquée et journalisée.", "Nice try. This machine is CIS-hardened: action blocked and logged.")),
        ]);
      } else {
        await printLines([L("s-err", t("visiteur n'est pas dans le fichier sudoers. Cet incident sera signalé.", "visitor is not in the sudoers file. This incident will be reported."))]);
      }
      return;
    }
    if (cmd === "cat") {
      const file = (args[0] || "").toLowerCase();
      if (file === "cv.txt") return printLines([...commands.whoami(), GAP, ...commands.dispo()]);
      if (file === "contact.txt") return printLines(commands.contact());
      if (file === "secret.txt") return printLines([L("s-err", t("cat: secret.txt: Permission refusée", "cat: secret.txt: Permission denied")), L("s-info", t("(un indice : sudo ?)", "(hint: sudo?)"))]);
      return printLines([L("s-err", `cat: ${esc(args[0] || "")}: ${t("fichier introuvable", "no such file")}`)]);
    }
    if (cmd === "message" || cmd === "mail") {
      setTimeout(openContact, 300);
      return printLines([L("s-ok", t("Ouverture du formulaire de contact...", "Opening the contact form..."))]);
    }
    if (cmd === "cd") return printLines([L("s-info", t("Pas besoin de bouger : tout est ici. Essaie « ls ».", "No need to move: everything is here. Try \"ls\"."))]);

    const key = aliases[cmd] || cmd;
    if (commands[key]) return printLines(commands[key]());
    return printLines([
      L("s-err", `${t("commande introuvable", "command not found")} : ${esc(name)}`),
      L("s-info", t("Tape « help » pour la liste des commandes.", "Type \"help\" to list the commands.")),
    ]);
  }

  async function submit(value) {
    if (busy) return;
    busy = true;
    input.value = "";
    await run(value);
    print("", "s-gap");
    busy = false;
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); submit(input.value); });

  const known = [...Object.keys(commands), ...Object.keys(aliases), "message", "scan", "matrix", "clear", "cat", "echo", "sudo", "github", "linkedin", "lang"];
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex];
    } else if (e.key === "ArrowDown" && history.length) {
      e.preventDefault();
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || "";
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value.toLowerCase();
      const match = known.filter((k) => k.startsWith(v));
      if (v && match.length === 1) input.value = match[0];
      else if (v && match.length > 1) print(match.join("  "), "s-info");
    }
  });

  body.addEventListener("click", () => {
    if (!window.getSelection().toString()) input.focus({ preventScroll: true });
  });
  $$(".shell-hints button").forEach((b) => b.addEventListener("click", () => {
    submit(b.dataset.cmd);
    input.focus({ preventScroll: true });
  }));

  // Message d'accueil, réécrit si on change de langue avant d'avoir tapé quoi que ce soit
  function welcome() {
    out.replaceChildren();
    print(t("KP-shell 1.0 · portfolio de Kévin Perstner", "KP-shell 1.0 · Kévin Perstner's portfolio"), "s-head");
    print(t("Tape « help » pour commencer. (↑ historique · Tab complétion)", "Type \"help\" to get started. (↑ history · Tab completion)"), "s-info");
    print("", "s-gap");
  }
  welcome();
  document.addEventListener("langchange", () => { if (!history.length) welcome(); });
})();

// ==========================================================
// FORMULAIRE DE CONTACT
// Le site est statique (GitHub Pages) : l'envoi passe par
// FormSubmit, qui transmet le message vers ma boîte Gmail.
// ==========================================================
const CONTACT_EMAIL = "kevin.perstner16@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const contactModal = $("#contact-modal");
const contactForm = $("#contact-form");
const cfLog = $("#cf-log");
const cfSubmit = $("#cf-submit");
let lastFocus = null;

function contactValues() {
  const data = new FormData(contactForm);
  return {
    nom: (data.get("nom") || "").toString().trim(),
    email: (data.get("email") || "").toString().trim(),
    entreprise: (data.get("entreprise") || "").toString().trim(),
    sujet: (data.get("sujet") || "Autre").toString(),
    message: (data.get("message") || "").toString().trim(),
    honey: (data.get("_honey") || "").toString(),
  };
}

// Liens Gmail / Outlook pré-remplis avec ce qui est déjà tapé
function updateAltLinks() {
  const v = contactValues();
  const subject = `Portfolio · ${v.sujet}${v.entreprise ? " · " + v.entreprise : ""}`;
  const body = v.message || t("Bonjour Kévin,\n\n", "Hello Kévin,\n\n");
  const q = (o) => Object.entries(o).map(([k, val]) => `${k}=${encodeURIComponent(val)}`).join("&");
  $("#cf-gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&${q({ to: CONTACT_EMAIL, su: subject, body })}`;
  $("#cf-outlook").href = `https://outlook.live.com/mail/0/deeplink/compose?${q({ to: CONTACT_EMAIL, subject, body })}`;
}

function logLine(text, cls = "") {
  const row = document.createElement("div");
  if (cls) row.className = cls;
  row.textContent = text;
  cfLog.appendChild(row);
}

function openContact() {
  if (!contactModal) return;
  lastFocus = document.activeElement;
  if (contactForm.classList.contains("sent")) {
    contactForm.reset();
    contactForm.classList.remove("sent");
    cfLog.replaceChildren();
  }
  $$(".invalid", contactForm).forEach((el) => el.classList.remove("invalid"));
  contactModal.hidden = false;
  document.body.classList.add("modal-open");
  updateAltLinks();
  setTimeout(() => $("input[name=nom]", contactForm).focus(), 60);
}

function closeContact() {
  if (!contactModal || contactModal.hidden) return;
  contactModal.classList.add("closing");
  setTimeout(() => {
    contactModal.hidden = true;
    contactModal.classList.remove("closing");
    document.body.classList.remove("modal-open");
    lastFocus?.focus?.({ preventScroll: true });
  }, reduceMotion ? 0 : 190);
}

$$("[data-open-contact]").forEach((b) => b.addEventListener("click", openContact));
$$("[data-close-contact]").forEach((b) => b.addEventListener("click", closeContact));
contactForm?.addEventListener("input", (e) => {
  e.target.classList?.remove("invalid");
  updateAltLinks();
});

// Échap pour fermer, Tab qui reste dans la fenêtre
document.addEventListener("keydown", (e) => {
  if (!contactModal || contactModal.hidden) return;
  if (e.key === "Escape") { closeContact(); return; }
  if (e.key !== "Tab") return;
  const focusables = $$("button, a[href], input:not(.cf-honey), textarea", $(".modal-window", contactModal))
    .filter((el) => !el.disabled && el.offsetParent !== null);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  cfLog.replaceChildren();
  const v = contactValues();

  // Vérifications avant envoi
  const errors = [];
  const field = (name) => $(`[name=${name}]`, contactForm);
  if (v.nom.length < 2) { errors.push(t("Indiquez votre nom.", "Please enter your name.")); field("nom").classList.add("invalid"); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) { errors.push(t("L'adresse email semble invalide.", "The email address looks invalid.")); field("email").classList.add("invalid"); }
  if (v.message.length < 10) { errors.push(t("Le message est un peu court (10 caractères minimum).", "The message is a bit short (10 characters minimum).")); field("message").classList.add("invalid"); }
  if (errors.length) {
    errors.forEach((err) => logLine(`[!] ${err}`, "warn"));
    $(".invalid", contactForm)?.focus();
    return;
  }

  cfSubmit.disabled = true;
  logLine(t("[..] Préparation du message...", "[..] Preparing message..."));
  await wait(reduceMotion ? 0 : 350);
  logLine(t("[..] Connexion sécurisée (HTTPS)...", "[..] Secure connection (HTTPS)..."));

  // Robot détecté : on fait semblant que tout va bien, sans rien envoyer
  if (v.honey) {
    await wait(600);
    logLine(t("[OK] Message envoyé.", "[OK] Message sent."), "ok");
    contactForm.classList.add("sent");
    return;
  }

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        nom: v.nom,
        email: v.email,
        entreprise: v.entreprise || "-",
        sujet: v.sujet,
        message: v.message,
        _replyto: v.email,
        _subject: `Portfolio · ${v.sujet} · ${v.nom}`,
        _template: "table",
        _captcha: "false",
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || String(data.success) !== "true") throw new Error(data.message || res.status);
    logLine(t("[OK] Message envoyé. Merci, je vous réponds très vite !", "[OK] Message sent. Thank you, I will get back to you soon!"), "ok");
    contactForm.classList.add("sent");
    showToast(t("✓ Message envoyé", "✓ Message sent"));
  } catch (err) {
    logLine(t("[!] L'envoi n'a pas abouti. Utilisez Gmail ou Outlook ci-dessous, votre message y est déjà recopié.",
              "[!] Sending failed. Use Gmail or Outlook below, your message is already filled in."), "warn");
  } finally {
    cfSubmit.disabled = false;
  }
});

document.addEventListener("langchange", () => { if (contactModal && !contactModal.hidden) updateAltLinks(); });
