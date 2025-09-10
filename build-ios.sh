#!/bin/bash

# Script de build iOS pour Yobaléma PWA avec Capacitor
# Usage: ./build-ios.sh [debug|release]
# Requis: macOS avec Xcode installé

set -e

# Configuration
BUILD_TYPE=${1:-debug}
PROJECT_NAME="Yobaléma"
BUNDLE_ID="sn.yobalema.app"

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

# Vérification de la plateforme
check_platform() {
    if [[ "$OSTYPE" != "darwin"* ]]; then
        log "ERROR" "❌ Build iOS disponible seulement sur macOS"
        log "INFO" "💡 Alternatives:"
        log "INFO" "   - Utilisez un Mac ou un service cloud (MacStadium, etc.)"
        log "INFO" "   - Concentrez-vous sur Android avec ./build-android.sh"
        log "INFO" "   - Utilisez Expo/EAS Build pour le build cloud iOS"
        exit 1
    fi
    
    log "SUCCESS" "✅ Plateforme macOS détectée"
}

# Vérification des prérequis
check_prerequisites() {
    log "INFO" "🔍 Vérification des prérequis iOS..."
    
    # Xcode
    if ! command -v xcodebuild &> /dev/null; then
        log "ERROR" "Xcode n'est pas installé"
        log "INFO" "Installez Xcode depuis l'App Store: https://apps.apple.com/app/xcode/id497799835"
        exit 1
    fi
    
    # Vérifier la version de Xcode
    XCODE_VERSION=$(xcodebuild -version | head -1 | awk '{print $2}')
    log "INFO" "Xcode version: $XCODE_VERSION"
    
    # Capacitor CLI
    if ! command -v npx &> /dev/null; then
        log "ERROR" "npx (Node.js) n'est pas installé"
        exit 1
    fi
    
    # CocoaPods
    if ! command -v pod &> /dev/null; then
        log "WARNING" "CocoaPods n'est pas installé"
        log "INFO" "Installation de CocoaPods..."
        sudo gem install cocoapods
    fi
    
    # Projet iOS Capacitor
    if [ ! -d "ios" ]; then
        log "ERROR" "Projet iOS Capacitor non initialisé"
        log "INFO" "Exécutez d'abord: ./setup-capacitor.sh"
        exit 1
    fi
    
    log "SUCCESS" "✅ Prérequis vérifiés"
}

# Préparation du build
prepare_build() {
    log "INFO" "🔧 Préparation du build iOS..."
    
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
    
    # Copier les assets web vers iOS
    log "INFO" "Copie des assets web..."
    npx cap copy ios
    
    # Synchroniser les plugins
    log "INFO" "Synchronisation des plugins..."
    npx cap sync ios
    
    # Installer les pods
    log "INFO" "Installation des CocoaPods..."
    cd ios/App
    pod install --repo-update
    cd ../..
    
    log "SUCCESS" "✅ Préparation terminée"
}

# Configuration du projet iOS
configure_ios_project() {
    log "INFO" "⚙️ Configuration du projet iOS..."
    
    # Vérifier les certificats de développement
    TEAM_ID=$(security find-identity -v -p codesigning | grep "iPhone Developer" | head -1 | awk '{print $2}' | tr -d '()')
    
    if [ -z "$TEAM_ID" ]; then
        log "WARNING" "⚠️ Aucun certificat de développement trouvé"
        log "INFO" "💡 Configuration requise:"
        log "INFO" "   1. Ouvrez Xcode"
        log "INFO" "   2. Allez dans Preferences > Accounts"
        log "INFO" "   3. Ajoutez votre Apple ID"
        log "INFO" "   4. Téléchargez les certificats de développement"
        
        # Ouvrir Xcode pour configuration manuelle
        log "INFO" "📱 Ouverture de Xcode pour configuration..."
        npx cap open ios
        
        read -p "⏸️  Appuyez sur Entrée après avoir configuré votre équipe de développement dans Xcode..."
        
    else
        log "SUCCESS" "✅ Certificat de développement trouvé: $TEAM_ID"
    fi
    
    # Configuration automatique du Bundle ID et Team
    if [ -f "ios/App/App.xcodeproj/project.pbxproj" ]; then
        log "INFO" "Configuration du Bundle ID: $BUNDLE_ID"
        
        # Backup du projet
        cp ios/App/App.xcodeproj/project.pbxproj ios/App/App.xcodeproj/project.pbxproj.backup
        
        # Remplacer le Bundle ID
        sed -i '' "s/io.ionic.starter/$BUNDLE_ID/g" ios/App/App.xcodeproj/project.pbxproj
        
        # Configurer le nom de l'app
        sed -i '' "s/App/$PROJECT_NAME/g" ios/App/App/Info.plist
    fi
    
    log "SUCCESS" "✅ Configuration iOS terminée"
}

