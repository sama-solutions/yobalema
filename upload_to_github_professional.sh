#!/bin/bash
# Script d'Upload Professionnel pour Yobaléma PWA
# Auteurs: Mamadou Mbagnick DOGUE, Rassol DOGUE
# Version: 1.2.0

set -e

# ===================================
# Configuration et Variables
# ===================================

# Couleurs pour l'affichage
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
BLUE='\\033[0;34m'
PURPLE='\\033[0;35m'
CYAN='\\033[0;36m'
NC='\\033[0m' # No Color

# Variables du projet
PROJECT_NAME="Yobaléma"
PROJECT_VERSION="1.2.0"
GITHUB_ORG="sama-solutions"
REPO_NAME="yobalema"
REPO_URL="https://github.com/${GITHUB_ORG}/${REPO_NAME}.git"
AUTHORS="Mamadou Mbagnick DOGUE, Rassol DOGUE"

# Variables d'environnement
DATE=$(date -u +'%Y-%m-%dT%H:%M:%SZ')
COMMIT_HASH=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
BRANCH_NAME=$(git branch --show-current 2>/dev/null || echo "main")

# ===================================
# Fonctions Utilitaires
# ===================================

# Fonction de logging avec couleurs
log_info() {
    echo -e "${CYAN}[${PROJECT_NAME}]${NC} ℹ️ $1"
}

log_success() {
    echo -e "${GREEN}[${PROJECT_NAME}]${NC} ✅ $1"
}

log_warning() {
    echo -e "${YELLOW}[${PROJECT_NAME}]${NC} ⚠️ $1"
}

log_error() {
    echo -e "${RED}[${PROJECT_NAME}]${NC} ❌ $1"
}

log_step() {
    echo -e "${BLUE}[${PROJECT_NAME}]${NC} 🔄 $1"
}

# Fonction de vérification des prérequis
check_prerequisites() {
    log_step "Vérification des prérequis..."
    
    # Vérifier Git
    if ! command -v git &> /dev/null; then
        log_error "Git n'est pas installé"
        exit 1
    fi
    
    # Vérifier que nous sommes dans le bon répertoire
    if [[ ! -f "package.json" ]] || [[ ! -d "app" ]]; then
        log_error "Ce script doit être exécuté depuis le répertoire racine de Yobaléma"
        exit 1
    fi
    
    # Vérifier que c'est un repository Git
    if [[ ! -d ".git" ]]; then
        log_error "Ce répertoire n'est pas un repository Git"
        exit 1
    fi
    
    log_success "Prérequis vérifiés"
}

# Fonction de configuration Git
setup_git() {
    log_step "Configuration Git..."
    
    # Vérifier la configuration Git
    if [[ -z "$(git config user.name)" ]] || [[ -z "$(git config user.email)" ]]; then
        log_warning "Configuration Git incomplète"
        echo "Veuillez configurer Git avec vos informations :"
        echo "git config --global user.name 'Votre Nom'"
        echo "git config --global user.email 'votre.email@example.com'"
        exit 1
    fi
    
    # Vérifier le remote origin
    if git remote get-url origin &>/dev/null; then
        local current_remote=$(git remote get-url origin)
        if [[ "$current_remote" != "$REPO_URL" ]]; then
            log_warning "Remote origin différent détecté: $current_remote"
            read -p "Voulez-vous le changer vers $REPO_URL ? (y/N) " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                git remote set-url origin "$REPO_URL"
                log_success "Remote origin mis à jour"
            fi
        else
            log_success "Remote origin déjà configuré correctement"
        fi
    else
        log_step "Ajout du remote GitHub..."
        git remote add origin "$REPO_URL"
        log_success "Remote GitHub ajouté"
    fi
    
    # Renommer la branche principale si nécessaire
    if [[ "$BRANCH_NAME" == "master" ]]; then
        log_step "Renommage de la branche principale..."
        git branch -m master main
        BRANCH_NAME="main"
        log_success "Branche renommée de 'master' vers 'main'"
    fi
}

