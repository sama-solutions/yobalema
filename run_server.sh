#!/usr/bin/env bash
set -euo pipefail

PORT=${PORT:-8000}
HOST=0.0.0.0

# Détecter l'IP locale (LAN). Fallback sur localhost.
LAN_IP=$(hostname -I 2>/dev/null | awk '{print $1}')
if [[ -z "${LAN_IP:-}" ]]; then
  # Autre méthode
  LAN_IP=$(ip route get 1.1.1.1 2>/dev/null | awk 'NR==1 {print $7}')
fi
if [[ -z "${LAN_IP:-}" ]]; then
  LAN_IP="127.0.0.1"
fi

APP_URL="http://${LAN_IP}:${PORT}/app/index.html"
HOSTNAME_URL="http://$(hostname -s).local:${PORT}/app/index.html"

cat <<EOF
Yobaléma dev server
-------------------
URL (IP LAN)      : ${APP_URL}
URL (mDNS/hostname): ${HOSTNAME_URL}

Astuce:
- Si votre IP change, relancez ce script: il détecte l'IP actuelle.
- Sur macOS/Linux, l'URL hostname fonctionne souvent via mDNS (.local).
- Sur Windows, utilisez l'URL IP.

Appuyez sur Ctrl+C pour arrêter le serveur.
EOF

# Lancer un serveur HTTP depuis la racine du dépôt pour conserver les chemins /app/...
exec python3 -m http.server "${PORT}" --bind "${HOST}" --directory "/home/grand-as/psagsn/custom_addons/yobalema"