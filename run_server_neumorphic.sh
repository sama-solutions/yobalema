#!/bin/bash

# Script pour lancer Yobaléma PWA avec thème neumorphique sur le port 8001
# Utilisation: ./run_server_neumorphic.sh

PORT=8001
HOST="0.0.0.0"
DIR="/home/grand-as/psagsn/custom_addons/yobalema"

echo "🎨 Démarrage de Yobaléma PWA avec thème neumorphique..."
echo "📍 Répertoire: $DIR"
echo "🌐 Adresse: http://$HOST:$PORT"
echo "🎯 Version: Neumorphic Theme v1.3"
echo ""

# Vérifier si le port est déjà utilisé
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Le port $PORT est déjà utilisé."
    echo "🔍 Processus utilisant le port $PORT:"
    lsof -Pi :$PORT -sTCP:LISTEN
    echo ""
    echo "💡 Voulez-vous arrêter le processus existant ? (y/N)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        echo "🛑 Arrêt du processus existant..."
        lsof -ti:$PORT | xargs kill -9
        sleep 2
    else
        echo "❌ Abandon du démarrage."
        exit 1
    fi
fi

# Créer le fichier de log
LOG_FILE="server_neumorphic.log"
echo "📝 Logs sauvegardés dans: $LOG_FILE"

# Démarrer le serveur
echo "🚀 Démarrage du serveur HTTP Python..."
echo "⏰ $(date): Démarrage du serveur neumorphic sur le port $PORT" > "$LOG_FILE"

# Lancer le serveur en arrière-plan et capturer le PID
python3 -m http.server $PORT --bind $HOST --directory "$DIR" >> "$LOG_FILE" 2>&1 &
SERVER_PID=$!

# Sauvegarder le PID
echo $SERVER_PID > server_neumorphic.pid
echo "🆔 PID du serveur: $SERVER_PID"

# Attendre que le serveur démarre
sleep 2

# Vérifier si le serveur fonctionne
if kill -0 $SERVER_PID 2>/dev/null; then
    echo "✅ Serveur démarré avec succès!"
    echo ""
    echo "🌐 Accès à l'application:"
    echo "   • Local:    http://localhost:$PORT/app/index.html"
    echo "   • Réseau:   http://$(hostname -I | awk '{print $1}'):$PORT/app/index.html"
    echo "   • IP:       http://192.168.1.110:$PORT/app/index.html"
    echo ""
    echo "🎨 Fonctionnalités neumorphiques:"
    echo "   • Thème clair/sombre automatique"
    echo "   • Design neumorphique moderne"
    echo "   • Sélecteur de thème intégré"
    echo "   • Animations fluides"
    echo ""
    echo "🔧 Commandes utiles:"
    echo "   • Arrêter: kill $SERVER_PID"
    echo "   • Logs:   tail -f $LOG_FILE"
    echo "   • Status: ps -p $SERVER_PID"
    echo ""
    echo "📱 Testez les fonctionnalités:"
    echo "   1. Sélecteur de thème (coin supérieur droit)"
    echo "   2. Mode sombre/clair"
    echo "   3. Basculement neumorphique"
    echo "   4. Responsive design"
    echo ""
    echo "🎯 Appuyez sur Ctrl+C pour arrêter le serveur"
    echo "📊 Monitoring en cours..."
    
    # Fonction de nettoyage
    cleanup() {
        echo ""
        echo "🛑 Arrêt du serveur neumorphic..."
        kill $SERVER_PID 2>/dev/null
        echo "⏰ $(date): Arrêt du serveur neumorphic" >> "$LOG_FILE"
        echo "✅ Serveur arrêté proprement."
        exit 0
    }
    
    # Capturer Ctrl+C
    trap cleanup SIGINT SIGTERM
    
    # Boucle de monitoring
    while kill -0 $SERVER_PID 2>/dev/null; do
        sleep 5
    done
    
    echo "❌ Le serveur s'est arrêté de manière inattendue."
    echo "📋 Vérifiez les logs: $LOG_FILE"
else
    echo "❌ Échec du démarrage du serveur!"
    echo "📋 Vérifiez les logs: $LOG_FILE"
    exit 1
fi