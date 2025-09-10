import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'sn.yobalema.app',
  appName: 'Yobaléma',
  webDir: 'app',
  server: {
    androidScheme: 'https',
    // Pour le développement, décommenter la ligne suivante
    // url: 'http://localhost:8001',
    // cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#F8F9FA',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      androidSpinnerStyle: 'large',
      iosSpinnerStyle: 'small',
      spinnerColor: '#FF7A00',
      splashFullScreen: true,
      splashImmersive: true
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#FF7A00',
      sound: 'beep.wav'
    },
    Geolocation: {
      permissions: {
        location: 'always'
      }
    },
    Camera: {
      permissions: {
        camera: 'required',
        photos: 'required'
      }
    },
    StatusBar: {
      style: 'light',
      backgroundColor: '#FF7A00'
    },
    Keyboard: {
      resize: 'body',
      style: 'dark',
      resizeOnFullScreen: true
    },
    App: {
      launchUrl: 'https://yobalema.sn'
    }
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: false, // true pour debug
    appendUserAgent: 'YobalemaApp/1.0.0',
    overrideUserAgent: undefined,
    backgroundColor: '#F8F9FA',
    loggingBehavior: 'none', // 'debug' pour développement
    useLegacyBridge: false
  },
  ios: {
    scheme: 'Yobalema',
    contentInset: 'automatic',
    scrollEnabled: true,
    backgroundColor: '#F8F9FA',
    handleApplicationNotifications: true,
    limitsNavigationsToAppBoundDomains: true,
    presentationStyle: 'fullscreen'
  }
};

export default config;