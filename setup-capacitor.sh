#!/bin/bash

# Script d'installation et configuration Capacitor pour Yobaléma PWA
# Usage: ./setup-capacitor.sh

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
    log "INFO" "🔍 Vérification des prérequis..."
    
    # Node.js
    if ! command -v node &> /dev/null; then
        log "ERROR" "Node.js n'est pas installé. Installez Node.js 16+ depuis https://nodejs.org"
        exit 1
    fi
    
    local node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$node_version" -lt 16 ]; then
        log "ERROR" "Node.js version 16+ requis. Version actuelle: $(node -v)"
        exit 1
    fi
    
    # npm
    if ! command -v npm &> /dev/null; then
        log "ERROR" "npm n'est pas installé"
        exit 1
    fi
    
    log "SUCCESS" "✅ Node.js $(node -v) et npm $(npm -v) installés"
}

# Installation de Capacitor
install_capacitor() {
    log "INFO" "📦 Installation de Capacitor..."
    
    # Core Capacitor
    npm install @capacitor/core @capacitor/cli
    
    # Plateformes
    npm install @capacitor/android @capacitor/ios
    
    # Plugins essentiels
    npm install @capacitor/geolocation
    npm install @capacitor/push-notifications
    npm install @capacitor/local-notifications
    npm install @capacitor/camera
    npm install @capacitor/filesystem
    npm install @capacitor/share
    npm install @capacitor/status-bar
    npm install @capacitor/splash-screen
    npm install @capacitor/network
    npm install @capacitor/device
    npm install @capacitor/app
    npm install @capacitor/keyboard
    npm install @capacitor/haptics
    npm install @capacitor/toast
    
    # Plugins communautaires
    npm install @capacitor-community/in-app-purchases
    npm install @capacitor-community/background-mode
    npm install @capacitor-community/sqlite
    
    log "SUCCESS" "✅ Capacitor et plugins installés"
}

# Initialisation de Capacitor
init_capacitor() {
    log "INFO" "🚀 Initialisation de Capacitor..."
    
    # Initialiser Capacitor
    npx cap init yobalema sn.yobalema.app --web-dir=app
    
    log "SUCCESS" "✅ Capacitor initialisé"
}

# Ajout des plateformes
add_platforms() {
    log "INFO" "📱 Ajout des plateformes..."
    
    # Android
    log "INFO" "Ajout de la plateforme Android..."
    npx cap add android
    
    # iOS (seulement sur macOS)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        log "INFO" "Ajout de la plateforme iOS..."
        npx cap add ios
    else
        log "WARNING" "iOS non disponible sur cette plateforme (macOS requis)"
    fi
    
    log "SUCCESS" "✅ Plateformes ajoutées"
}

