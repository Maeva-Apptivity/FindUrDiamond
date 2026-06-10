# FindUrDiamond

![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=flat&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat&logo=sass&logoColor=white)

Application Angular permettant de découvrir et de choisir sa pierre précieuse idéale selon ses envies, son budget et l'occasion.

---

## À propos

**FindUrDiamond** est une Single Page Application (SPA) développée avec Angular 19.  
Elle présente un catalogue de 6 pierres précieuses (Aquamarine, Taaffeite, Ruby, Sapphire, Diamond, Moissanite) avec leurs descriptions, leurs symboliques et leurs fourchettes de prix.  
L'utilisateur peut rechercher une pierre, filtrer par budget ou par occasion, puis consulter sa fiche détaillée.

---

## Fonctionnalités

- Affichage d'un catalogue de pierres précieuses sous forme de cartes
- Recherche en temps réel par nom de pierre
- Filtrage par budget (Accessible / Intermédiaire / Premium)
- Filtrage par occasion (Fiançailles, Mariage, Saint-Valentin, Anniversaire, Cadeau)
- Navigation vers une page de détail pour chaque pierre
- Affichage de la dureté Mohs, de la symbolique et de la fourchette de prix

---

## Architecture

Ce projet suit le **pattern Smart / UI (Container / Presentational)** :

```
src/app/
├── components/
│   ├── smart/              → Composants intelligents (logique, état, données)
│   │   ├── diamond-list-page/     (page principale, gestion des filtres)
│   │   ├── diamond-detail-page/   (page de détail d'une pierre)
│   │   └── diamond-side-bar/      (panneau de filtres)
│   └── ui/                 → Composants de présentation (affichage uniquement)
│       ├── header/
│       ├── footer/
│       ├── diamond-card/          (carte d'une pierre)
│       ├── diamond-list/          (liste de cartes)
│       └── diamond-search-bar/    (barre de recherche)
├── models/
│   └── diamond.models.ts          (interfaces TypeScript)
└── services/
    └── diamond.service.ts         (source de données centralisée)
```

Les composants **Smart** s'occupent de la logique et transmettent les données aux composants **UI** via des `@Input()`.  
Les composants **UI** se contentent d'afficher les données — ils ne contiennent aucune logique métier.

---

## Technologies utilisées

| Technologie | Rôle |
|---|---|
| Angular 19 | Framework principal |
| TypeScript 5.7 | Typage statique |
| Angular Signals | Gestion d'état réactive |
| Standalone Components | Architecture sans NgModule |
| Angular Router | Navigation entre les pages |
| SCSS | Styles des composants |
| Karma + Jasmine | Tests unitaires |

---

## Installation & Lancement

### Prérequis

- Node.js (version recommandée : 18+)
- Angular CLI : `npm install -g @angular/cli`

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/ton-username/FindUrDiamond.git

# 2. Aller dans le dossier
cd FindUrDiamond

# 3. Installer les dépendances
npm install

# 4. Lancer le serveur de développement
ng serve
```

L'application est accessible sur : **http://localhost:4200**

---

## Catalogue de pierres

| Pierre | Couleur | Dureté Mohs | Prix indicatif | Occasion |
|---|---|---|---|---|
| Aquamarine | Bleu-vert | 7 | 500 $ – 5 000 $ | Anniversaire |
| Taaffeite | Lavande | 8 | 1 500 $ – 25 000 $ | Cadeau |
| Ruby | Rouge | 9 | 10 000 $ – 15 000 $ | Saint-Valentin |
| Sapphire | Bleu profond | 9 | 4 000 $ – 6 000 $ | Mariage |
| Diamond | Blanc / Transparent | 10 | 15 000 $ – 30 000 $ | Fiançailles |
| Moissanite | Blanc brillant | 10 | 500 $ – 2 000 $ | Fiançailles |

---

## Améliorations futures

- [ ] Connexion à une API REST (backend Node.js / MongoDB)
- [ ] Ajout d'un système de favoris (localStorage)
- [ ] Tri par prix croissant / décroissant
- [ ] Design responsive mobile
- [ ] Déploiement sur GitHub Pages

---

## Lancer les tests

```bash
ng test
```
