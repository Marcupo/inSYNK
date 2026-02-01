# inSYNK - Site officiel

Ce dépôt héberge le code source du site vitrine du crew [**inSYNK**](https://insynk.ch/fr). Une application moderne, performante et accessible, conçue pour offrir une expérience utilisateur fluide tout en garantissant une maintenabilité optimale.

L'application est construite sur **React 19** et **TypeScript 5.9**, propulsée par **Vite 7** et exportée statiquement via `vite-react-ssg` pour un rendu ultra-rapide et un SEO optimisé.

## Sommaire

1. [Aperçu technique](#aperçu-technique)
2. [Fonctionnalités clés](#fonctionnalités-clés)
3. [Installation](#installation)
4. [Scripts NPM](#scripts-npm)
5. [Tests et Qualité](#tests-et-qualité)
6. [Démarrage et Build](#démarrage-et-build)
7. [Architecture du projet](#architecture-du-projet)
8. [Pipeline de données](#pipeline-de-données)
9. [Déploiement](#déploiement)

## Aperçu technique

Une stack à la pointe pour 2025 :

- **Core**: React 19.2 (avec React Compiler activé via `@vitejs/plugin-react`).
- **Build & Dev**: Vite 7.2 pour une DX instantanée et `vite-react-ssg` pour le Static Site Generation.
- **Langage**: TypeScript 5.9 en mode strict.
- **Styles**: Tailwind CSS 4.1 (via le plugin Vite officiel) avec support natif du Dark Mode.
- **Internationalisation**: Stack `i18next` complète (détection, chargement lazy, SEO `hreflang`).
- **Architecture**: Approche basée sur les Hooks personnalisés pour une séparation stricte UI/Logique.
- **Tests**: Vitest 4 pour les tests unitaires/intégration et Playwright 1.57 pour le E2E.

## Fonctionnalités clés

- **Performance First**: Score Lighthouse optimisé, assets WebP, minification agressive (Terser), et préchargement des routes critiques.
- **Composants Optimisés**: Intégration YouTube respectueuse de la vie privée (`YouTubeLite`) et widgets sociaux chargés à la demande (`RecentSocials`).
- **SEO & Social**: Métadonnées dynamiques, JSON-LD (Schemas `DanceGroup`, `Event`), Sitemap XML automatique, et robots.txt géré.
- **PWA Offline-ready**: Service Worker via `vite-plugin-pwa`, installation possible sur mobile/desktop, et mise à jour automatique du contenu.
- **Contenu Dynamique**: Pipeline d'ingestion depuis Google Sheets (SheetDB) pour permettre aux non-techs de mettre à jour l'agenda et l'équipe.
- **Architecture Robuste**: Séparation claire (Data/UI/Logic), typage fort, et configuration CI/CD prête.

## Installation

Prérequis : **Node.js 20+** recommandé.
Le gestionnaire de paquets de référence pour ce projet est **npm**.

```bash
# Installation des dépendances
npm install
```

## Scripts NPM

Les commandes essentielles pour le cycle de vie du projet :

| Commande | Description |
| :--- | :--- |
| `npm run dev` | Lance le serveur de développement (HMR, port 3000). |
| `npm run build` | Compile le projet en site statique (SSG) dans le dossier `dist/`. |
| `npm run preview` | Prévisualise le build de production localement. |
| `npm test` | Lance l'ensemble des tests unitaires (Vitest). |
| `npm run test:ui` | Interface graphique pour explorer et lancer les tests unitaires. |
| `npm run test:e2e` | Exécute les tests de bout en bout avec Playwright. |
| `npm run test:coverage` | Génère un rapport de couverture de code. |
| `npm run typecheck` | Vérifie la cohérence des types TypeScript (sans émission). |
| `npm run lint` | Analyse et corrige les problèmes de style (ESLint). |
| `npm run format` | Formate l'ensemble du code avec Prettier. |
| `npm run update-data` | Synchronise les données distantes (SheetDB) et optimise les images. |
| `npm run test:all` | Lance la suite complète de validation (Types, Lint, Tests, Build). |

## Tests et Qualité

La qualité du code est assurée par plusieurs niveaux de vérification :

### Tests Unitaires & Intégration (Vitest)
Situés dans `tests/unit`. Ils valident la logique métier, les utilitaires et les composants isolés.
```bash
npm test
```

### Tests End-to-End (Playwright)
Situés dans `tests/e2e`. Ils simulent des parcours utilisateurs réels sur différents navigateurs pour garantir que l'application fonctionne comme prévu en production.
```bash
npm run test:e2e
```

### Analyse Statique
Le projet utilise ESLint et Prettier. Il est recommandé de configurer votre IDE pour formater à la sauvegarde.
```bash
npm run typecheck && npm run lint
```

## Démarrage et Build

```bash
npm run dev       # http://localhost:3000
npm run build     # Génère /dist
npm run preview   # Test du build en local
```

> **Note**: Les ports sont fixés à 3000 pour assurer la cohérence entre les environnements.

## Architecture du projet

```
.
├── public/                 # Assets statiques (favicons, robots.txt, manifests)
├── src/
│   ├── components/         # Composants React (UI, Layout, SEO)
│   ├── context/            # Contextes React (Thème, etc.)
│   ├── data/               # Données JSON (générées par update-data.js)
│   ├── helpers/            # Fonctions utilitaires et logique pure
│   ├── hooks/              # Hooks personnalisés (Logique métier réutilisable)
│   ├── pages/              # Pages de l'application
│   ├── i18n.ts             # Configuration i18next
│   └── main.tsx            # Point d'entrée
├── tests/
│   ├── unit/               # Tests Vitest
│   └── e2e/                # Tests Playwright
├── update-data.js          # Script Node.js pour l'ingestion de données
├── vite.config.mts         # Config Vite (Plugins, Alias, Build)
└── package.json
```

## Pipeline de données

Le contenu (Membres, Événements) est géré via un Google Sheet externe pour faciliter l'administration.
Le script `update-data.js` :
1. Fetch les données via l'API SheetDB.
2. Télécharge et convertit les images en WebP via `cwebp`.
3. Génère les fichiers JSON typés dans `src/data/`.

Pour mettre à jour :
```bash
# Nécessite BEARER_TOKEN dans .env et cwebp installé
npm run update-data
```

## Déploiement

Le projet est conçu pour être hébergé sur n'importe quel serveur statique (Vercel, Netlify, GitHub Pages, S3...).

1. Exécuter `npm run build`.
2. Déployer le contenu du dossier `dist/`.

Le routing est géré côté client mais pré-rendu en HTML pour chaque route (SSG), assurant une compatibilité parfaite sans configuration serveur complexe (hormis la redirection 404 si nécessaire).

---

**inSYNK** - *Connect through movement.*
