#!/bin/bash
# Script d'upload Yobaléma sans GitHub Actions
# Auteurs: Mamadou Mbagnick DOGUE, Rassol DOGUE

set -e

# Couleurs
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
BLUE='\\033[0;34m'
PURPLE='\\033[0;35m'
CYAN='\\033[0;36m'
NC='\\033[0m'

# Variables
PROJECT_NAME="Yobaléma"
PROJECT_VERSION="1.2.0"
GITHUB_ORG="sama-solutions"
REPO_NAME="yobalema"
REPO_URL="https://github.com/${GITHUB_ORG}/${REPO_NAME}.git"
AUTHORS="Mamadou Mbagnick DOGUE, Rassol DOGUE"

# Fonctions de logging
log_success() {
    echo -e "${GREEN}[${PROJECT_NAME}]${NC} ✅ $1"
}

log_error() {
    echo -e "${RED}[${PROJECT_NAME}]${NC} ❌ $1"
}

log_info() {
    echo -e "${CYAN}[${PROJECT_NAME}]${NC} ℹ️ $1"
}

log_step() {
    echo -e "${BLUE}[${PROJECT_NAME}]${NC} 🔄 $1"
}

# Banner
echo -e "${BLUE}"
cat << "EOF"
   ____    _    __  __    _      _____ _____  _  _____ 
  / ___|  / \  |  \/  |  / \    | ____|_   _|/ \|_   _|
  \___ \ / _ \ | |\/| | / _ \   |  _|   | | / _ \ | |  
   ___) / ___ \| |  | |/ ___ \  | |___  | |/ ___ \| |  
  |____/_/   \_\_|  |_/_/   \_\ |_____| |_/_/   \_\_|  
                                                       
  🚗 YOBALÉMA - UPLOAD SANS WORKFLOW 🚗
EOF
echo -e "${NC}"

echo -e "${PURPLE}Auteurs: ${AUTHORS}${NC}"
echo -e "${CYAN}Organisation: ${GITHUB_ORG}${NC}"
echo -e "${CYAN}Repository: ${REPO_NAME}${NC}"
echo

log_info "🔧 GitHub Actions temporairement désactivé pour résoudre les permissions OAuth"

# Vérifications
if [[ ! -f "package.json" ]] || [[ ! -d "app" ]]; then
    log_error "Ce script doit être exécuté depuis le répertoire yobalema"
    exit 1
fi

# Statistiques
echo "📊 Statistiques du projet:"
echo "  ${GREEN}Commits:${NC} $(git rev-list --count HEAD 2>/dev/null || echo '0')"
echo "  ${GREEN}Fichiers JS:${NC} $(find . -name '*.js' -not -path './.git/*' | wc -l)"
echo "  ${GREEN}Fichiers CSS:${NC} $(find . -name '*.css' -not -path './.git/*' | wc -l)"
echo "  ${GREEN}Fichiers HTML:${NC} $(find . -name '*.html' -not -path './.git/*' | wc -l)"
echo "  ${GREEN}Fichiers MD:${NC} $(find . -name '*.md' -not -path './.git/*' | wc -l)"
echo

# Derniers commits
log_info "📝 Derniers commits:"
git log --oneline -3 --color=always | sed 's/^/  /' || true
echo

# Commit des changements actuels
if ! git diff-index --quiet HEAD --; then
    log_step "Ajout des fichiers modifiés..."
    git add .
    git commit -m "🔧 Déplacement temporaire des workflows GitHub Actions

- Déplacé ci.yml et release.yml vers archive_files/
- Résolution du problème de permissions OAuth workflow
- Les workflows seront restaurés après l'upload initial

🎯 Permet l'upload immédiat sans permissions workflow"
    log_success "Commit créé"
fi

# Configuration Git
BRANCH_NAME=$(git branch --show-current 2>/dev/null || echo "main")
if [[ "$BRANCH_NAME" == "master" ]]; then
    git branch -m master main
    BRANCH_NAME="main"
    log_success "Branche renommée vers main"
fi

