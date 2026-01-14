# Genshin Data Explorer

Mini wiki Genshin Impact avec front-end React/TypeScript (Vite + Tailwind) et API Node/Express + MySQL. L’application propose la navigation par onglets (personnages, armes, artéfacts, carte) et des filtres/chercheurs pour trouver rapidement les ressources.

## Fonctionnalités
- Catalogue personnages avec filtres (élément, arme, région, rareté) et fiche détaillée modale.
- Catalogue armes avec filtres (type, rareté), images dynamiques et fiche modale.
- Catalogue artéfacts regroupés par set, aperçu des bonus 2p/4p et modal par pièce.
- Suggestions aléatoires sur la page d’accueil pour découvrir du contenu.
- Carte interactive pointant vers une ressource externe configurable.
- API Express qui sert les données MySQL et les images statiques.

## Stack technique
- Front : React 18 + TypeScript, Vite, TailwindCSS, lucide-react.
- Back : Node 20+/Express, MySQL (mysql2), CORS, dotenv.
- Données : SQL de seed dans `backend/migrations/` et images dans `backend/images/`.

## Structure du dépôt
- Front : `src/` (pages dans `components/`, hooks, utils), entrée `src/App.tsx`.
- Back : `backend/index.js` (Express), `backend/db.js` (pool MySQL), routes dans `backend/routes/` et contrôleurs associés.
- Assets : `backend/images/{characters,weapons,artifacts}/`, exposés via `/images/...` côté API.
- SQL : scripts de création et de seed dans `backend/migrations/`.

## Prérequis
- Node.js ≥ 18 (recommandé 20+).
- MySQL ≥ 8 ou compatible.
- npm (ou pnpm/yarn si vous préférez, adapter les commandes).

## Configuration backend
Créer `backend/.env` (adapter selon votre instance MySQL) :

```env
PORT=4000
BIND_HOST=0.0.0.0
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=motdepasse
DB_NAME=genshin
```

## Installation & lancement 
1) Backend
- `cd backend`
- `npm install`
- Importer les scripts SQL de `backend/migrations/` dans votre base `genshin` (ordre : `20251024123916_create_genshin_wiki_schema.mysql.sql`, puis les fichiers de données).
- `npm run dev` (nodemon) ou `npm start` pour lancer l’API : http://localhost:4000

2) Frontend
- À la racine du dépôt : `npm install`
- `npm run dev` puis ouvrir l’URL Vite indiquée (ex. http://localhost:5173). Le front consomme l’API sur `http://localhost:4000/api` par défaut (via le même hôte/port si vous servez en proxy ou CORS).



## API Express (aperçu)
- `GET /api/characters` — filtres supportés : `element`, `weapon_type`, `region`, `rarity`.
- `GET /api/weapons` — filtres : `type`, `rarity`.
- `GET /api/artifacts` — filtres : `piece_type`, éventuellement `set_name` côté front.
- `GET /api/map_markers` — points pour la carte (si base peuplée).
- Images : `/images/characters/*`, `/images/weapons/*`, `/images/artifacts/*` exposent les fichiers de `backend/images/`.

## Notes sur les données et images
- Les composants front cherchent les images via l’API statique ou des chemins `/images/...`. Assurez-vous que les fichiers (PNG/JPG) existent dans `backend/images/` et que le backend tourne pour les servir.
- Si vous changez l’URL de carte externe, modifiez `EXTERNAL_MAP_URL` dans `src/components/InteractiveMap.tsx`.

## Crédits
Leo Developper Backend
Djibril Stephen Alexandre Frontend
Projet étudiant (Design Responsif & Performance) — exploration des données Genshin Impact à titre non officiel.
