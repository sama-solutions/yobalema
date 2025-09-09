# 🚗 Yobaléma PWA - Application de Covoiturage Sénégalaise

[![Version](https://img.shields.io/badge/version-1.2.0-blue.svg)](https://github.com/yobalema/yobalema-pwa)
[![Status](https://img.shields.io/badge/status-Production%20Ready-green.svg)](http://192.168.1.110:8001/app/index.html)
[![Mobile](https://img.shields.io/badge/mobile-optimized-brightgreen.svg)](http://192.168.1.110:8001/test_mobile_theme.html)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> **Yobaléma** (du wolof "yobalé ma" = "emmène-moi") est une Progressive Web App (PWA) de covoiturage spécialement conçue pour le Sénégal et l'Afrique de l'Ouest.

## 🌟 Fonctionnalités

### ✅ **Fonctionnalités Implémentées**
- 🎨 **Design Neumorphique** - Interface moderne avec 10 palettes de couleurs
- 📱 **Mobile-First** - Optimisé pour smartphones et tablettes
- 🌙 **Mode Sombre/Clair** - Basculement automatique selon les préférences
- 🎯 **Responsive Design** - Adaptation automatique à tous les écrans
- 🚀 **Production Ready** - CSS optimisé, pas de dépendances CDN
- 🔧 **Diagnostic Intégré** - Outils de débogage et correction automatique

### 🚧 **En Développement**
- 🗺️ **Recherche de Trajets** - Interface de recherche avec autocomplétion
- 👥 **Authentification** - Système de connexion/inscription
- 💬 **Messagerie** - Chat en temps réel entre utilisateurs
- 📍 **Géolocalisation** - Intégration cartes et GPS
- 💳 **Paiements** - Intégration Orange Money / Wave

## 🚀 Démarrage Rapide

### 📋 Prérequis
- Python 3.6+ (pour le serveur de développement)
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Connexion Internet (pour les cartes et géolocalisation)

### ⚡ Installation Express

```bash
# 1. Cloner le projet
git clone https://github.com/yobalema/yobalema-pwa.git
cd yobalema-pwa

# 2. Démarrer le serveur (méthode recommandée)
./start_server.sh --daemon

# 3. Ouvrir l'application
# http://localhost:8001/app/index.html
```

### 🔧 Méthodes de Démarrage

#### **Méthode 1: Script Automatique (Recommandé)**
```bash
# Démarrage simple
./start_server.sh

# Démarrage en arrière-plan
./start_server.sh --daemon

# Démarrage sur un port spécifique
./start_server.sh -p 3000 --daemon

# Vérifier le statut
./start_server.sh --status

# Arrêter le serveur
./start_server.sh --stop

# Redémarrer
./start_server.sh --restart

# Corriger les problèmes et démarrer
./start_server.sh --fix
```

#### **Méthode 2: Python Direct**
```bash
# Démarrage simple
python3 -m http.server 8001 --bind 0.0.0.0 --directory .

# En arrière-plan
nohup python3 -m http.server 8001 --bind 0.0.0.0 --directory . > server.log 2>&1 &
```

## 📱 URLs d'Accès

### 🏠 **Application Principale**
- **Local**: http://localhost:8001/app/index.html
- **Réseau**: http://192.168.1.110:8001/app/index.html

### 🧪 **Pages de Test**
- **Test Production**: http://localhost:8001/test_production_ready.html
- **Test Mobile**: http://localhost:8001/test_mobile_theme.html
- **Diagnostic**: http://localhost:8001/diagnostic.html
- **Demo Couleurs**: http://localhost:8001/demo_color_options.html

## 🎨 Système de Thèmes

### 🌈 **10 Palettes de Couleurs Disponibles**

| Palette | Couleur Primaire | Couleur Secondaire | Description |
|---------|------------------|-------------------|-------------|
| **Orange Sénégal** | `#FF7A00` | `#005B7F` | Couleurs officielles (défaut) |
| **Vert Baobab** | `#2E7D32` | `#1B5E20` | Inspiration nature africaine |
| **Bleu Atlantique** | `#1976D2` | `#0D47A1` | Océan Atlantique |
| **Rouge Téranga** | `#D32F2F` | `#B71C1C` | Hospitalité sénégalaise |
| **Violet Hibiscus** | `#7B1FA2` | `#4A148C` | Fleur nationale |
| **Turquoise Casamance** | `#00796B` | `#004D40` | Région du sud |
| **Indigo Nuit** | `#303F9F` | `#1A237E` | Nuits étoilées du Sahel |
| **Rose Bougainvillier** | `#C2185B` | `#880E4F` | Fleurs tropicales |
| **Ambre Sahel** | `#FF8F00` | `#E65100` | Couchers de soleil |
| **Émeraude Sine-Saloum** | `#388E3C` | `#1B5E20` | Delta du fleuve |

### 🎯 **Fonctionnalités du Thème**
- ✅ **Basculement Automatique** - Détection mobile/desktop
- ✅ **Sauvegarde Locale** - Préférences conservées
- ✅ **Mode Neumorphique** - Design 3D moderne
- ✅ **Responsive** - Adaptation automatique
- ✅ **Accessibilité** - Contrastes optimisés

## 📱 Optimisation Mobile

### 🔧 **Corrections Appliquées**
- ✅ **Viewport Correct** - `width=device-width, initial-scale=1`
- ✅ **Font-size 16px** - Évite le zoom automatique iOS
- ✅ **Touch Targets** - Boutons minimum 44px
- ✅ **Pas de Débordement** - `overflow-x: hidden`
- ✅ **Header Responsive** - Adaptation automatique
- ✅ **Sélecteur Mobile** - Interface bottom-sheet

### 📐 **Breakpoints Responsive**
```css
/* Mobile First */
@media (max-width: 640px) { /* Smartphones */ }
@media (min-width: 641px) and (max-width: 1024px) { /* Tablettes */ }
@media (min-width: 1025px) { /* Desktop */ }
```

## 🛠️ Outils de Développement

### 🔍 **Diagnostic Automatique**
```bash
# Ouvrir la page de diagnostic
http://localhost:8001/diagnostic.html

# Ou utiliser le script Node.js
node fix_common_issues.js --check-only
node fix_common_issues.js --fix-all
```

### 📊 **Fonctionnalités du Diagnostic**
- ✅ **Test des Modules** - Vérification des imports ES6
- ✅ **Test CSS** - Validation des feuilles de style
- ✅ **Test Responsive** - Détection du type d'appareil
- ✅ **Corrections Auto** - Résolution automatique des problèmes
- ✅ **Export Rapport** - Sauvegarde des résultats

### 🔧 **Script de Correction**
```bash
# Vérification seule
node fix_common_issues.js --check-only

# Correction automatique
node fix_common_issues.js --fix-all

# Avec le script de démarrage
./start_server.sh --fix
```

## 📁 Structure du Projet

```
yobalema/
├── 📱 app/                          # Application principale
│   ├── 🏠 index.html               # Point d'entrée
│   ├── 📄 manifest.webmanifest     # Manifeste PWA
│   ├── 🖼️ public/                  # Ressources publiques
│   │   └── icons/                  # Icônes PWA
│   └── 📦 src/                     # Code source
│       ├── 🎨 styles/              # Feuilles de style
│       │   ├── production.css      # CSS de production
│       │   ├── neumorphic.css      # Styles neumorphiques
│       │   └── mobile-fixes.css    # Corrections mobiles
│       ├── 🔧 services/            # Services
│       │   └── theme.js            # Service de thème
│       ├── 🧩 components/          # Composants
│       │   ├── theme-selector.js   # Sélecteur de thème
│       │   └── mobile-theme-selector.js # Version mobile
│       └── 📄 pages/               # Pages de l'application
│           ├── search.js           # Recherche de trajets
│           ├── search-results.js   # Résultats de recherche
│           ├── trip-details.js     # Détails du trajet
│           ├── auth.js             # Authentification
│           ├── profile.js          # Profil utilisateur
│           ├── messages.js         # Messagerie
│           └── tracking.js         # Suivi en temps réel
├── 🧪 Tests et Diagnostic/
│   ├── test_production_ready.html  # Test de production
│   ├── test_mobile_theme.html      # Test mobile
│   ├── diagnostic.html             # Diagnostic complet
│   └── demo_color_options.html     # Démo des couleurs
├── 🔧 Scripts/
│   ├── start_server.sh             # Script de démarrage
│   ├── fix_common_issues.js        # Correction automatique
│   └── server.log                  # Logs du serveur
└── 📚 Documentation/
    ├── README.md                   # Ce fichier
    └── .git/                       # Historique Git
```

## 🎯 Fonctionnalités Techniques

### ⚡ **Performance**
- ✅ **CSS Optimisé** - Pas de CDN externe en production
- ✅ **ES6 Modules** - Chargement modulaire
- ✅ **Lazy Loading** - Chargement à la demande
- ✅ **Cache Intelligent** - Mise en cache des ressources
- ✅ **Compression** - Minification automatique

### 🔒 **Sécurité**
- ✅ **HTTPS Ready** - Compatible SSL/TLS
- ✅ **CSP Headers** - Content Security Policy
- ✅ **XSS Protection** - Protection contre les injections
- ✅ **CORS Configuré** - Partage de ressources sécurisé

### 📱 **PWA Features**
- ✅ **Manifeste** - Installation sur l'écran d'accueil
- ✅ **Service Worker** - Fonctionnement hors ligne
- ✅ **App Shell** - Chargement instantané
- ✅ **Push Notifications** - Notifications en temps réel (à venir)

## 🐛 Résolution des Problèmes

### ❌ **Problèmes Courants**

#### **1. Erreur "Identifier already declared"**
```bash
# Solution automatique
./start_server.sh --fix

# Ou manuellement
node fix_common_issues.js --fix-all
```

#### **2. CSS ne se charge pas**
```bash
# Vérifier les fichiers CSS
ls -la app/src/styles/

# Recharger les CSS
# Ouvrir diagnostic.html et cliquer "Recharger CSS"
```

#### **3. Serveur ne démarre pas**
```bash
# Vérifier les ports utilisés
lsof -i :8001

# Arrêter les processus conflictuels
./start_server.sh --stop

# Redémarrer
./start_server.sh --restart
```

#### **4. Application ne fonctionne pas sur mobile**
```bash
# Tester la version mobile
http://localhost:8001/test_mobile_theme.html

# Vérifier les corrections mobiles
curl -I http://localhost:8001/app/src/styles/mobile-fixes.css
```

### 🔧 **Outils de Debug**

#### **Console de Diagnostic**
```javascript
// Dans la console du navigateur
console.log('Theme Service:', window.themeService);
console.log('Current Theme:', window.themeService?.getState());

// Test des modules
import('./app/src/services/theme.js').then(console.log);
```

#### **Logs du Serveur**
```bash
# Voir les logs en temps réel
tail -f server.log

# Voir les dernières erreurs
./start_server.sh --logs
```

## 🚀 Déploiement en Production

### 🌐 **Serveur Web**

#### **Nginx (Recommandé)**
```nginx
server {
    listen 80;
    server_name yobalema.sn www.yobalema.sn;
    root /var/www/yobalema;
    index index.html;
    
    # PWA Support
    location /app/manifest.webmanifest {
        add_header Content-Type application/manifest+json;
    }
    
    # Service Worker
    location /app/src/sw.js {
        add_header Cache-Control "no-cache";
    }
    
    # Static Assets
    location ~* \\.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### **Apache**
```apache
<VirtualHost *:80>
    ServerName yobalema.sn
    DocumentRoot /var/www/yobalema
    
    # PWA Support
    <Files "manifest.webmanifest">
        Header set Content-Type "application/manifest+json"
    </Files>
    
    # Service Worker
    <Files "sw.js">
        Header set Cache-Control "no-cache"
    </Files>
    
    # Static Assets
    <FilesMatch "\\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
        ExpiresActive On
        ExpiresDefault "access plus 1 year"
    </FilesMatch>
</VirtualHost>
```

### 🐳 **Docker**
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build et run
docker build -t yobalema-pwa .
docker run -p 80:80 yobalema-pwa
```

## 🤝 Contribution

### 📝 **Guidelines**
1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** les changements (`git commit -m 'Add AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

### 🎯 **Priorités de Développement**
1. 🗺️ **Intégration Cartes** - Leaflet/OpenStreetMap
2. 👥 **Système d'Authentification** - JWT/OAuth
3. 💬 **Chat Temps Réel** - WebSocket/Socket.io
4. 💳 **Paiements Mobiles** - Orange Money/Wave API
5. 📱 **App Mobile Native** - React Native/Flutter

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👥 Équipe

- **Développeur Principal**: [Votre Nom](https://github.com/votre-username)
- **Design UI/UX**: [Designer](https://github.com/designer-username)
- **Product Owner**: [PO](https://github.com/po-username)

## 🙏 Remerciements

- 🇸🇳 **Communauté Sénégalaise** - Pour l'inspiration et les retours
- 🌍 **Open Source Community** - Pour les outils et bibliothèques
- 🎨 **Design System** - Inspiration neumorphique
- 📱 **PWA Community** - Meilleures pratiques

## 📞 Support

- 📧 **Email**: support@yobalema.sn
- 💬 **Discord**: [Serveur Yobaléma](https://discord.gg/yobalema)
- 🐛 **Issues**: [GitHub Issues](https://github.com/yobalema/yobalema-pwa/issues)
- 📖 **Documentation**: [Wiki](https://github.com/yobalema/yobalema-pwa/wiki)

---

<div align="center">

**🚗 Yobaléma - Connecter le Sénégal, un trajet à la fois 🇸🇳**

[![GitHub stars](https://img.shields.io/github/stars/yobalema/yobalema-pwa?style=social)](https://github.com/yobalema/yobalema-pwa/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/yobalema/yobalema-pwa?style=social)](https://github.com/yobalema/yobalema-pwa/network/members)
[![GitHub watchers](https://img.shields.io/github/watchers/yobalema/yobalema-pwa?style=social)](https://github.com/yobalema/yobalema-pwa/watchers)

</div>