# Fonction de génération des statistiques
generate_stats() {
    log_step "Génération des statistiques..."
    
    local total_files=$(find . -type f -not -path './.git/*' -not -path './node_modules/*' -not -path './archive_files/*' | wc -l)
    local js_files=$(find . -name '*.js' -not -path './.git/*' -not -path './node_modules/*' -not -path './archive_files/*' | wc -l)
    local css_files=$(find . -name '*.css' -not -path './.git/*' -not -path './node_modules/*' -not -path './archive_files/*' | wc -l)
    local html_files=$(find . -name '*.html' -not -path './.git/*' -not -path './node_modules/*' -not -path './archive_files/*' | wc -l)
    local md_files=$(find . -name '*.md' -not -path './.git/*' -not -path './node_modules/*' -not -path './archive_files/*' | wc -l)
    local total_size=$(du -sh . 2>/dev/null | cut -f1 || echo "N/A")
    local commits=$(git rev-list --count HEAD 2>/dev/null || echo "0")
    
    echo "📊 Statistiques du projet:"
    echo "  ${GREEN}Fichiers totaux:${NC} $total_files"
    echo "  ${GREEN}Fichiers JavaScript:${NC} $js_files"
    echo "  ${GREEN}Fichiers CSS:${NC} $css_files"
    echo "  ${GREEN}Fichiers HTML:${NC} $html_files"
    echo "  ${GREEN}Fichiers Markdown:${NC} $md_files"
    echo "  ${GREEN}Taille totale:${NC} $total_size"
    echo "  ${GREEN}Commits:${NC} $commits"
}

# Fonction d'affichage des derniers commits
show_recent_commits() {
    log_info "📝 Derniers commits:"
    git log --oneline -5 --color=always | sed 's/^/  /' || true
}

# Fonction d'affichage de confirmation
show_confirmation() {
    echo
    echo -e "${YELLOW}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${YELLOW}║                    ⚠️  CONFIRMATION REQUISE  ⚠️                ║${NC}"
    echo -e "${YELLOW}╠══════════════════════════════════════════════════════════════╣${NC}"
    echo -e "${YELLOW}║ Cette opération va publier ${PROJECT_NAME} sur GitHub public      ║${NC}"
    echo -e "${YELLOW}║                                                              ║${NC}"
    echo -e "${YELLOW}║ Organisation: ${GITHUB_ORG}                                 ║${NC}"
    echo -e "${YELLOW}║ Repository: ${REPO_NAME}                                       ║${NC}"
    echo -e "${YELLOW}║ Version: v${PROJECT_VERSION}                                          ║${NC}"
    echo -e "${YELLOW}║ Branche: ${BRANCH_NAME}                                            ║${NC}"
    echo -e "${YELLOW}║                                                              ║${NC}"
    echo -e "${YELLOW}║ ⚠️  ASSUREZ-VOUS QUE LE REPOSITORY GITHUB EXISTE DÉJÀ !     ║${NC}"
    echo -e "${YELLOW}║ URL: ${REPO_URL}                    ║${NC}"
    echo -e "${YELLOW}╚══════════════════════════════════════════════════════════════╝${NC}"
    echo
}

# Fonction d'upload vers GitHub
upload_to_github() {
    log_step "Upload vers GitHub..."
    
    # Push du code
    log_info "📤 Upload du code vers GitHub..."
    if git push -u origin "$BRANCH_NAME"; then
        log_success "Code uploadé avec succès sur la branche $BRANCH_NAME"
    else
        log_error "Échec de l'upload du code"
        log_info "💡 Solutions possibles:"
        echo "   1. Vérifier que le repository GitHub existe"
        echo "   2. Vérifier vos permissions sur $GITHUB_ORG"
        echo "   3. Vérifier votre authentification GitHub"
        echo "   4. Créer le repository manuellement sur GitHub"
        exit 1
    fi
    
    # Push du tag
    log_info "🏷️ Upload du tag de version..."
    if git push origin "v${PROJECT_VERSION}"; then
        log_success "Tag v${PROJECT_VERSION} uploadé avec succès"
    else
        log_warning "Échec de l'upload du tag (peut-être existe-t-il déjà)"
    fi
}