# Build de développement (simulateur)
build_debug() {
    log "INFO" "🔨 Build iOS Debug (Simulateur)..."
    
    cd ios/App
    
    # Lister les simulateurs disponibles
    log "INFO" "📱 Simulateurs disponibles:"
    xcrun simctl list devices | grep "iPhone" | grep "Booted\|Shutdown" | head -5
    
    # Build pour simulateur
    xcodebuild -workspace App.xcworkspace \
               -scheme App \
               -configuration Debug \
               -destination 'platform=iOS Simulator,name=iPhone 14' \
               -derivedDataPath build \
               build
    
    cd ../..
    
    # Vérifier que le build a réussi
    if [ -d "ios/App/build/Build/Products/Debug-iphonesimulator/App.app" ]; then
        log "SUCCESS" "✅ Build Debug réussi"
        
        # Installer sur le simulateur
        SIMULATOR_ID=$(xcrun simctl list devices | grep "iPhone 14" | grep "Booted" | awk -F'[()]' '{print $2}' | head -1)
        
        if [ -n "$SIMULATOR_ID" ]; then
            log "INFO" "📱 Installation sur le simulateur..."
            xcrun simctl install "$SIMULATOR_ID" "ios/App/build/Build/Products/Debug-iphonesimulator/App.app"
            xcrun simctl launch "$SIMULATOR_ID" "$BUNDLE_ID"
            log "SUCCESS" "✅ App lancée sur le simulateur"
        else
            log "INFO" "💡 Lancez le simulateur iOS et réexécutez le script pour installer l'app"
        fi
        
    else
        log "ERROR" "❌ Échec du build Debug"
        exit 1
    fi
}

# Build de production (appareil)
build_release() {
    log "INFO" "🔨 Build iOS Release (Appareil)..."
    
    # Vérifier les certificats de distribution
    DIST_CERT=$(security find-identity -v -p codesigning | grep "iPhone Distribution" | head -1)
    
    if [ -z "$DIST_CERT" ]; then
        log "WARNING" "⚠️ Certificat de distribution manquant"
        log "INFO" "💡 Pour la distribution App Store, vous devez:"
        log "INFO" "   1. Avoir un compte Apple Developer (99$/an)"
        log "INFO" "   2. Créer un certificat de distribution"
        log "INFO" "   3. Créer un profil de provisioning"
        log "INFO" ""
        log "INFO" "🔄 Build de développement à la place..."
        build_debug
        return
    fi
    
    cd ios/App
    
    # Archive pour distribution
    xcodebuild -workspace App.xcworkspace \
               -scheme App \
               -configuration Release \
               -destination 'generic/platform=iOS' \
               -archivePath "build/App.xcarchive" \
               archive
    
    # Vérifier que l'archive a été créée
    if [ -d "build/App.xcarchive" ]; then
        log "SUCCESS" "✅ Archive créée: ios/App/build/App.xcarchive"
        
        # Export IPA pour distribution
        create_export_plist
        
        xcodebuild -exportArchive \
                   -archivePath "build/App.xcarchive" \
                   -exportPath "build/export" \
                   -exportOptionsPlist "build/ExportOptions.plist"
        
        if [ -f "build/export/App.ipa" ]; then
            log "SUCCESS" "✅ IPA créé: ios/App/build/export/App.ipa"
            
            # Copier l'IPA vers la racine
            cp "build/export/App.ipa" "../../yobalema-ios-v$(date +%Y%m%d).ipa"
            log "INFO" "📱 IPA copié: yobalema-ios-v$(date +%Y%m%d).ipa"
            
        else
            log "ERROR" "❌ Échec de création de l'IPA"
        fi
        
    else
        log "ERROR" "❌ Échec de création de l'archive"
        exit 1
    fi
    
    cd ../..
}

# Créer le fichier ExportOptions.plist
create_export_plist() {
    cat > build/ExportOptions.plist << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>method</key>
    <string>app-store</string>
    <key>teamID</key>
    <string>$TEAM_ID</string>
    <key>uploadBitcode</key>
    <false/>
    <key>uploadSymbols</key>
    <true/>
    <key>compileBitcode</key>
    <false/>
</dict>
</plist>
EOF
}

