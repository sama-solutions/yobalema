#!/bin/bash

# Script de démarrage automatique pour Yobaléma
# Usage: ./start_server.sh [port] [--dev|--prod]

set -e

# Configuration par défaut
DEFAULT_PORT=8001
DEFAULT_MODE="dev"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_FILE="$PROJECT_DIR/server.log"
PID_FILE="$PROJECT_DIR/server.pid"

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction de logging
log() {
    local level=$1
    shift
    local message="$@"
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    
    case $level in
        "INFO")
            echo -e "${BLUE}[INFO]${NC} $timestamp - $message"
            ;;
        "SUCCESS")
            echo -e "${GREEN}[SUCCESS]${NC} $timestamp - $message"
            ;;
        "WARNING")
            echo -e "${YELLOW}[WARNING]${NC} $timestamp - $message"
            ;;
        "ERROR")
            echo -e "${RED}[ERROR]${NC} $timestamp - $message"
            ;;
    esac
}

# Fonction d'aide
show_help() {
    cat << EOF
🚀 Script de démarrage Yobaléma

Usage: $0 [OPTIONS]

OPTIONS:
    -p, --port PORT     Port du serveur (défaut: $DEFAULT_PORT)
    -m, --mode MODE     Mode: dev|prod (défaut: $DEFAULT_MODE)
    -d, --daemon        Lancer en arrière-plan
    -s, --stop          Arrêter le serveur
    -r, --restart       Redémarrer le serveur
    -l, --logs          Afficher les logs
    --status            Afficher le statut
    --fix               Corriger les problèmes courants
    -h, --help          Afficher cette aide

EXEMPLES:
    $0                  # Démarrer sur le port $DEFAULT_PORT
    $0 -p 3000          # Démarrer sur le port 3000
    $0 --daemon         # Démarrer en arrière-plan
    $0 --stop           # Arrêter le serveur
    $0 --restart        # Redémarrer le serveur
    $0 --fix            # Corriger les problèmes et démarrer

EOF
}

# Vérifier si le serveur est en cours d'exécution
is_server_running() {
    if [ -f "$PID_FILE" ]; then
        local pid=$(cat "$PID_FILE")
        if ps -p "$pid" > /dev/null 2>&1; then
            return 0
        else
            rm -f "$PID_FILE"
            return 1
        fi
    fi
    return 1
}

# Arrêter le serveur
stop_server() {
    log "INFO" "🛑 Arrêt du serveur..."
    
    if is_server_running; then
        local pid=$(cat "$PID_FILE")
        kill "$pid" 2>/dev/null || true
        
        # Attendre que le processus se termine
        local count=0
        while ps -p "$pid" > /dev/null 2>&1 && [ $count -lt 10 ]; do
            sleep 1
            count=$((count + 1))
        done
        
        if ps -p "$pid" > /dev/null 2>&1; then
            log "WARNING" "Arrêt forcé du processus $pid"
            kill -9 "$pid" 2>/dev/null || true
        fi
        
        rm -f "$PID_FILE"
        log "SUCCESS" "✅ Serveur arrêté"
    else
        log "INFO" "Aucun serveur en cours d'exécution"
    fi
    
    # Arrêter tous les serveurs Python sur les ports courants
    pkill -f "python.*http.server.*(8000|8001)" 2>/dev/null || true
}

# Vérifier les prérequis
check_prerequisites() {
    log "INFO" "🔍 Vérification des prérequis..."
    
    # Vérifier Python
    if ! command -v python3 &> /dev/null; then
        log "ERROR" "Python 3 n'est pas installé"
        exit 1
    fi
    
    # Vérifier la structure du projet
    local required_files=(
        "app/index.html"
        "app/src/styles/production.css"
        "app/src/styles/neumorphic.css"
        "app/src/services/theme.js"
    )
    
    for file in "${required_files[@]}"; do
        if [ ! -f "$file" ]; then
            log "ERROR" "Fichier manquant: $file"
            log "INFO" "💡 Utilisez --fix pour corriger automatiquement"
            exit 1
        fi
    done
    
    log "SUCCESS" "✅ Prérequis vérifiés"
}

# Corriger les problèmes courants
fix_issues() {
    log "INFO" "🔧 Correction des problèmes courants..."
    
    if [ -f "fix_common_issues.js" ] && command -v node &> /dev/null; then
        node fix_common_issues.js --fix-all
    else
        log "WARNING" "Script de correction non disponible, correction manuelle..."
        
        # Créer les répertoires manquants
        mkdir -p app/src/{styles,services,components,pages}
        mkdir -p app/public/icons
        
        # Vérifier et créer les fichiers CSS de base
        if [ ! -f "app/src/styles/production.css" ]; then
            log "INFO" "Création du CSS de production..."
            cat > "app/src/styles/production.css" << 'EOF'
/* CSS de production Yobaléma */
:root {
  --primary: #FF7A00;
  --secondary: #005B7F;
}
.flex { display: flex; }
.w-full { width: 100%; }
.p-4 { padding: 1rem; }
.text-center { text-align: center; }
.text-primary { color: var(--primary); }
EOF
        fi
    fi
    
    log "SUCCESS" "✅ Problèmes corrigés"
}

