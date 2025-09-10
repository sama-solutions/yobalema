#!/bin/bash

# Script de déploiement automatique pour Yobaléma PWA
# Usage: ./deploy.sh [environment] [version]

set -e

# Configuration
ENVIRONMENT=${1:-production}
VERSION=${2:-latest}
PROJECT_NAME="yobalema"
DOCKER_REGISTRY="registry.digitalocean.com/yobalema"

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

# Vérification des prérequis
check_prerequisites() {
    log "INFO" "🔍 Vérification des prérequis..."
    
    # Docker
    if ! command -v docker &> /dev/null; then
        log "ERROR" "Docker n'est pas installé"
        exit 1
    fi
    
    # Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        log "ERROR" "Docker Compose n'est pas installé"
        exit 1
    fi
    
    # Variables d'environnement
    if [ ! -f ".env.${ENVIRONMENT}" ]; then
        log "ERROR" "Fichier .env.${ENVIRONMENT} manquant"
        exit 1
    fi
    
    log "SUCCESS" "✅ Prérequis vérifiés"
}

# Backup de la base de données
backup_database() {
    log "INFO" "💾 Sauvegarde de la base de données..."
    
    local backup_file="backup/yobalema-$(date +%Y%m%d_%H%M%S).sql"
    mkdir -p backup
    
    # Charger les variables d'environnement
    source .env.${ENVIRONMENT}
    
    # Créer le backup
    docker-compose -f docker-compose.${ENVIRONMENT}.yml exec -T postgres \
        pg_dump -U ${DB_USER} ${DB_NAME} > ${backup_file}
    
    # Compresser
    gzip ${backup_file}
    
    log "SUCCESS" "✅ Backup créé: ${backup_file}.gz"
}

# Build des images Docker
build_images() {
    log "INFO" "🔨 Construction des images Docker..."
    
    # Frontend
    log "INFO" "Construction de l'image frontend..."
    docker build -t ${DOCKER_REGISTRY}/frontend:${VERSION} -f Dockerfile.frontend .
    
    # Backend (si le dossier api existe)
    if [ -d "api" ]; then
        log "INFO" "Construction de l'image backend..."
        docker build -t ${DOCKER_REGISTRY}/backend:${VERSION} ./api
    fi
    
    log "SUCCESS" "✅ Images construites"
}

# Push vers le registry
push_images() {
    log "INFO" "📤 Push des images vers le registry..."
    
    # Login au registry Digital Ocean
    doctl registry login
    
    # Push frontend
    docker push ${DOCKER_REGISTRY}/frontend:${VERSION}
    
    # Push backend
    if [ -d "api" ]; then
        docker push ${DOCKER_REGISTRY}/backend:${VERSION}
    fi
    
    log "SUCCESS" "✅ Images pushées"
}

# Déploiement
deploy() {
    log "INFO" "🚀 Déploiement en cours..."
    
    # Charger les variables d'environnement
    export $(cat .env.${ENVIRONMENT} | xargs)
    
    # Arrêter les services existants
    log "INFO" "Arrêt des services existants..."
    docker-compose -f docker-compose.${ENVIRONMENT}.yml down
    
    # Pull des nouvelles images
    log "INFO" "Récupération des nouvelles images..."
    docker-compose -f docker-compose.${ENVIRONMENT}.yml pull
    
    # Démarrer les services
    log "INFO" "Démarrage des services..."
    docker-compose -f docker-compose.${ENVIRONMENT}.yml up -d
    
    # Attendre que les services soient prêts
    log "INFO" "Attente de la disponibilité des services..."
    sleep 30
    
    # Vérifier la santé des services
    check_health
    
    log "SUCCESS" "✅ Déploiement terminé"
}

# Vérification de la santé des services
check_health() {
    log "INFO" "🏥 Vérification de la santé des services..."
    
    local max_attempts=10
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        log "INFO" "Tentative $attempt/$max_attempts..."
        
        # Vérifier le frontend
        if curl -f -s http://localhost/health > /dev/null; then
            log "SUCCESS" "✅ Frontend opérationnel"
            break
        fi
        
        if [ $attempt -eq $max_attempts ]; then
            log "ERROR" "❌ Services non disponibles après $max_attempts tentatives"
            exit 1
        fi
        
        sleep 10
        ((attempt++))
    done
}

