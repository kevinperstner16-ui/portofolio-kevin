# Portfolio · Kévin Perstner

Portfolio personnel d'étudiant en Bachelor Informatique à **Epitech Nancy**, orienté **cybersécurité**.

**Site en ligne : https://kevinperstner16-ui.github.io/portofolio-kevin/**
English version: https://kevinperstner16-ui.github.io/portofolio-kevin/?lang=en

![Aperçu du portfolio](public/og-image.png)

## Stack

| Outil | Rôle |
|---|---|
| React 19 + TypeScript + Vite | Application et compilation |
| Tailwind CSS 4 | Styles (couleurs définies dans `src/index.css`) |
| Framer Motion | Animations des composants, transitions partagées (projet → détail) |
| GSAP + ScrollTrigger | Animations liées au scroll (texte « À propos », timeline du parcours) |
| Lenis | Défilement fluide |
| React Three Fiber | Sphère réseau 3D du hero (ordinateur seulement, chargée à la demande) |

## Lancer le projet

Il faut **Node.js 20 ou plus**.

```bash
npm install        # une seule fois
npm run dev        # site en local sur http://localhost:5173/portofolio-kevin/
npm run build      # version finale dans dist/
npm run preview    # tester la version finale en local
```

## Mise en ligne

Le site se publie **tout seul** à chaque `git push` sur `main`, grâce au workflow
`.github/workflows/deploy.yml` (compilation puis publication sur GitHub Pages).

Réglage à faire **une seule fois** sur GitHub : *Settings → Pages → Build and deployment → Source* : **GitHub Actions**.

## Structure

```
index.html              balises SEO, Open Graph, données structurées
public/                 fichiers copiés tels quels : og-image.png, 404.html, sitemap.xml (et tes images)
src/
├── data/               ← TOUT LE CONTENU EST ICI
│   ├── profile.ts      nom, liens, rôles tapés, textes du hero / à propos / contact, chiffres clés
│   ├── projects.ts     projets + domaines CIS
│   ├── skills.ts       compétences, langues, savoir-être
│   ├── timeline.ts     expériences, formation, certifications
│   ├── impact.ts       les 12 contrôles du comparatif avant / après
│   ├── terminal.ts     lignes du terminal PowerShell du hero et de l'écran de boot
│   ├── shell.tsx       commandes du terminal interactif
│   └── i18n/fr.ts, en.ts   textes de l'interface (menus, boutons, formulaire...)
├── sections/           une section de la page par fichier (Hero, About, Projects, Impact, Skills, Timeline, Shell, Contact, Footer)
├── components/         briques réutilisables (Navbar, Cursor, TiltCard, Magnetic, SplitText, ProjectModal, BootScreen...)
├── hooks/              useMousePosition, useScrollDirection, useActiveSection, useCountUp, useLenis, useMediaQuery
├── three/HeroScene.tsx scène 3D (chargée à part)
├── lib/prefs.tsx       langue, thème sombre / clair, notifications
└── index.css           couleurs des deux thèmes + styles communs
```

Chaque texte existe en deux langues : `{ fr: "...", en: "..." }`.
Mise en forme possible dans les textes : `**gras**`, `` `code` ``, `^{e}` pour un exposant, `\n` pour un retour à la ligne.

## Ajouter un projet

Ouvre `src/data/projects.ts` et ajoute un bloc dans la liste `projects` :

```ts
{
  id: "mon-projet",                 // unique, sans espace
  icon: "PY",                       // 2-3 lettres sur la vignette
  hue: 120,                         // couleur de la vignette (0-360)
  image: "projets/mon-projet.webp", // facultatif : image dans public/projets/
  kicker: { fr: "Data · Python", en: "Data · Python" },
  title: { fr: "Mon projet", en: "My project" },
  summary: { fr: "Résumé affiché sur la carte.", en: "Summary shown on the card." },
  details: [
    { fr: "Point **important** n°1", en: "**Key** point #1" },
  ],
  tags: ["Python", "Pandas"],
  links: { demo: "https://...", code: "https://github.com/..." }, // facultatif
},
```

C'est tout : la carte, la fenêtre de détail et les animations se créent automatiquement.

## Autres modifications courantes

- **Ajouter une photo** : mets-la dans `public/` (ex. `public/photo.webp`) puis écris `photo: "photo.webp"` dans `src/data/profile.ts`.
- **Ajouter une expérience** : nouveau bloc dans `src/data/timeline.ts` (du plus récent au plus ancien).
- **Ajouter une compétence** : nouvelle ligne dans `items` dans `src/data/skills.ts`.
- **Changer une couleur** : variables en haut de `src/index.css` (`[data-theme="dark"]` et `[data-theme="light"]`).
- **Nouvelle commande du terminal** : `src/data/shell.tsx`.

## Fonctionnalités

| | |
|---|---|
| Écran de démarrage | Boot façon terminal, une fois par visite, passable au clic ou au clavier |
| Hero | Nom révélé lettre par lettre, effet glitch, rôle tapé, terminal PowerShell animé, sphère 3D qui suit la souris |
| Interactions | Curseur personnalisé, boutons magnétiques, cartes inclinables avec halo, barre de progression du scroll |
| Navigation | Menu qui se cache en descendant, indicateur de la section active, menu plein écran sur mobile |
| Projets | Cartes 3D, vignette qui zoome, fenêtre de détail avec transition partagée |
| Impact | Schéma réseau animé (horizontal sur ordinateur, vertical sur mobile), comparatif avant / après |
| Parcours | Timeline qui se trace au fil du scroll |
| Contact | Formulaire à labels flottants, bouton Envoyer → Envoi… → Envoyé, envoi direct via FormSubmit, liens Gmail / Outlook en secours |
| Thème | Sombre / clair avec transition circulaire |
| Langue | FR / EN, détection automatique, lien direct `?lang=en` |
| Accessibilité | Navigation clavier, lien « aller au contenu », ARIA, `prefers-reduced-motion` respecté (animations coupées) |
| Labo mot de passe | Testeur de robustesse (temps pour casser, règles CIS), calcul 100 % local |
| Easter eggs | Mini-CTF en 4 étapes (indice : ouvrez la console), Konami code, commandes `nmap`, `ping`, `ctf` |
| Performance | Lighthouse 98 mobile / 100 ordinateur, 3D jamais téléchargée sur mobile, animations limitées à transform / opacity |

## Contact

- LinkedIn : https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9
- GitHub : https://github.com/kevinperstner16-ui