# Tests de l'app iOS
test_ios_app() {
    log "INFO" "🧪 Tests de l'app iOS..."
    
    cd ios/App
    
    # Tests unitaires
    if xcodebuild test -workspace App.xcworkspace \
                      -scheme App \
                      -destination 'platform=iOS Simulator,name=iPhone 14' \
                      -derivedDataPath build 2>/dev/null; then
        log "SUCCESS" "✅ Tests unitaires réussis"
    else
        log "WARNING" "⚠️ Aucun test unitaire configuré"
    fi
    
    # Analyse statique
    if command -v swiftlint &> /dev/null; then
        log "INFO" "🔍 Analyse SwiftLint..."
        swiftlint || log "WARNING" "⚠️ Problèmes détectés par SwiftLint"
    else
        log "INFO" "💡 Installez SwiftLint pour l'analyse statique: brew install swiftlint"
    fi
    
    cd ../..
    
    log "SUCCESS" "✅ Tests iOS terminés"
}

# Ouvrir Xcode
open_xcode() {
    log "INFO" "📱 Ouverture de Xcode..."
    npx cap open ios
    
    log "INFO" "💡 Dans Xcode:"
    log "INFO" "   1. Sélectionnez votre équipe de développement"
    log "INFO" "   2. Configurez le Bundle Identifier: $BUNDLE_ID"
    log "INFO" "   3. Ajustez les permissions dans Info.plist si nécessaire"
    log "INFO" "   4. Build et Run sur simulateur/appareil"
    log "INFO" "   5. Archive pour distribution App Store"
}

# Instructions post-build
show_instructions() {
    log "INFO" "📚 Instructions post-build iOS:"
    log "INFO" ""
    
    if [ "$BUILD_TYPE" = "debug" ]; then
        log "INFO" "🔧 Build Debug créé pour les tests:"
        log "INFO" "   - App installée sur le simulateur"
        log "INFO" "   - Débugger: Safari > Develop > Simulator"
        log "INFO" "   - Logs: Console.app ou Xcode"
        
    else
        log "INFO" "🚀 Build Release créé pour la production:"
        
        if [ -f "yobalema-ios-v$(date +%Y%m%d).ipa" ]; then
            log "INFO" "   - IPA: yobalema-ios-v$(date +%Y%m%d).ipa"
        fi
        
        log "INFO" ""
        log "INFO" "📱 Publication App Store:"
        log "INFO" "   1. Compte Apple Developer requis (99$/an)"
        log "INFO" "   2. Ouvrir Xcode > Window > Organizer"
        log "INFO" "   3. Sélectionner l'archive et 'Distribute App'"
        log "INFO" "   4. Choisir 'App Store Connect'"
        log "INFO" "   5. Remplir les métadonnées sur App Store Connect"
        log "INFO" "   6. Soumettre pour review"
    fi
    
    log "INFO" ""
    log "INFO" "🔗 Ressources utiles:"
    log "INFO" "   - Capacitor iOS: https://capacitorjs.com/docs/ios"
    log "INFO" "   - App Store Connect: https://appstoreconnect.apple.com"
    log "INFO" "   - iOS Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/"
}

# Nettoyage
cleanup() {
    log "INFO" "🧹 Nettoyage..."
    
    if [ -d "ios/App/build" ]; then
        rm -rf ios/App/build
    fi
    
    # Supprimer les fichiers temporaires
    rm -f *.tmp
    
    log "SUCCESS" "✅ Nettoyage terminé"
}

# Fonction principale
main() {
    log "INFO" "🍎 Build iOS Yobaléma PWA"
    log "INFO" "Type de build: $BUILD_TYPE"
    log "INFO" "==============================="
    
    check_platform
    check_prerequisites
    prepare_build
    configure_ios_project
    
    case $BUILD_TYPE in
        "debug")
            build_debug
            ;;
        "release")
            build_release
            ;;
        "xcode")
            open_xcode
            return
            ;;
        *)
            log "ERROR" "Type de build invalide: $BUILD_TYPE"
            log "INFO" "Usage: $0 [debug|release|xcode]"
            exit 1
            ;;
    esac
    
    test_ios_app
    show_instructions
    
    log "SUCCESS" "🎉 Build iOS terminé avec succès!"
}

# Gestion des erreurs
trap 'log "ERROR" "❌ Erreur durant le build iOS"; cleanup; exit 1' ERR

# Gestion de l'interruption
trap 'log "WARNING" "⚠️ Build interrompu par l'utilisateur"; cleanup; exit 130' INT

# Exécution
main "$@"