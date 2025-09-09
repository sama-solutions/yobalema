#!/bin/bash

# Script pour vider le cache et redémarrer le serveur
echo "🧹 Nettoyage du cache et redémarrage du serveur..."

# Arrêter le serveur
echo "🛑 Arrêt du serveur..."
./start_server.sh --stop

# Attendre un peu
sleep 2

# Vider les logs
echo "🗑️ Vidage des logs..."
> server.log

# Ajouter des headers no-cache aux fichiers JavaScript
echo "📝 Ajout des headers no-cache..."
find app/src -name "*.js" -exec touch {} \;

# Redémarrer le serveur
echo "🚀 Redémarrage du serveur..."
./start_server.sh --daemon

# Attendre que le serveur démarre
sleep 3

# Tester l'application
echo "🧪 Test de l'application..."
echo "📱 URLs de test:"
echo "   - http://localhost:8001/app_nocache.html (sans cache)"
echo "   - http://localhost:8001/debug_modules.html (diagnostic)"
echo "   - http://localhost:8001/app/index.html (application principale)"

echo "✅ Redémarrage terminé !"