# Rollback en cas de problème
rollback() {
    log "WARNING" "🔄 Rollback en cours..."
    
    # Restaurer la dernière version
    local last_backup=$(ls -t backup/*.sql.gz | head -1)
    
    if [ -n "$last_backup" ]; then
        log "INFO" "Restauration du backup: $last_backup"
        
        # Décompresser et restaurer
        gunzip -c $last_backup | docker-compose -f docker-compose.${ENVIRONMENT}.yml exec -T postgres \
            psql -U ${DB_USER} -d ${DB_NAME}
    fi
    
    # Redémarrer avec l'ancienne version
    docker-compose -f docker-compose.${ENVIRONMENT}.yml down
    docker-compose -f docker-compose.${ENVIRONMENT}.yml up -d
    
    log "SUCCESS" "✅ Rollback terminé"
}

# Nettoyage
cleanup() {
    log "INFO" "🧹 Nettoyage..."
    
    # Supprimer les images non utilisées
    docker image prune -f
    
    # Supprimer les volumes non utilisés
    docker volume prune -f
    
    # Garder seulement les 5 derniers backups
    ls -t backup/*.sql.gz | tail -n +6 | xargs -r rm
    
    log "SUCCESS" "✅ Nettoyage terminé"
}

# Monitoring post-déploiement
monitor() {
    log "INFO" "📊 Monitoring post-déploiement..."
    
    # Logs des services
    echo "=== Logs Frontend ==="
    docker-compose -f docker-compose.${ENVIRONMENT}.yml logs --tail=20 frontend
    
    echo "=== Logs Backend ==="
    docker-compose -f docker-compose.${ENVIRONMENT}.yml logs --tail=20 backend
    
    echo "=== Statut des services ==="
    docker-compose -f docker-compose.${ENVIRONMENT}.yml ps
    
    # Métriques système
    echo "=== Utilisation des ressources ==="
    docker stats --no-stream
}

# Fonction d'aide
show_help() {
    cat << EOF
🚀 Script de déploiement Yobaléma PWA

Usage: $0 [OPTIONS] [ENVIRONMENT] [VERSION]

ENVIRONMENTS:
    production      Déploiement en production (défaut)
    staging         Déploiement en staging
    development     Déploiement en développement

OPTIONS:
    --backup-only   Faire seulement un backup
    --build-only    Construire seulement les images
    --deploy-only   Déployer sans rebuild
    --rollback      Effectuer un rollback
    --monitor       Afficher le monitoring
    --cleanup       Nettoyer les ressources
    -h, --help      Afficher cette aide

EXEMPLES:
    $0                          # Déploiement production complet
    $0 staging v1.2.0          # Déploiement staging version 1.2.0
    $0 --backup-only           # Backup seulement
    $0 --rollback production   # Rollback production

EOF
}

# Traitement des arguments
case "${1:-}" in
    --backup-only)
        check_prerequisites
        backup_database
        exit 0
        ;;
    --build-only)
        check_prerequisites
        build_images
        exit 0
        ;;
    --deploy-only)
        check_prerequisites
        deploy
        exit 0
        ;;
    --rollback)
        rollback
        exit 0
        ;;
    --monitor)
        monitor
        exit 0
        ;;
    --cleanup)
        cleanup
        exit 0
        ;;
    -h|--help)
        show_help
        exit 0
        ;;
esac

# Déploiement complet
main() {
    log "INFO" "🚀 Début du déploiement Yobaléma PWA"
    log "INFO" "Environment: $ENVIRONMENT"
    log "INFO" "Version: $VERSION"
    
    # Étapes du déploiement
    check_prerequisites
    backup_database
    build_images
    
    # Push seulement si registry configuré
    if [ -n "${DOCKER_REGISTRY:-}" ]; then
        push_images
    fi
    
    deploy
    cleanup
    monitor
    
    log "SUCCESS" "🎉 Déploiement terminé avec succès!"
    log "INFO" "🌐 Application disponible sur: https://yobalema.sn"
}

# Gestion des erreurs
trap 'log "ERROR" "❌ Erreur durant le déploiement. Vérifiez les logs."; exit 1' ERR

# Exécution
main "$@"