# Confirmation
echo
echo -e "${YELLOW}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${YELLOW}║                    ⚠️  CONFIRMATION REQUISE  ⚠️                ║${NC}"
echo -e "${YELLOW}╠══════════════════════════════════════════════════════════════╣${NC}"
echo -e "${YELLOW}║ Upload de ${PROJECT_NAME} vers GitHub (sans workflows)           ║${NC}"
echo -e "${YELLOW}║                                                              ║${NC}"
echo -e "${YELLOW}║ Organisation: ${GITHUB_ORG}                                 ║${NC}"
echo -e "${YELLOW}║ Repository: ${REPO_NAME}                                       ║${NC}"
echo -e "${YELLOW}║ Version: v${PROJECT_VERSION}                                          ║${NC}"
echo -e "${YELLOW}║                                                              ║${NC}"
echo -e "${YELLOW}║ Note: Les workflows GitHub Actions seront ajoutés plus tard ║${NC}"
echo -e "${YELLOW}╚══════════════════════════════════════════════════════════════╝${NC}"
echo

read -p "Continuer avec l'upload ? (y/N) " -n 1 -r
echo

if [[ $REPLY =~ ^[Yy]$ ]]; then
    log_step "Upload vers GitHub..."
    
    # Upload du code
    if git push -u origin "$BRANCH_NAME"; then
        log_success "Code uploadé avec succès sur la branche $BRANCH_NAME"
    else
        log_error "Échec de l'upload du code"
        exit 1
    fi
    
    # Créer et pousser le tag
    if ! git tag -l | grep -q "v${PROJECT_VERSION}"; then
        log_step "Création du tag v${PROJECT_VERSION}..."
        git tag -a "v${PROJECT_VERSION}" -m "🎉 Yobaléma v${PROJECT_VERSION} - Release Initiale

🚗 Progressive Web App de Covoiturage Sénégalaise

✨ Fonctionnalités principales:
- 🎨 Design neumorphique avec 10 palettes de couleurs
- 📱 Interface mobile-first optimisée
- 🌙 Mode sombre/clair automatique
- 🚀 PWA avec installation native
- 🔧 Diagnostic intégré et correction automatique
- 🇸🇳 Adaptation complète au contexte sénégalais

🔧 Technologies:
- Vanilla JavaScript ES6+
- CSS3 avec design neumorphique
- Service Worker pour PWA
- Capacitor pour applications natives
- Docker pour le déploiement

🌍 Impact:
- Révolution de la mobilité urbaine au Sénégal
- Plateforme communautaire de covoiturage
- Réduction de l'impact environnemental
- Accessibilité économique pour tous

👥 Auteurs: ${AUTHORS}
🇸🇳 Fait avec ❤️ au Sénégal

Note: GitHub Actions workflows seront ajoutés ultérieurement"
        log_success "Tag v${PROJECT_VERSION} créé"
    fi
    
    # Push du tag
    if git push origin "v${PROJECT_VERSION}"; then
        log_success "Tag v${PROJECT_VERSION} uploadé avec succès"
    else
        log_info "Tag existe déjà ou erreur de push"
    fi
    
    # Résumé final
    echo
    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                    🎉 UPLOAD RÉUSSI ! 🎉                     ║${NC}"
    echo -e "${GREEN}╠══════════════════════════════════════════════════════════════╣${NC}"
    echo -e "${GREEN}║ ${PROJECT_NAME} a été uploadé avec succès sur GitHub !            ║${NC}"
    echo -e "${GREEN}║                                                              ║${NC}"
    echo -e "${GREEN}║ 🌐 URL: ${REPO_URL}         ║${NC}"
    echo -e "${GREEN}║ 📦 Version: v${PROJECT_VERSION}                                      ║${NC}"
    echo -e "${GREEN}║                                                              ║${NC}"
    echo -e "${GREEN}║ 🇸🇳 Fait avec ❤️ au Sénégal                                 ║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}"
    echo
    
    log_success "🎯 Prochaines étapes:"
    echo
    echo -e "${CYAN}1. Restaurer les GitHub Actions:${NC}"
    echo "   • Aller dans les paramètres du repository"
    echo "   • Activer GitHub Actions"
    echo "   • Restaurer ci.yml et release.yml depuis archive_files/"
    echo
    echo -e "${CYAN}2. Configuration du repository:${NC}"
    echo "   • Ajouter la description et les topics"
    echo "   • Activer Issues, Discussions, Wiki"
    echo
    echo -e "${CYAN}3. Topics recommandés:${NC}"
    echo "   pwa, covoiturage, senegal, javascript, mobile, africa"
    echo
    
    log_success "🚀 ${PROJECT_NAME} est maintenant public et prêt à révolutionner la mobilité !"
    echo -e "${PURPLE}Auteurs: ${AUTHORS}${NC}"
    echo -e "${CYAN}🇸🇳 Transformons ensemble la mobilité au Sénégal ! 🚗${NC}"
else
    log_info "Upload annulé"
fi