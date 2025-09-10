#!/bin/bash

# Script de création TWA (Trusted Web Activity) pour Yobaléma
# Usage: ./setup-twa.sh

set -e

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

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
    log "INFO" "🔍 Vérification des prérequis TWA..."
    
    # Node.js
    if ! command -v node &> /dev/null; then
        log "ERROR" "Node.js n'est pas installé"
        exit 1
    fi
    
    # npm
    if ! command -v npm &> /dev/null; then
        log "ERROR" "npm n'est pas installé"
        exit 1
    fi
    
    # Java (pour Android)
    if ! command -v java &> /dev/null; then
        log "WARNING" "Java JDK non installé. Requis pour signer l'APK"
        log "INFO" "Installez Java JDK 11+: sudo apt install openjdk-11-jdk"
    fi
    
    log "SUCCESS" "✅ Prérequis vérifiés"
}

# Installation de Bubblewrap
install_bubblewrap() {
    log "INFO" "📦 Installation de Bubblewrap..."
    
    npm install -g @bubblewrap/cli
    
    log "SUCCESS" "✅ Bubblewrap installé"
}

# Optimisation du manifest PWA pour TWA
optimize_manifest() {
    log "INFO" "🔧 Optimisation du manifest PWA..."
    
    # Backup du manifest original
    cp app/manifest.webmanifest app/manifest.webmanifest.backup
    
    # Manifest optimisé pour TWA
    cat > app/manifest.webmanifest << 'EOF'
{
  "name": "Yobaléma - Covoiturage Sénégal",
  "short_name": "Yobaléma",
  "description": "Application de covoiturage intelligente pour le Sénégal. Trouvez facilement des trajets partagés entre Dakar, Thiès, Saint-Louis et toutes les villes du Sénégal.",
  "start_url": "/app/index.html",
  "scope": "/app/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#F8F9FA",
  "theme_color": "#FF7A00",
  "lang": "fr",
  "dir": "ltr",
  "categories": ["travel", "transportation", "social"],
  "icons": [
    {
      "src": "/app/public/icons/icon-72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-152.png",
      "sizes": "152x152",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app/public/icons/icon-192-maskable.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "/app/public/icons/icon-512-maskable.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "shortcuts": [
    {
      "name": "Rechercher un trajet",
      "short_name": "Recherche",
      "description": "Trouver rapidement un covoiturage",
      "url": "/app/index.html#/search",
      "icons": [
        {
          "src": "/app/public/icons/shortcut-search.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ]
    },
    {
      "name": "Mes trajets",
      "short_name": "Trajets",
      "description": "Voir mes réservations et trajets",
      "url": "/app/index.html#/profile",
      "icons": [
        {
          "src": "/app/public/icons/shortcut-profile.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ]
    },
    {
      "name": "Messages",
      "short_name": "Chat",
      "description": "Messagerie avec les autres voyageurs",
      "url": "/app/index.html#/messages",
      "icons": [
        {
          "src": "/app/public/icons/shortcut-messages.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ]
    }
  ],
  "related_applications": [
    {
      "platform": "play",
      "url": "https://play.google.com/store/apps/details?id=sn.yobalema.app",
      "id": "sn.yobalema.app"
    }
  ],
  "prefer_related_applications": false,
  "edge_side_panel": {
    "preferred_width": 400
  },
  "launch_handler": {
    "client_mode": "navigate-existing"
  }
}
EOF

    log "SUCCESS" "✅ Manifest PWA optimisé"
}

# Initialisation du projet TWA
init_twa() {
    log "INFO" "🚀 Initialisation du projet TWA..."
    
    # Créer le dossier TWA
    mkdir -p twa-yobalema
    cd twa-yobalema
    
    # Initialiser avec Bubblewrap
    bubblewrap init --manifest https://yobalema.sn/app/manifest.webmanifest
    
    log "SUCCESS" "✅ Projet TWA initialisé"
}

# Configuration avancée TWA
configure_twa() {
    log "INFO" "🔧 Configuration avancée TWA..."
    
    # Configuration personnalisée
    cat > twa-manifest.json << 'EOF'
{
  "packageId": "sn.yobalema.app",
  "host": "yobalema.sn",
  "name": "Yobaléma",
  "launcherName": "Yobaléma",
  "display": "standalone",
  "orientation": "portrait",
  "themeColor": "#FF7A00",
  "navigationColor": "#FF7A00",
  "navigationColorDark": "#E65100",
  "navigationDividerColor": "#FFFFFF",
  "navigationDividerColorDark": "#000000",
  "backgroundColor": "#F8F9FA",
  "enableNotifications": true,
  "startUrl": "/app/index.html",
  "iconUrl": "https://yobalema.sn/app/public/icons/icon-512.png",
  "maskableIconUrl": "https://yobalema.sn/app/public/icons/icon-512-maskable.png",
  "monochromeIconUrl": "https://yobalema.sn/app/public/icons/icon-512-mono.png",
  "splashScreenFadeOutDuration": 300,
  "signingKey": {
    "path": "./yobalema-release-key.keystore",
    "alias": "yobalema"
  },
  "appVersionName": "1.0.0",
  "appVersionCode": 1,
  "shortcuts": [
    {
      "name": "Rechercher",
      "short_name": "Recherche",
      "url": "/app/index.html#/search",
      "chosenIconUrl": "https://yobalema.sn/app/public/icons/shortcut-search.png"
    },
    {
      "name": "Mes trajets",
      "short_name": "Trajets",
      "url": "/app/index.html#/profile",
      "chosenIconUrl": "https://yobalema.sn/app/public/icons/shortcut-profile.png"
    }
  ],
  "generatorApp": "bubblewrap-cli",
  "webManifestUrl": "https://yobalema.sn/app/manifest.webmanifest",
  "fallbackType": "customtabs",
  "features": {
    "locationDelegation": {
      "enabled": true
    },
    "googlePlayBilling": {
      "enabled": false
    }
  },
  "alphaDependencies": {
    "enabled": false
  },
  "enableSiteSettingsShortcut": true,
  "isChromeOSOnly": false,
  "isMetaQuest": false,
  "minSdkVersion": 19,
  "compileSdkVersion": 34,
  "targetSdkVersion": 34
}
EOF

    log "SUCCESS" "✅ Configuration TWA terminée"
}

# Génération des icônes manquantes
generate_icons() {
    log "INFO" "🎨 Génération des icônes..."
    
    # Créer le dossier d'icônes s'il n'existe pas
    mkdir -p ../app/public/icons
    
    # Note: En production, utilisez un outil comme https://realfavicongenerator.net/
    # ou https://www.pwabuilder.com/ pour générer toutes les tailles d'icônes
    
    log "WARNING" "⚠️  Générez les icônes manquantes:"
    log "INFO" "   - icon-72.png (72x72)"
    log "INFO" "   - icon-96.png (96x96)"
    log "INFO" "   - icon-128.png (128x128)"
    log "INFO" "   - icon-144.png (144x144)"
    log "INFO" "   - icon-152.png (152x152)"
    log "INFO" "   - icon-384.png (384x384)"
    log "INFO" "   - icon-192-maskable.png (192x192)"
    log "INFO" "   - icon-512-maskable.png (512x512)"
    log "INFO" "   - icon-512-mono.png (512x512, monochrome)"
    log "INFO" "   - shortcut-search.png (192x192)"
    log "INFO" "   - shortcut-profile.png (192x192)"
    log "INFO" "   - shortcut-messages.png (192x192)"
    log "INFO" ""
    log "INFO" "🔗 Outils recommandés:"
    log "INFO" "   - PWA Builder: https://www.pwabuilder.com/"
    log "INFO" "   - Real Favicon Generator: https://realfavicongenerator.net/"
    log "INFO" "   - App Icon Generator: https://appicon.co/"
}

# Build de l'APK
build_apk() {
    log "INFO" "🔨 Build de l'APK TWA..."
    
    # Build de développement
    bubblewrap build
    
    log "SUCCESS" "✅ APK TWA créé"
    log "INFO" "📱 APK disponible dans: app-release-unsigned.apk"
}

# Signature de l'APK
sign_apk() {
    log "INFO" "✍️  Signature de l'APK..."
    
    if ! command -v keytool &> /dev/null; then
        log "ERROR" "keytool non trouvé. Installez Java JDK"
        return 1
    fi
    
    # Générer la clé de signature si elle n'existe pas
    if [ ! -f "yobalema-release-key.keystore" ]; then
        log "INFO" "Génération de la clé de signature..."
        keytool -genkey -v -keystore yobalema-release-key.keystore \
                -alias yobalema -keyalg RSA -keysize 2048 -validity 10000 \
                -dname "CN=Yobalema, OU=Mobile, O=Yobalema, L=Dakar, ST=Dakar, C=SN" \
                -storepass yobalema123 -keypass yobalema123
    fi
    
    # Signer l'APK
    if command -v jarsigner &> /dev/null; then
        jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
                  -keystore yobalema-release-key.keystore \
                  -storepass yobalema123 -keypass yobalema123 \
                  app-release-unsigned.apk yobalema
        
        # Optimiser avec zipalign si disponible
        if command -v zipalign &> /dev/null; then
            zipalign -v 4 app-release-unsigned.apk yobalema-release.apk
            log "SUCCESS" "✅ APK signé et optimisé: yobalema-release.apk"
        else
            mv app-release-unsigned.apk yobalema-release.apk
            log "SUCCESS" "✅ APK signé: yobalema-release.apk"
        fi
    else
        log "WARNING" "jarsigner non trouvé. APK non signé"
    fi
}

# Instructions de publication
show_publish_instructions() {
    log "INFO" "📚 Instructions de publication Google Play Store:"
    log "INFO" ""
    log "INFO" "1. 📝 Créer un compte développeur Google Play (25$ une fois)"
    log "INFO" "   https://play.google.com/console/"
    log "INFO" ""
    log "INFO" "2. 📱 Créer une nouvelle application"
    log "INFO" "   - Nom: Yobaléma"
    log "INFO" "   - Package: sn.yobalema.app"
    log "INFO" "   - Catégorie: Transport"
    log "INFO" ""
    log "INFO" "3. 📤 Uploader l'APK signé"
    log "INFO" "   Fichier: $(pwd)/yobalema-release.apk"
    log "INFO" ""
    log "INFO" "4. 📋 Remplir les métadonnées"
    log "INFO" "   - Description courte et longue"
    log "INFO" "   - Screenshots (5-8 images)"
    log "INFO" "   - Icône haute résolution (512x512)"
    log "INFO" "   - Feature graphic (1024x500)"
    log "INFO" ""
    log "INFO" "5. ✅ Soumettre pour review"
    log "INFO" "   Délai: 1-3 jours généralement"
    log "INFO" ""
    log "INFO" "🔗 Ressources utiles:"
    log "INFO" "   - Guide Play Store: https://developer.android.com/distribute/google-play"
    log "INFO" "   - TWA Documentation: https://developer.chrome.com/docs/android/trusted-web-activity/"
}

# Fonction principale
main() {
    log "INFO" "🚀 Création TWA pour Yobaléma PWA"
    
    check_prerequisites
    install_bubblewrap
    optimize_manifest
    init_twa
    configure_twa
    generate_icons
    build_apk
    sign_apk
    show_publish_instructions
    
    log "SUCCESS" "🎉 TWA Yobaléma créé avec succès!"
    log "INFO" ""
    log "INFO" "📱 Fichiers créés:"
    log "INFO" "   - twa-yobalema/yobalema-release.apk (prêt pour Play Store)"
    log "INFO" "   - twa-yobalema/yobalema-release-key.keystore (gardez précieusement)"
    log "INFO" ""
    log "INFO" "🚀 Prochaines étapes:"
    log "INFO" "   1. Générer les icônes manquantes"
    log "INFO" "   2. Tester l'APK sur un appareil Android"
    log "INFO" "   3. Créer un compte Google Play Developer"
    log "INFO" "   4. Publier sur le Play Store"
}

# Gestion des erreurs
trap 'log "ERROR" "❌ Erreur durant la création TWA. Vérifiez les logs."; exit 1' ERR

# Exécution
main "$@"