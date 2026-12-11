// ==========================================================
// Kévin Perstner · Portfolio
// ==========================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Année du footer ----------
const yearTarget = $("#current-year");
if (yearTarget) yearTarget.textContent = new Date().getFullYear();

// ---------- Header + menu mobile ----------
const header = $(".site-header");
const navToggle = $(".nav-toggle");
const navLinks = $$(".site-nav a");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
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
const roles = [
  "Étudiant Epitech · Cybersécurité",
  "Durcissement Windows 11 · CIS Benchmark",
  "Scripts PowerShell · Bash · Python",
  "Stage chez Dalkia · Groupe EDF",
  "Futur alternant IT / sécurité",
];
const typedEl = $("#typed-role");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function typeRoles() {
  if (!typedEl || reduceMotion) return;
  let i = 0;
  await wait(2200);
  while (true) {
    const current = roles[i % roles.length];
    for (let n = current.length; n >= 0; n--) { typedEl.textContent = current.slice(0, n); await wait(22); }
    i++;
    const next = roles[i % roles.length];
    for (let n = 0; n <= next.length; n++) { typedEl.textContent = next.slice(0, n); await wait(45); }
    await wait(2200);
  }
}
typeRoles();

// ---------- Terminal : exécution du script CIS ----------
const termBody = $("#terminal-body");
const termScript = [
  { t: "cmd", text: "Set-ExecutionPolicy Bypass -Scope Process -Force" },
  { t: "cmd", text: ".\\script_securite.ps1" },
  { t: "info", text: "Vérification des privilèges administrateur..." },
  { t: "ok", text: "OK - Session administrateur détectée" },
  { t: "info", text: "== MOTS DE PASSE ==" },
  { t: "ok", text: "OK - Historique : 24 mots de passe mémorisés" },
  { t: "ok", text: "OK - Complexité des mots de passe activée" },
  { t: "info", text: "== VERROUILLAGE DE COMPTE ==" },
  { t: "ok", text: "OK - Seuil de verrouillage configuré" },
  { t: "info", text: "== COMPTES ==" },
  { t: "ok", text: "OK - Compte Administrateur intégré renommé" },
  { t: "ok", text: "OK - Compte Invité désactivé" },
  { t: "info", text: "== PARE-FEU WINDOWS DEFENDER ==" },
  { t: "ok", text: "OK - Profils Domaine / Privé / Public durcis" },
  { t: "info", text: "== DEFENDER & RÈGLES ASR ==" },
  { t: "ok", text: "OK - Règles de réduction de surface d'attaque actives" },
  { t: "info", text: "== AUDIT · BITLOCKER · EDGE ==" },
  { t: "ok", text: "OK - Politiques d'audit appliquées" },
  { t: "ok", text: "OK - Politiques BitLocker appliquées" },
  { t: "warn", text: "Redémarrage requis pour UAC, SMB, BitLocker, Defender" },
  { t: "done", text: " DURCISSEMENT TERMINÉ " },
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
    termScript.forEach((item) => {
      const line = termLine(item);
      if (item.t === "cmd") $(".t-cmd", line).textContent = item.text;
      termBody.appendChild(line);
    });
    return;
  }
  while (true) {
    termBody.innerHTML = "";
    for (const item of termScript) {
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
    showToast("✓ Email copié");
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


// ==========================================================
// AJOUTS : boot, progression, titres décryptés, schéma réseau,
// avant/après, terminal interactif, cartes 3D
// ==========================================================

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
    ["", "Initialisation du système..."],
    ["b-ok", "[ OK ] Profil chargé : Kévin Perstner"],
    ["b-ok", "[ OK ] Formation : Epitech Nancy, Bachelor 2e année"],
    ["b-ok", "[ OK ] Module cybersécurité ............ actif"],
    ["b-ok", "[ OK ] Durcissement CIS Windows 11 ...... déployé"],
    ["b-ok", "[ OK ] Dalkia · Groupe EDF · DR Grand Est"],
    ["", "Vérification des accès..."],
    ["b-final", "ACCÈS AUTORISÉ"],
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
  const final = el.textContent;
  const queue = [...final].map((c, i) => ({
    c,
    start: Math.floor(Math.random() * 10),
    end: Math.floor(Math.random() * 14) + 10 + i * 0.7,
  }));
  let frame = 0;
  el.classList.add("scrambling");
  const tick = () => {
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

// ---------- Cartes qui s'inclinent en 3D ----------
if (finePointer && !reduceMotion) {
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

  function node(n, label, sub, cls, iconPath) {
    const g = mk("g", { class: `node ${cls}`, transform: `translate(${n.x - n.w / 2},${n.y - n.h / 2})` }, nodeLayer);
    mk("rect", { class: "node-box", width: n.w, height: n.h, rx: 10 }, g);
    mk("path", { class: "node-icon", d: iconPath(n.h) }, g);
    const t = mk("text", { class: "node-label", x: 46, y: n.h / 2 - 3 }, g);
    t.textContent = label;
    const s = mk("text", { class: "node-sub", x: 46, y: n.h / 2 + 14 }, g);
    s.textContent = sub;
    return { g, s };
  }
  const iconTerminal = (h) => `M14 ${h / 2 - 11} h22 v22 h-22 Z M18 ${h / 2 - 4} l4 4 l-4 4 M25 ${h / 2 + 5} h6`;
  const iconSwitch = (h) => `M13 ${h / 2 - 9} h24 v7 h-24 Z M13 ${h / 2 + 2} h24 v7 h-24 Z M17 ${h / 2 - 5.5} h2 M17 ${h / 2 + 5.5} h2`;
  const iconPc = (h) => `M14 ${h / 2 - 10} h22 v15 h-22 Z M21 ${h / 2 + 9} h8 M25 ${h / 2 + 5} v4`;

  node(admin, "Poste admin", "script_securite.ps1", "node-core", iconTerminal);
  node(net, "Réseau DR", "Grand Est", "", iconSwitch);
  const pcNodes = pcs.map((p) => node(p, `Poste ${String(p.id).padStart(2, "0")}`, "non durci", "pc", iconPc));

  const counter = $("#net-count");
  let token = 0;

  function reset() {
    mainLink.classList.remove("lit");
    pcLinks.forEach((l) => l.classList.remove("lit"));
    pcNodes.forEach((n) => { n.g.classList.remove("ok"); n.s.textContent = "non durci"; });
    packetLayer.replaceChildren();
    counter.textContent = "0";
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
      pcNodes[i].s.textContent = "conforme CIS";
      counter.textContent = String(++count);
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
    fill.style.stroke = n === items.length ? "var(--accent)" : n > items.length / 2 ? "var(--warn)" : "var(--danger)";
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

  const commands = {
    help: () => [
      L("s-head", "Commandes disponibles"),
      L("", "  whoami      qui je suis"),
      L("", "  cis         le projet phare (déployé chez Dalkia)"),
      L("", "  scan        lancer un audit du poste"),
      L("", "  projets     mes autres projets"),
      L("", "  experience  mon parcours pro"),
      L("", "  skills      mes compétences"),
      L("", "  formation   mes études"),
      L("", "  dispo       mes disponibilités"),
      L("", "  contact     me joindre"),
      L("", "  ls / cat    fouiller un peu..."),
      L("", "  matrix      ;)"),
      L("", "  clear       effacer l'écran"),
    ],
    whoami: () => [
      L("s-ok", "Kévin Perstner"),
      L("", "Étudiant en 2e année du Bachelor Informatique à Epitech Nancy."),
      L("", "Orienté cybersécurité : systèmes, réseaux, durcissement de postes."),
      L("s-info", "Basé entre Nancy et le Luxembourg · Permis B + véhicule"),
    ],
    cis: () => [
      L("s-head", "Durcissement Windows 11 · CIS Benchmark"),
      L("", "Script PowerShell qui applique automatiquement les recommandations"),
      L("", "du CIS Benchmark Windows 11 : 96 fonctions, 16 domaines."),
      L("s-ok", "✓ Déployé chez Dalkia · Groupe EDF · Direction Régionale Grand Est"),
      L("s-info", "Livré avec procédure d'installation, rollback et rapport de test."),
      L("s-info", "Tape « scan » pour voir ce qu'il vérifie."),
    ],
    projets: () => [
      L("s-head", "Projets"),
      L("", "  [1] Durcissement Windows 11 CIS   PowerShell · déployé en entreprise"),
      L("", "  [2] Optimisation PC Windows       PowerShell · Batch · winget"),
      L("", `  [3] E&amp;K Immobilier               Next.js · TypeScript · <a href="https://kevinperstner16-ui.github.io/E-Kimmobilier/" target="_blank" rel="noreferrer">voir le site</a>`),
      L("", "  [4] Scripts FiveM                 Lua · JavaScript"),
    ],
    experience: () => [
      L("s-head", "Expérience"),
      L("s-ok", "  2026  Dalkia · Groupe EDF, stagiaire cybersécurité (Nancy)"),
      L("", "  2024-26  Archi Tech Lighting, gestionnaire de commandes (Luxembourg)"),
      L("", "  2024-25  SNHBM, assistant administratif RH (Luxembourg)"),
      L("", "  2022  Eltech, stage d'observation (Sarreguemines)"),
    ],
    skills: () => [
      L("s-head", "Compétences"),
      L("", "  sécu     CIS · Windows 11 · Linux · Bash · PowerShell · audit"),
      L("", "  dev      Python · JS/TS · HTML/CSS · PHP · SQL · API · Lua"),
      L("", "  méthode  documentation technique · schémas réseau · rollback"),
      L("", "  langues  français (natif) · anglais B1 · allemand A2"),
    ],
    formation: () => [
      L("s-head", "Formation"),
      L("", "  2025-2028  Epitech Nancy, Bachelor Informatique"),
      L("", "  2025       Bac STI2D SIN, mention AB (Saint-Avold)"),
      L("s-info", "  + BIA · BIMER · pilote de drone · Jeune Sapeur-Pompier"),
    ],
    dispo: () => [
      L("s-ok", "● Stage conventionné : 4 mois, avril → juillet 2027"),
      L("s-ok", "● Alternance : 3e année, 2027/2028"),
      L("s-info", "Idéalement IT / cybersécurité, Luxembourg ou Grand Est."),
    ],
    contact: () => [
      L("s-head", "Contact"),
      L("", `  email     <a href="mailto:kevin.perstner16@gmail.com">kevin.perstner16@gmail.com</a>`),
      L("", `  linkedin  <a href="https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9" target="_blank" rel="noreferrer">kévin-perstner</a>`),
      L("", `  github    <a href="https://github.com/kevinperstner16-ui" target="_blank" rel="noreferrer">kevinperstner16-ui</a>`),
    ],
    ls: () => [L("", '<span class="s-head">projets/</span>  <span class="s-head">cis/</span>  cv.txt  contact.txt  secret.txt')],
    date: () => [L("", esc(new Date().toLocaleString("fr-FR")))],
    exit: () => {
      setTimeout(() => $("#contact").scrollIntoView({ behavior: "smooth" }), 600);
      return [L("s-warn", "Pas si vite... il reste la section contact ↓")];
    },
  };
  const aliases = { dalkia: "experience", xp: "experience", projects: "projets", clear: null };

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
    print("Analyse du poste en cours...", "s-info");
    const bar = print("", "s-ok");
    for (let p = 0; p <= 100; p += 4) {
      const n = Math.round(p / 5);
      bar.textContent = `[${"#".repeat(n)}${"-".repeat(20 - n)}] ${p}%`;
      await wait(reduceMotion ? 0 : 35);
    }
    await printLines([
      L("s-ok", "[+] Politique de mots de passe ....... conforme"),
      L("s-ok", "[+] Verrouillage des comptes ......... conforme"),
      L("s-ok", "[+] Pare-feu (3 profils) ............. conforme"),
      L("s-ok", "[+] Defender + règles ASR ............ conforme"),
      L("s-ok", "[+] Audit et journaux ................ conforme"),
      L("s-ok", "[+] BitLocker ........................ conforme"),
      L("", '<span class="s-ok">Résultat : poste durci selon le CIS Benchmark.</span>'),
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
      ctx.fillStyle = "#35f2a4";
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
    if (cmd === "matrix") { matrix(); await printLines([L("s-ok", "Wake up, visiteur...")]); return; }
    if (cmd === "scan") { await scan(); return; }
    if (cmd === "echo") { await printLines([L("", esc(args.join(" ")))]); return; }
    if (cmd === "github" || cmd === "linkedin") {
      window.open(cmd === "github" ? "https://github.com/kevinperstner16-ui" : "https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9", "_blank", "noopener");
      await printLines([L("s-ok", `Ouverture de ${cmd}...`)]);
      return;
    }
    if (cmd === "sudo") {
      term.classList.remove("shake");
      void term.offsetWidth;
      term.classList.add("shake");
      if (/rm\s+-rf/.test(line)) {
        await printLines([
          L("s-err", "ACCÈS REFUSÉ"),
          L("s-warn", "Bien tenté. Ce poste est durci CIS : action bloquée et journalisée."),
        ]);
      } else {
        await printLines([L("s-err", "visiteur n'est pas dans le fichier sudoers. Cet incident sera signalé.")]);
      }
      return;
    }
    if (cmd === "cat") {
      const file = (args[0] || "").toLowerCase();
      if (file === "cv.txt") return printLines([...commands.whoami(), GAP, ...commands.dispo()]);
      if (file === "contact.txt") return printLines(commands.contact());
      if (file === "secret.txt") return printLines([L("s-err", "cat: secret.txt: Permission refusée"), L("s-info", "(un indice : sudo ?)")]);
      return printLines([L("s-err", `cat: ${esc(args[0] || "")}: fichier introuvable`)]);
    }
    if (cmd === "cd") return printLines([L("s-info", "Pas besoin de bouger : tout est ici. Essaie « ls ».")]);

    const key = aliases[cmd] || cmd;
    if (commands[key]) return printLines(commands[key]());
    return printLines([L("s-err", `commande introuvable : ${esc(name)}`), L("s-info", "Tape « help » pour la liste des commandes.")]);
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

  const known = [...Object.keys(commands), "scan", "matrix", "clear", "cat", "echo", "sudo", "github", "linkedin", "dalkia"];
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

  print("KP-shell 1.0 · portfolio de Kévin Perstner", "s-head");
  print("Tape « help » pour commencer. (↑ historique · Tab complétion)", "s-info");
  print("", "s-gap");
})();