# Configuration Android
configure_android() {
    log "INFO" "🤖 Configuration Android..."
    
    # Vérifier si Android Studio est installé
    if ! command -v android &> /dev/null && [ ! -d "$HOME/Android/Sdk" ]; then
        log "WARNING" "Android Studio non détecté. Installez-le depuis https://developer.android.com/studio"
        log "INFO" "Variables d'environnement requises:"
        log "INFO" "export ANDROID_HOME=\$HOME/Android/Sdk"
        log "INFO" "export PATH=\$PATH:\$ANDROID_HOME/tools:\$ANDROID_HOME/platform-tools"
    fi
    
    # Créer les icônes Android
    mkdir -p android/app/src/main/res/drawable
    mkdir -p android/app/src/main/res/mipmap-hdpi
    mkdir -p android/app/src/main/res/mipmap-mdpi
    mkdir -p android/app/src/main/res/mipmap-xhdpi
    mkdir -p android/app/src/main/res/mipmap-xxhdpi
    mkdir -p android/app/src/main/res/mipmap-xxxhdpi
    
    # Configuration des permissions Android
    cat > android/app/src/main/AndroidManifest.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="sn.yobalema.app">

    <!-- Permissions Yobaléma -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
    
    <!-- Géolocalisation -->
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
    
    <!-- Caméra et stockage -->
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"/>
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    
    <!-- Notifications -->
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="com.google.android.c2dm.permission.RECEIVE" />
    
    <!-- Téléphone (pour les appels d'urgence) -->
    <uses-permission android:name="android.permission.CALL_PHONE" />
    
    <!-- Fonctionnalités requises -->
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.location" android:required="true" />
    <uses-feature android:name="android.hardware.location.gps" android:required="true" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="true">

        <activity
            android:exported="true"
            android:launchMode="singleTask"
            android:name="sn.yobalema.app.MainActivity"
            android:theme="@style/AppTheme.NoActionBarLaunch">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <!-- Deep links -->
            <intent-filter android:autoVerify="true">
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="https" android:host="yobalema.sn" />
            </intent-filter>

        </activity>

        <!-- Firebase Messaging Service -->
        <service
            android:name=".FirebaseMessagingService"
            android:exported="false">
            <intent-filter>
                <action android:name="com.google.firebase.MESSAGING_EVENT" />
            </intent-filter>
        </service>

        <!-- Provider pour partage de fichiers -->
        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="sn.yobalema.app.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths" />
        </provider>

    </application>
</manifest>
EOF

    log "SUCCESS" "✅ Configuration Android terminée"
}

# Configuration iOS
configure_ios() {
    if [[ "$OSTYPE" != "darwin"* ]]; then
        log "WARNING" "Configuration iOS ignorée (macOS requis)"
        return
    fi
    
    log "INFO" "🍎 Configuration iOS..."
    
    # Vérifier Xcode
    if ! command -v xcodebuild &> /dev/null; then
        log "WARNING" "Xcode non installé. Installez-le depuis l'App Store"
        return
    fi
    
    # Configuration Info.plist
    cat > ios/App/App/Info.plist << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleDevelopmentRegion</key>
    <string>fr</string>
    <key>CFBundleDisplayName</key>
    <string>Yobaléma</string>
    <key>CFBundleExecutable</key>
    <string>$(EXECUTABLE_NAME)</string>
    <key>CFBundleIdentifier</key>
    <string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
    <key>CFBundleInfoDictionaryVersion</key>
    <string>6.0</string>
    <key>CFBundleName</key>
    <string>$(PRODUCT_NAME)</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>$(MARKETING_VERSION)</string>
    <key>CFBundleVersion</key>
    <string>$(CURRENT_PROJECT_VERSION)</string>
    <key>LSRequiresIPhoneOS</key>
    <true/>
    
    <!-- Permissions -->
    <key>NSLocationWhenInUseUsageDescription</key>
    <string>Yobaléma utilise votre position pour trouver des trajets à proximité et faciliter les points de rendez-vous.</string>
    <key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
    <string>Yobaléma utilise votre position pour le suivi en temps réel des trajets et la sécurité des passagers.</string>
    <key>NSCameraUsageDescription</key>
    <string>Yobaléma utilise l'appareil photo pour prendre des photos de profil et documenter les trajets.</string>
    <key>NSPhotoLibraryUsageDescription</key>
    <string>Yobaléma accède à vos photos pour sélectionner une photo de profil.</string>
    
    <!-- Configuration app -->
    <key>UILaunchStoryboardName</key>
    <string>LaunchScreen</string>
    <key>UIMainStoryboardFile</key>
    <string>Main</string>
    <key>UIRequiredDeviceCapabilities</key>
    <array>
        <string>armv7</string>
    </array>
    <key>UISupportedInterfaceOrientations</key>
    <array>
        <string>UIInterfaceOrientationPortrait</string>
        <string>UIInterfaceOrientationLandscapeLeft</string>
        <string>UIInterfaceOrientationLandscapeRight</string>
    </array>
    <key>UISupportedInterfaceOrientations~ipad</key>
    <array>
        <string>UIInterfaceOrientationPortrait</string>
        <string>UIInterfaceOrientationPortraitUpsideDown</string>
        <string>UIInterfaceOrientationLandscapeLeft</string>
        <string>UIInterfaceOrientationLandscapeRight</string>
    </array>
    
    <!-- URL Schemes -->
    <key>CFBundleURLTypes</key>
    <array>
        <dict>
            <key>CFBundleURLName</key>
            <string>sn.yobalema.app</string>
            <key>CFBundleURLSchemes</key>
            <array>
                <string>yobalema</string>
            </array>
        </dict>
    </array>
    
    <!-- App Transport Security -->
    <key>NSAppTransportSecurity</key>
    <dict>
        <key>NSAllowsArbitraryLoads</key>
        <true/>
    </dict>
    
</dict>
</plist>
EOF

    log "SUCCESS" "✅ Configuration iOS terminée"
}

# Création du service d'adaptation Capacitor
create_capacitor_adapter() {
    log "INFO" "🔧 Création du service d'adaptation Capacitor..."
    
    mkdir -p app/src/services
    
    cat > app/src/services/capacitor-adapter.js << 'EOF'
// Service d'adaptation Capacitor pour Yobaléma PWA
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Toast } from '@capacitor/toast';
import { Network } from '@capacitor/network';
import { Device } from '@capacitor/device';

export class CapacitorAdapter {
  static isNative() {
    return Capacitor.isNativePlatform();
  }

  static getPlatform() {
    return Capacitor.getPlatform();
  }

  // === GÉOLOCALISATION ===
  static async getCurrentPosition() {
    if (this.isNative()) {
      try {
        const coordinates = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 10000
        });
        return {
          lat: coordinates.coords.latitude,
          lng: coordinates.coords.longitude,
          accuracy: coordinates.coords.accuracy,
          timestamp: coordinates.timestamp
        };
      } catch (error) {
        console.error('Erreur géolocalisation native:', error);
        throw error;
      }
    } else {
      // Fallback sur l'API web
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          }),
          reject,
          { enableHighAccuracy: true, timeout: 10000 }
        );
      });
    }
  }

  static async watchPosition(callback) {
    if (this.isNative()) {
      return await Geolocation.watchPosition({
        enableHighAccuracy: true,
        timeout: 30000
      }, callback);
    } else {
      return navigator.geolocation.watchPosition(callback, null, {
        enableHighAccuracy: true,
        timeout: 30000
      });
    }
  }

  // === NOTIFICATIONS PUSH ===
  static async setupPushNotifications() {
    if (!this.isNative()) return null;

    try {
      // Demander permission
      const permission = await PushNotifications.requestPermissions();
      
      if (permission.receive === 'granted') {
        // Enregistrer pour les notifications
        await PushNotifications.register();
        
        // Écouter les événements
        PushNotifications.addListener('registration', (token) => {
          console.log('Push registration success, token: ' + token.value);
          this.sendTokenToServer(token.value);
        });

        PushNotifications.addListener('pushNotificationReceived', (notification) => {
          console.log('Push received: ', notification);
          this.showLocalNotification(notification);
        });

        PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
          console.log('Push action performed: ', notification);
          this.handleNotificationAction(notification);
        });

        return true;
      }
    } catch (error) {
      console.error('Erreur setup push notifications:', error);
    }
    
    return false;
  }

  // === NOTIFICATIONS LOCALES ===
  static async showLocalNotification(data) {
    if (this.isNative()) {
      await LocalNotifications.schedule({
        notifications: [{
          title: data.title || 'Yobaléma',
          body: data.body || 'Nouvelle notification',
          id: Date.now(),
          schedule: { at: new Date(Date.now() + 1000) },
          sound: 'beep.wav',
          attachments: data.icon ? [{ id: 'icon', url: data.icon }] : [],
          actionTypeId: 'OPEN_APP',
          extra: data.data || {}
        }]
      });
    } else {
      // Fallback sur les notifications web
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(data.title || 'Yobaléma', {
          body: data.body,
          icon: data.icon || '/app/public/icons/icon-192.png'
        });
      }
    }
  }

  // === CAMÉRA ===
  static async takePicture() {
    if (this.isNative()) {
      try {
        const image = await Camera.getPhoto({
          quality: 90,
          allowEditing: true,
          resultType: CameraResultType.Uri,
          source: CameraSource.Camera
        });
        return image.webPath;
      } catch (error) {
        console.error('Erreur caméra:', error);
        return null;
      }
    } else {
      // Fallback sur input file
      return this.webCameraFallback();
    }
  }

  static async selectFromGallery() {
    if (this.isNative()) {
      try {
        const image = await Camera.getPhoto({
          quality: 90,
          allowEditing: true,
          resultType: CameraResultType.Uri,
          source: CameraSource.Photos
        });
        return image.webPath;
      } catch (error) {
        console.error('Erreur galerie:', error);
        return null;
      }
    } else {
      return this.webCameraFallback();
    }
  }

  // === PARTAGE ===
  static async shareTrip(tripData) {
    const shareData = {
      title: 'Trajet Yobaléma',
      text: `Rejoignez-moi pour ce trajet ${tripData.from} → ${tripData.to}`,
      url: `https://yobalema.sn/app/index.html#/trip/${tripData.id}`,
      dialogTitle: 'Partager ce trajet'
    };

    if (this.isNative()) {
      try {
        await Share.share(shareData);
        return true;
      } catch (error) {
        console.error('Erreur partage natif:', error);
      }
    }
    
    // Fallback sur Web Share API
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return true;
      } catch (error) {
        console.error('Erreur Web Share API:', error);
      }
    }
    
    // Fallback copie dans le presse-papier
    try {
      await navigator.clipboard.writeText(shareData.url);
      this.showToast('Lien copié dans le presse-papier');
      return true;
    } catch (error) {
      console.error('Erreur copie presse-papier:', error);
      return false;
    }
  }

  // === INTERFACE UTILISATEUR ===
  static async setStatusBarStyle(style = 'light') {
    if (this.isNative()) {
      await StatusBar.setStyle({ style: style === 'light' ? Style.Light : Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#FF7A00' });
    }
  }

  static async showToast(message, duration = 'short') {
    if (this.isNative()) {
      await Toast.show({
        text: message,
        duration: duration,
        position: 'bottom'
      });
    } else {
      // Fallback toast web simple
      const toast = document.createElement('div');
      toast.textContent = message;
      toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
      `;
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), duration === 'long' ? 3500 : 2000);
    }
  }

  static async hapticFeedback(style = 'medium') {
    if (this.isNative()) {
      const impactStyle = style === 'light' ? ImpactStyle.Light : 
                         style === 'heavy' ? ImpactStyle.Heavy : ImpactStyle.Medium;
      await Haptics.impact({ style: impactStyle });
    }
  }

  // === RÉSEAU ===
  static async getNetworkStatus() {
    if (this.isNative()) {
      return await Network.getStatus();
    } else {
      return {
        connected: navigator.onLine,
        connectionType: 'unknown'
      };
    }
  }

  static addNetworkListener(callback) {
    if (this.isNative()) {
      return Network.addListener('networkStatusChange', callback);
    } else {
      const handler = () => callback({ connected: navigator.onLine });
      window.addEventListener('online', handler);
      window.addEventListener('offline', handler);
      return { remove: () => {
        window.removeEventListener('online', handler);
        window.removeEventListener('offline', handler);
      }};
    }
  }

  // === INFORMATIONS APPAREIL ===
  static async getDeviceInfo() {
    if (this.isNative()) {
      return await Device.getInfo();
    } else {
      return {
        platform: 'web',
        operatingSystem: navigator.platform,
        osVersion: 'unknown',
        manufacturer: 'unknown',
        model: 'unknown',
        isVirtual: false
      };
    }
  }

  // === MÉTHODES PRIVÉES ===
  static async sendTokenToServer(token) {
    try {
      await fetch('/api/push-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          token, 
          platform: this.getPlatform(),
          deviceInfo: await this.getDeviceInfo()
        })
      });
    } catch (error) {
      console.error('Erreur envoi token:', error);
    }
  }

  static handleNotificationAction(notification) {
    // Gérer les actions de notification
    const data = notification.notification.data;
    if (data.url) {
      window.location.href = data.url;
    }
  }

  static webCameraFallback() {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.capture = 'environment';
      
      input.onchange = (event) => {
        const file = event.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.readAsDataURL(file);
        } else {
          resolve(null);
        }
      };
      
      input.click();
    });
  }
}

// Initialisation automatique
document.addEventListener('DOMContentLoaded', async () => {
  if (CapacitorAdapter.isNative()) {
    console.log('🚀 Yobaléma App Native initialisée');
    
    // Configuration initiale
    await CapacitorAdapter.setStatusBarStyle('light');
    await CapacitorAdapter.setupPushNotifications();
    
    // Écouter les changements de réseau
    CapacitorAdapter.addNetworkListener((status) => {
      console.log('Statut réseau:', status);
      if (!status.connected) {
        CapacitorAdapter.showToast('Connexion internet perdue', 'long');
      }
    });
    
    console.log('📱 Plateforme:', CapacitorAdapter.getPlatform());
    console.log('📊 Info appareil:', await CapacitorAdapter.getDeviceInfo());
  }
});

// Export global pour compatibilité
window.CapacitorAdapter = CapacitorAdapter;
EOF

    log "SUCCESS" "✅ Service d'adaptation Capacitor créé"
}

# Création des scripts de build
create_build_scripts() {
    log "INFO" "📝 Création des scripts de build..."
    
    # Script de build Android
    cat > build-android.sh << 'EOF'
#!/bin/bash

echo "🤖 Build Android Yobaléma..."

# Copier les assets web
npx cap copy android

# Synchroniser les plugins
npx cap sync android

# Build de développement
echo "Build de développement..."
cd android
./gradlew assembleDebug
cd ..

echo "✅ APK de développement créé: android/app/build/outputs/apk/debug/app-debug.apk"

# Build de production (optionnel)
read -p "Créer aussi le build de production? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Build de production..."
    cd android
    ./gradlew assembleRelease
    cd ..
    echo "✅ APK de production créé: android/app/build/outputs/apk/release/app-release-unsigned.apk"
    echo "⚠️  N'oubliez pas de signer l'APK pour le Play Store"
fi
EOF

    # Script de build iOS
    cat > build-ios.sh << 'EOF'
#!/bin/bash

if [[ "$OSTYPE" != "darwin"* ]]; then
    echo "❌ Build iOS disponible seulement sur macOS"
    exit 1
fi

echo "🍎 Build iOS Yobaléma..."

# Copier les assets web
npx cap copy ios

# Synchroniser les plugins
npx cap sync ios

# Ouvrir Xcode
echo "📱 Ouverture de Xcode..."
npx cap open ios

echo "✅ Projet iOS ouvert dans Xcode"
echo "📝 Étapes suivantes dans Xcode:"
echo "   1. Sélectionner votre équipe de développement"
echo "   2. Configurer le Bundle Identifier"
echo "   3. Build et Run sur simulateur/appareil"
echo "   4. Archive pour l'App Store"
EOF

    chmod +x build-android.sh build-ios.sh
    
    log "SUCCESS" "✅ Scripts de build créés"
}

# Fonction principale
main() {
    log "INFO" "🚀 Configuration Capacitor pour Yobaléma PWA"
    
    check_prerequisites
    install_capacitor
    init_capacitor
    add_platforms
    configure_android
    configure_ios
    create_capacitor_adapter
    create_build_scripts
    
    log "SUCCESS" "🎉 Configuration Capacitor terminée!"
    log "INFO" ""
    log "INFO" "📱 Prochaines étapes:"
    log "INFO" "   1. Modifier app/src/services/capacitor-adapter.js si nécessaire"
    log "INFO" "   2. Tester sur navigateur: npm start"
    log "INFO" "   3. Build Android: ./build-android.sh"
    log "INFO" "   4. Build iOS: ./build-ios.sh (macOS uniquement)"
    log "INFO" ""
    log "INFO" "📚 Documentation:"
    log "INFO" "   - Capacitor: https://capacitorjs.com/docs"
    log "INFO" "   - Android: https://capacitorjs.com/docs/android"
    log "INFO" "   - iOS: https://capacitorjs.com/docs/ios"
}

# Gestion des erreurs
trap 'log "ERROR" "❌ Erreur durant la configuration. Vérifiez les logs."; exit 1' ERR

# Exécution
main "$@"