# Fonction d'affichage du résumé final
show_final_summary() {
    echo
    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                    🎉 UPLOAD RÉUSSI ! 🎉                     ║${NC}"
    echo -e "${GREEN}╠══════════════════════════════════════════════════════════════╣${NC}"
    echo -e "${GREEN}║ ${PROJECT_NAME} a été uploadé avec succès sur GitHub !            ║${NC}"
    echo -e "${GREEN}║                                                              ║${NC}"
    echo -e "${GREEN}║ 🌐 URL: ${REPO_URL}         ║${NC}"
    echo -e "${GREEN}║ 📦 Version: v${PROJECT_VERSION}                                      ║${NC}"
    echo -e "${GREEN}║ 🏷️ Tag: v${PROJECT_VERSION}                                         ║${NC}"
    echo -e "${GREEN}║ 🌿 Branche: ${BRANCH_NAME}                                        ║${NC}"
    echo -e "${GREEN}║                                                              ║${NC}"
    echo -e "${GREEN}║ 🇸🇳 Fait avec ❤️ au Sénégal                                 ║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}"
    echo
    
    log_success "🎯 Prochaines étapes:"
    echo
    echo -e "${CYAN}1. Configuration du repository GitHub:${NC}"
    echo "   • Ajouter la description et les topics"
    echo "   • Activer Issues, Discussions, Wiki"
    echo "   • Configurer les GitHub Pages si nécessaire"
    echo
    echo -e "${CYAN}2. Topics recommandés:${NC}"
    echo "   pwa, covoiturage, senegal, javascript, mobile, africa"
    echo
    
    log_success "🚀 ${PROJECT_NAME} est maintenant public et prêt à révolutionner la mobilité !"
    echo -e "${PURPLE}Auteurs: ${AUTHORS}${NC}"
    echo -e "${CYAN}🇸🇳 Transformons ensemble la mobilité au Sénégal ! 🚗${NC}"
}

# ===================================
# Fonction Principale
# ===================================

main() {
    # Banner d'accueil
    echo -e "${BLUE}"
    cat << "EOF"
   ____    _    __  __    _      _____ _____  _  _____ 
  / ___|  / \  |  \/  |  / \    | ____|_   _|/ \|_   _|
  \___ \ / _ \ | |\/| | / _ \   |  _|   | | / _ \ | |  
   ___) / ___ \| |  | |/ ___ \  | |___  | |/ ___ \| |  
  |____/_/   \_\_|  |_/_/   \_\ |_____| |_/_/   \_\_|  
                                                       
  🚗 YOBALÉMA - UPLOAD PROFESSIONNEL VERS GITHUB 🚗
EOF
    echo -e "${NC}"
    echo -e "${PURPLE}Auteurs: ${AUTHORS}${NC}"
    echo -e "${CYAN}Organisation: ${GITHUB_ORG}${NC}"
    echo -e "${CYAN}Repository: ${REPO_NAME}${NC}"
    echo -e "${CYAN}Version: ${PROJECT_VERSION}${NC}"
    echo
    
    # Exécution des étapes
    check_prerequisites
    
    # Affichage des informations
    log_info "📊 Informations du repository:"
    echo "  ${GREEN}Organisation:${NC} ${GITHUB_ORG}"
    echo "  ${GREEN}Repository:${NC} ${REPO_NAME}"
    echo "  ${GREEN}URL:${NC} ${REPO_URL}"
    echo "  ${GREEN}Branche locale:${NC} ${BRANCH_NAME}"
    echo "  ${GREEN}Version:${NC} v${PROJECT_VERSION}"
    echo
    
    generate_stats
    echo
    show_recent_commits
    echo
    
    setup_git
    
    # Confirmation utilisateur
    show_confirmation
    echo -e "${CYAN}Voulez-vous continuer avec l'upload ? (y/N)${NC}"
    read -r response
    
    if [[ "$response" =~ ^[Yy]$ ]]; then
        upload_to_github
        show_final_summary
    else
        log_info "Upload annulé par l'utilisateur"
        echo "Vous pouvez relancer ce script quand vous serez prêt."
        exit 0
    fi
}

# ===================================
# Gestion des Arguments
# ===================================

case "${1:-}" in
    --help|-h)
        echo "Usage: $0 [OPTIONS]"
        echo
        echo "Options:"
        echo "  --help, -h     Afficher cette aide"
        echo "  --version, -v  Afficher la version"
        echo
        echo "Description:"
        echo "  Script d'upload professionnel pour Yobaléma PWA vers GitHub"
        echo "  Organise le projet, crée les commits et tags, puis upload vers GitHub"
        echo
        echo "Auteurs: ${AUTHORS}"
        exit 0
        ;;
    --version|-v)
        echo "Yobaléma Upload Script v${PROJECT_VERSION}"
        echo "Auteurs: ${AUTHORS}"
        exit 0
        ;;
    "")
        # Pas d'arguments, exécution normale
        main
        ;;
    *)
        echo "Option inconnue: $1"
        echo "Utilisez --help pour voir les options disponibles"
        exit 1
        ;;
esac

exit 0