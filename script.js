// Selection des elements qu'on va manipuler dans la page.
const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const revealItems = document.querySelectorAll(".reveal");
const yearTarget = document.querySelector("#current-year");

// Affiche automatiquement l'annee actuelle dans le footer.
if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

// Ouvre et ferme le menu sur mobile.
if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Referme le menu mobile apres un clic sur un lien.
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

// Fait apparaitre les sections au fur et a mesure du scroll.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Met en surbrillance le lien de menu correspondant a la section visible.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      if (!id || !entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", active);
      });
    });
  },
  {
    rootMargin: "-35% 0px -50% 0px",
    threshold: 0
  }
);

document.querySelectorAll("section[id]").forEach((section) => {
  sectionObserver.observe(section);
});

// Active le premier lien par defaut au chargement.
if (nav && navLinks.length > 0) {
  navLinks[0].classList.add("active");
}
