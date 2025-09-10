#!/bin/bash

# Script de build Android pour Yobaléma PWA avec Capacitor
# Usage: ./build-android.sh [debug|release]

set -e

# Configuration
BUILD_TYPE=${1:-debug}
PROJECT_NAME="Yobaléma"
PACKAGE_ID="sn.yobalema.app"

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
    log "INFO" "🔍 Vérification des prérequis Android..."
    
    # Capacitor CLI
    if ! command -v npx &> /dev/null; then
        log "ERROR" "npx (Node.js) n'est pas installé"
        exit 1
    fi
    
    # Android SDK
    if [ -z "$ANDROID_HOME" ] && [ ! -d "$HOME/Android/Sdk" ]; then
        log "ERROR" "Android SDK non trouvé. Définissez ANDROID_HOME ou installez Android Studio"
        log "INFO" "Téléchargez Android Studio: https://developer.android.com/studio"
        exit 1
    fi
    
    # Définir ANDROID_HOME si pas défini
    if [ -z "$ANDROID_HOME" ] && [ -d "$HOME/Android/Sdk" ]; then
        export ANDROID_HOME="$HOME/Android/Sdk"
        export PATH="$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools"
    fi
    
    # Java
    if ! command -v java &> /dev/null; then
        log "ERROR" "Java JDK n'est pas installé"
        log "INFO" "Installez Java JDK 11+: sudo apt install openjdk-11-jdk"
        exit 1
    fi
    
    # Gradle (vérifié via le projet Android)
    if [ -d "android" ] && [ ! -f "android/gradlew" ]; then
        log "ERROR" "Projet Android Capacitor non initialisé"
        log "INFO" "Exécutez d'abord: ./setup-capacitor.sh"
        exit 1
    fi
    
    log "SUCCESS" "✅ Prérequis vérifiés"
}

# Préparation du build
prepare_build() {
    log "INFO" "🔧 Préparation du build Android..."
    
    # Vérifier que Capacitor est configuré
    if [ ! -f "capacitor.config.ts" ]; then
        log "ERROR" "Configuration Capacitor manquante"
        log "INFO" "Exécutez: ./setup-capacitor.sh"
        exit 1
    fi
    
    # Générer les icônes si nécessaire
    if [ ! -d "app/public/icons" ] || [ -z "$(ls -A app/public/icons 2>/dev/null)" ]; then
        log "INFO" "Génération des icônes..."
        if [ -f "scripts/generate-icons.js" ]; then
            node scripts/generate-icons.js
        else
            log "WARNING" "Script de génération d'icônes non trouvé"
        fi
    fi
    
    # Copier les assets web vers Android
    log "INFO" "Copie des assets web..."
    npx cap copy android
    
    # Synchroniser les plugins
    log "INFO" "Synchronisation des plugins..."
    npx cap sync android
    
    log "SUCCESS" "✅ Préparation terminée"
}

# Build de développement
build_debug() {
    log "INFO" "🔨 Build Android Debug..."
    
    cd android
    
    # Nettoyer le projet
    ./gradlew clean
    
    # Build debug
    ./gradlew assembleDebug
    
    cd ..
    
    # Vérifier que l'APK a été créé
    APK_PATH="android/app/build/outputs/apk/debug/app-debug.apk"
    if [ -f "$APK_PATH" ]; then
        log "SUCCESS" "✅ APK Debug créé: $APK_PATH"
        
        # Informations sur l'APK
        APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
        log "INFO" "📦 Taille APK: $APK_SIZE"
        
        # Installer sur appareil connecté (optionnel)
        if command -v adb &> /dev/null; then
            DEVICES=$(adb devices | grep -v "List of devices" | grep "device$" | wc -l)
            if [ "$DEVICES" -gt 0 ]; then
                read -p "📱 Installer sur l'appareil connecté? (y/N): " -n 1 -r
                echo
                if [[ $REPLY =~ ^[Yy]$ ]]; then
                    adb install -r "$APK_PATH"
                    log "SUCCESS" "✅ APK installé sur l'appareil"
                fi
            fi
        fi
    else
        log "ERROR" "❌ Échec de création de l'APK Debug"
        exit 1
    fi
}

