#!/bin/bash
# Script d'Upload Simple pour Yobaléma
# Auteurs: Mamadou Mbagnick DOGUE, Rassol DOGUE

set -e

echo "🚗 YOBALÉMA - Upload vers GitHub"
echo "Auteurs: Mamadou Mbagnick DOGUE, Rassol DOGUE"
echo

# Variables
REPO_URL="https://github.com/sama-solutions/yobalema.git"

# Vérifications de base
if [[ ! -f "package.json" ]] || [[ ! -d "app" ]]; then
    echo "❌ Erreur: Ce script doit être exécuté depuis le répertoire yobalema"
    exit 1
fi

if [[ ! -d ".git" ]]; then
    echo "❌ Erreur: Ce répertoire n'est pas un repository Git"
    exit 1
fi

# Configuration Git
echo "🔧 Configuration Git..."
if [[ -z "$(git config user.name)" ]] || [[ -z "$(git config user.email)" ]]; then
    echo "⚠️ Configuration Git requise:"
    echo "git config --global user.name 'Votre Nom'"
    echo "git config --global user.email 'votre.email@example.com'"
    exit 1
fi

# Configuration du remote
if ! git remote get-url origin &>/dev/null; then
    echo "🔗 Ajout du remote GitHub..."
    git remote add origin "$REPO_URL"
fi

# Renommer la branche si nécessaire
BRANCH=$(git branch --show-current)
if [[ "$BRANCH" == "master" ]]; then
    echo "🔄 Renommage de la branche master vers main..."
    git branch -m master main
    BRANCH="main"
fi

# Statistiques
echo "📊 Statistiques:"
echo "  Commits: $(git rev-list --count HEAD)"
echo "  Fichiers JS: $(find . -name '*.js' -not -path './.git/*' | wc -l)"
echo "  Fichiers CSS: $(find . -name '*.css' -not -path './.git/*' | wc -l)"
echo "  Fichiers HTML: $(find . -name '*.html' -not -path './.git/*' | wc -l)"
echo

# Confirmation
echo "⚠️ Cette opération va publier Yobaléma sur GitHub public"
echo "Repository: $REPO_URL"
echo "Branche: $BRANCH"
echo
read -p "Continuer ? (y/N) " -n 1 -r
echo

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Upload en cours..."
    
    # Upload du code
    if git push -u origin "$BRANCH"; then
        echo "✅ Code uploadé avec succès !"
    else
        echo "❌ Échec de l'upload"
        echo "💡 Vérifiez que le repository existe sur GitHub"
        exit 1
    fi
    
    # Upload du tag
    if git tag -l | grep -q "v1.2.0"; then
        git push origin v1.2.0 2>/dev/null || true
    fi
    
    echo
    echo "🎉 UPLOAD RÉUSSI !"
    echo "🌐 URL: $REPO_URL"
    echo "🇸🇳 Fait avec ❤️ au Sénégal"
else
    echo "Upload annulé"
fi