# Démarrer le serveur
start_server() {
    local port=$1
    local mode=$2
    local daemon=$3
    
    log "INFO" "🚀 Démarrage du serveur Yobaléma..."
    log "INFO" "   Port: $port"
    log "INFO" "   Mode: $mode"
    log "INFO" "   Répertoire: $PROJECT_DIR"
    
    # Arrêter le serveur existant
    stop_server
    
    # Vérifier que le port est libre
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        log "ERROR" "Le port $port est déjà utilisé"
        exit 1
    fi
    
    # Commande de démarrage
    local cmd="python3 -m http.server $port --bind 0.0.0.0 --directory ."
    
    if [ "$daemon" = true ]; then
        # Démarrage en arrière-plan
        nohup $cmd > "$LOG_FILE" 2>&1 &
        local pid=$!
        echo $pid > "$PID_FILE"
        
        # Vérifier que le serveur a démarré
        sleep 2
        if ps -p "$pid" > /dev/null 2>&1; then
            log "SUCCESS" "✅ Serveur démarré en arrière-plan (PID: $pid)"
            log "INFO" "📱 Application disponible sur:"
            log "INFO" "   - http://localhost:$port/app/index.html"
            log "INFO" "   - http://192.168.1.110:$port/app/index.html"
            log "INFO" "📋 Pages de test:"
            log "INFO" "   - http://localhost:$port/test_production_ready.html"
            log "INFO" "   - http://localhost:$port/diagnostic.html"
            log "INFO" "📄 Logs: tail -f $LOG_FILE"
        else
            log "ERROR" "Échec du démarrage du serveur"
            rm -f "$PID_FILE"
            exit 1
        fi
    else
        # Démarrage en premier plan
        log "INFO" "📱 Application disponible sur:"
        log "INFO" "   - http://localhost:$port/app/index.html"
        log "INFO" "   - http://192.168.1.110:$port/app/index.html"
        log "INFO" "🛑 Appuyez sur Ctrl+C pour arrêter"
        
        trap 'log "INFO" "Arrêt du serveur..."; exit 0' INT TERM
        exec $cmd
    fi
}

# Afficher le statut
show_status() {
    log "INFO" "📊 Statut du serveur Yobaléma"
    
    if is_server_running; then
        local pid=$(cat "$PID_FILE")
        log "SUCCESS" "✅ Serveur en cours d'exécution (PID: $pid)"
        
        # Trouver le port
        local port=$(lsof -Pan -p $pid -i | grep LISTEN | awk '{print $9}' | cut -d: -f2 | head -1)
        if [ -n "$port" ]; then
            log "INFO" "   Port: $port"
            log "INFO" "   URL: http://localhost:$port/app/index.html"
        fi
        
        # Statistiques
        local uptime=$(ps -o etime= -p $pid | tr -d ' ')
        log "INFO" "   Uptime: $uptime"
        
        local memory=$(ps -o rss= -p $pid | tr -d ' ')
        if [ -n "$memory" ]; then
            log "INFO" "   Mémoire: ${memory}KB"
        fi
    else
        log "WARNING" "❌ Aucun serveur en cours d'exécution"
    fi
}

# Afficher les logs
show_logs() {
    if [ -f "$LOG_FILE" ]; then
        log "INFO" "📄 Logs du serveur (dernières 50 lignes):"
        echo "----------------------------------------"
        tail -n 50 "$LOG_FILE"
        echo "----------------------------------------"
        log "INFO" "💡 Utilisez 'tail -f $LOG_FILE' pour suivre en temps réel"
    else
        log "WARNING" "Aucun fichier de log trouvé"
    fi
}

# Analyse des arguments
PORT=$DEFAULT_PORT
MODE=$DEFAULT_MODE
DAEMON=false
ACTION="start"

while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--port)
            PORT="$2"
            shift 2
            ;;
        -m|--mode)
            MODE="$2"
            shift 2
            ;;
        -d|--daemon)
            DAEMON=true
            shift
            ;;
        -s|--stop)
            ACTION="stop"
            shift
            ;;
        -r|--restart)
            ACTION="restart"
            shift
            ;;
        -l|--logs)
            ACTION="logs"
            shift
            ;;
        --status)
            ACTION="status"
            shift
            ;;
        --fix)
            ACTION="fix"
            shift
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        *)
            if [[ $1 =~ ^[0-9]+$ ]]; then
                PORT=$1
            else
                log "ERROR" "Option inconnue: $1"
                show_help
                exit 1
            fi
            shift
            ;;
    esac
done

# Exécution de l'action
case $ACTION in
    "start")
        check_prerequisites
        start_server "$PORT" "$MODE" "$DAEMON"
        ;;
    "stop")
        stop_server
        ;;
    "restart")
        stop_server
        sleep 1
        check_prerequisites
        start_server "$PORT" "$MODE" "$DAEMON"
        ;;
    "status")
        show_status
        ;;
    "logs")
        show_logs
        ;;
    "fix")
        fix_issues
        check_prerequisites
        start_server "$PORT" "$MODE" "$DAEMON"
        ;;
    *)
        log "ERROR" "Action inconnue: $ACTION"
        show_help
        exit 1
        ;;
esac