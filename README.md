# Yobaléma PWA (prototype structuré)

## Lancer localement
Option A — Script auto (IP dynamique gérée)
1. Exécutez le script: `./run_server.sh` (ou `PORT=8080 ./run_server.sh`)
2. Ouvrez l’URL affichée (ex: `http://192.168.x.x:8000/app/index.html`). Si l’IP change, relancez le script.

Option B — VS Code Live Server
1. Ouvrir `app/index.html` avec Live Server.
2. Aller sur `#/results` (par défaut) pour l'écran des résultats.

## Structure
- app/
  - index.html (intègre Tailwind via CDN + mount de l'app)
  - manifest.webmanifest (PWA)
  - public/
    - icons/ (placez icon-192.png, icon-512.png)
  - src/
    - main.js (mini-router + SW registration)
    - sw.js (service worker cache statique)
    - pages/
      - search-results.js (écran 2, basé sur tdr.txt)
    - components/
      - trip-card.js (carte réutilisable)
    - services/
      - (à venir: appels API, stockage, etc.)

## Prochaines étapes
- Ajouter l'écran 1 (Recherche) et 3 (Détails) comme dans le tdr.
- Remplacer les données mock par une API.
- Ajouter une vraie toolchain (Vite + React/Vue + TypeScript) si souhaité.
- Ajouter ESLint/Prettier/Husky pour qualité de code.