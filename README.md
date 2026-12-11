# Portfolio · Kévin Perstner

Portfolio personnel d'étudiant en Bachelor Informatique à **Epitech Nancy**, orienté **cybersécurité**.

**Site en ligne : https://kevinperstner16-ui.github.io/portofolio-kevin/**
English version: https://kevinperstner16-ui.github.io/portofolio-kevin/?lang=en

![Aperçu du portfolio](og-image.png)

## Projet mis en avant

**Durcissement Windows 11 selon le CIS Benchmark** : script PowerShell (96 fonctions, 16 domaines)
qui applique automatiquement les recommandations CIS sur un poste de travail. Réalisé pendant
mon stage au service cybersécurité de **Dalkia (Groupe EDF)** et déployé à la
**Direction Régionale Grand Est**.

## Fonctionnalités du site

| Fonctionnalité | Détail |
|---|---|
| Écran de démarrage | Séquence de boot animée façon terminal (une fois par visite, passable au clic) |
| Terminal animé | Rejoue l'exécution du script CIS dans une fenêtre PowerShell |
| Schéma réseau | Animation SVG du déploiement du script sur un parc de postes |
| Avant / après | Interrupteur et jauge montrant les contrôles de sécurité appliqués |
| Terminal interactif | Commandes `help`, `whoami`, `cis`, `scan`, `projets`, `contact`, `lang`, `matrix`… |
| Bilingue FR / EN | Bouton dans le menu, détection de la langue du navigateur, lien `?lang=en` |
| Page 404 | Page d'erreur personnalisée dans le même style |
| Partage | Image d'aperçu Open Graph, balises SEO, données structurées schema.org, sitemap |
| Accessibilité | Lien « aller au contenu », focus clavier visible, animations coupées si l'utilisateur le demande (`prefers-reduced-motion`) |
| Responsive | Ordinateur, tablette et mobile |

## Technologies

- HTML5, CSS3 (variables, grid, animations), JavaScript sans framework ni dépendance
- Canvas 2D (fond animé, effet Matrix) et SVG (schéma réseau, jauge)
- Hébergement : GitHub Pages

## Structure

```
.
├── index.html     # page principale (contenu en français + marqueurs de traduction)
├── script.css     # styles et animations
├── script.js      # interactions, animations, traduction anglaise, terminal
├── 404.html       # page d'erreur personnalisée
├── og-image.png   # image d'aperçu pour les réseaux sociaux
└── sitemap.xml    # plan du site pour les moteurs de recherche
```

## Lancer en local

Aucune installation nécessaire : ouvrir `index.html` dans un navigateur.

Ou avec un petit serveur local :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Contact

- LinkedIn : [kévin-perstner](https://www.linkedin.com/in/k%C3%A9vin-perstner-67aa863b9)
- GitHub : [kevinperstner16-ui](https://github.com/kevinperstner16-ui)