# Build de production
build_release() {
    log "INFO" "🔨 Build Android Release..."
    
    cd android
    
    # Vérifier la configuration de signature
    if [ ! -f "app/release-signing.properties" ]; then
        log "WARNING" "Configuration de signature manquante"
        log "INFO" "Création de la configuration de signature..."
        
        # Créer le keystore s'il n'existe pas
        if [ ! -f "../yobalema-release-key.keystore" ]; then
            log "INFO" "Génération du keystore de signature..."
            keytool -genkey -v -keystore ../yobalema-release-key.keystore \
                    -alias yobalema -keyalg RSA -keysize 2048 -validity 10000 \
                    -dname "CN=Yobalema, OU=Mobile, O=Yobalema, L=Dakar, ST=Dakar, C=SN" \
                    -storepass yobalema123 -keypass yobalema123
        fi
        
        # Créer le fichier de configuration
        cat > app/release-signing.properties << EOF
storeFile=../../yobalema-release-key.keystore
storePassword=yobalema123
keyAlias=yobalema
keyPassword=yobalema123
EOF
        
        # Modifier build.gradle pour utiliser la signature
        if ! grep -q "release-signing.properties" app/build.gradle; then
            log "INFO" "Configuration de la signature dans build.gradle..."
            
            # Backup du build.gradle
            cp app/build.gradle app/build.gradle.backup
            
            # Ajouter la configuration de signature
            cat >> app/build.gradle << 'EOF'

// Configuration de signature pour release
def releasePropertiesFile = file("release-signing.properties")
def releaseProperties = new Properties()
if (releasePropertiesFile.exists()) {
    releaseProperties.load(new FileInputStream(releasePropertiesFile))
}

android {
    signingConfigs {
        release {
            if (releasePropertiesFile.exists()) {
                storeFile file(releaseProperties['storeFile'])
                storePassword releaseProperties['storePassword']
                keyAlias releaseProperties['keyAlias']
                keyPassword releaseProperties['keyPassword']
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
EOF
        fi
    fi
    
    # Nettoyer le projet
    ./gradlew clean
    
    # Build release
    ./gradlew assembleRelease
    
    cd ..
    
    # Vérifier que l'APK a été créé
    APK_PATH="android/app/build/outputs/apk/release/app-release.apk"
    if [ -f "$APK_PATH" ]; then
        log "SUCCESS" "✅ APK Release créé: $APK_PATH"
        
        # Informations sur l'APK
        APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
        log "INFO" "📦 Taille APK: $APK_SIZE"
        
        # Vérifier la signature
        if command -v jarsigner &> /dev/null; then
            if jarsigner -verify "$APK_PATH" &> /dev/null; then
                log "SUCCESS" "✅ APK correctement signé"
            else
                log "WARNING" "⚠️ APK non signé ou signature invalide"
            fi
        fi
        
        # Copier l'APK vers la racine avec un nom explicite
        cp "$APK_PATH" "yobalema-android-v$(date +%Y%m%d).apk"
        log "INFO" "📱 APK copié: yobalema-android-v$(date +%Y%m%d).apk"
        
    else
        log "ERROR" "❌ Échec de création de l'APK Release"
        exit 1
    fi
}

# Génération du bundle AAB (pour Play Store)
build_bundle() {
    log "INFO" "📦 Génération du Bundle AAB..."
    
    cd android
    
    # Build bundle
    ./gradlew bundleRelease
    
    cd ..
    
    # Vérifier que le bundle a été créé
    AAB_PATH="android/app/build/outputs/bundle/release/app-release.aab"
    if [ -f "$AAB_PATH" ]; then
        log "SUCCESS" "✅ Bundle AAB créé: $AAB_PATH"
        
        # Informations sur le bundle
        AAB_SIZE=$(du -h "$AAB_PATH" | cut -f1)
        log "INFO" "📦 Taille Bundle: $AAB_SIZE"
        
        # Copier le bundle vers la racine
        cp "$AAB_PATH" "yobalema-android-bundle-v$(date +%Y%m%d).aab"
        log "INFO" "📱 Bundle copié: yobalema-android-bundle-v$(date +%Y%m%d).aab"
        
        log "INFO" "💡 Le bundle AAB est recommandé pour le Google Play Store"
        
    else
        log "ERROR" "❌ Échec de création du Bundle AAB"
        exit 1
    fi
}

# Tests de l'APK
test_apk() {
    log "INFO" "🧪 Tests de l'APK..."
    
    APK_PATH="android/app/build/outputs/apk/${BUILD_TYPE}/app-${BUILD_TYPE}.apk"
    
    if [ ! -f "$APK_PATH" ]; then
        log "ERROR" "APK non trouvé: $APK_PATH"
        return 1
    fi
    
    # Analyser l'APK avec aapt si disponible
    if command -v aapt &> /dev/null; then
        log "INFO" "📋 Informations APK:"
        
        # Package info
        PACKAGE_INFO=$(aapt dump badging "$APK_PATH" | head -1)
        echo "  📦 $PACKAGE_INFO"
        
        # Permissions
        PERMISSIONS=$(aapt dump permissions "$APK_PATH" | grep "uses-permission" | wc -l)
        echo "  🔐 Permissions: $PERMISSIONS"
        
        # Taille décompressée
        UNCOMPRESSED_SIZE=$(aapt dump configurations "$APK_PATH" | grep "densities:" | wc -l)
        echo "  📏 Configurations: $UNCOMPRESSED_SIZE"
        
    else
        log "WARNING" "aapt non disponible pour l'analyse détaillée"
    fi
    
    # Vérifier la structure de l'APK
    if command -v unzip &> /dev/null; then
        log "INFO" "📁 Contenu APK:"
        unzip -l "$APK_PATH" | grep -E "(assets|META-INF|classes)" | head -5
        echo "  ..."
    fi
    
    log "SUCCESS" "✅ Tests APK terminés"
}

# Nettoyage
cleanup() {
    log "INFO" "🧹 Nettoyage..."
    
    if [ -d "android" ]; then
        cd android
        ./gradlew clean &> /dev/null || true
        cd ..
    fi
    
    # Supprimer les fichiers temporaires
    rm -f *.tmp
    
    log "SUCCESS" "✅ Nettoyage terminé"
}

# Instructions post-build
show_instructions() {
    log "INFO" "📚 Instructions post-build:"
    log "INFO" ""
    
    if [ "$BUILD_TYPE" = "debug" ]; then
        log "INFO" "🔧 Build Debug créé pour les tests:"
        log "INFO" "   - Installer: adb install android/app/build/outputs/apk/debug/app-debug.apk"
        log "INFO" "   - Débugger: chrome://inspect dans Chrome"
        log "INFO" "   - Logs: adb logcat | grep Capacitor"
        
    else
        log "INFO" "🚀 Build Release créé pour la production:"
        log "INFO" "   - APK: yobalema-android-v$(date +%Y%m%d).apk"
        
        if [ -f "yobalema-android-bundle-v$(date +%Y%m%d).aab" ]; then
            log "INFO" "   - Bundle: yobalema-android-bundle-v$(date +%Y%m%d).aab (recommandé Play Store)"
        fi
        
        log "INFO" ""
        log "INFO" "📱 Publication Google Play Store:"
        log "INFO" "   1. Créer un compte développeur (25$ une fois)"
        log "INFO" "   2. Créer une nouvelle app sur play.google.com/console"
        log "INFO" "   3. Uploader le bundle AAB"
        log "INFO" "   4. Remplir les métadonnées et screenshots"
        log "INFO" "   5. Soumettre pour review"
    fi
    
    log "INFO" ""
    log "INFO" "🔗 Ressources utiles:"
    log "INFO" "   - Capacitor Android: https://capacitorjs.com/docs/android"
    log "INFO" "   - Google Play Console: https://play.google.com/console"
    log "INFO" "   - Android Debug: https://developer.android.com/studio/debug"
}

# Fonction principale
main() {
    log "INFO" "🤖 Build Android Yobaléma PWA"
    log "INFO" "Type de build: $BUILD_TYPE"
    log "INFO" "================================"
    
    check_prerequisites
    prepare_build
    
    case $BUILD_TYPE in
        "debug")
            build_debug
            ;;
        "release")
            build_release
            build_bundle
            ;;
        *)
            log "ERROR" "Type de build invalide: $BUILD_TYPE"
            log "INFO" "Usage: $0 [debug|release]"
            exit 1
            ;;
    esac
    
    test_apk
    show_instructions
    
    log "SUCCESS" "🎉 Build Android terminé avec succès!"
}

# Gestion des erreurs
trap 'log "ERROR" "❌ Erreur durant le build Android"; cleanup; exit 1' ERR

# Gestion de l'interruption
trap 'log "WARNING" "⚠️ Build interrompu par l'utilisateur"; cleanup; exit 130' INT

# Exécution
main "$@"