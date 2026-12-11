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
