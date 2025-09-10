# 🚀 Guide de Déploiement Production - Yobaléma PWA

## 📋 Vue d'ensemble

**Yobaléma** est une PWA de covoiturage qui nécessite une infrastructure robuste pour supporter :
- ✅ Application frontend (PWA)
- ✅ API backend pour les données réelles
- ✅ Base de données utilisateurs/trajets
- ✅ Notifications push
- ✅ Géolocalisation temps réel
- ✅ Paiements mobiles (Orange Money/Wave)

## 🏗️ Architecture Digital Ocean

### **Option 1: Architecture Simple (Recommandée pour démarrer)**

```
🌐 Internet
    ↓
📡 Load Balancer ($12/mois)
    ↓
🖥️ Droplet Principal (4GB RAM, 2 vCPU - $24/mois)
├── Nginx (Frontend + Reverse Proxy)
├── Node.js API (Backend)
├── PM2 (Process Manager)
└── SSL/TLS (Let's Encrypt)
    ↓
📊 Managed PostgreSQL ($15/mois)
    ↓
💾 Spaces Object Storage ($5/mois)
```

**Coût total: ~$56/mois**

### **Option 2: Architecture Scalable (Pour croissance)**

```
🌐 Internet
    ↓
📡 Load Balancer ($12/mois)
    ↓
┌─────────────────┬─────────────────┐
│  Frontend       │   API Backend   │
│  Droplet        │   Droplet       │
│  (2GB RAM)      │   (4GB RAM)     │
│  $12/mois       │   $24/mois      │
└─────────────────┴─────────────────┘
    ↓
📊 Managed PostgreSQL Cluster ($30/mois)
    ↓
💾 Spaces + CDN ($10/mois)
```

**Coût total: ~$88/mois**

## 🛠️ Configuration Détaillée

### **1. Droplet Principal (Ubuntu 22.04)**

#### **Installation des dépendances**
```bash
# Mise à jour système
sudo apt update && sudo apt upgrade -y

# Installation Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installation Nginx
sudo apt install nginx -y

# Installation PM2
sudo npm install -g pm2

# Installation PostgreSQL client
sudo apt install postgresql-client -y

# Installation certbot (SSL)
sudo apt install certbot python3-certbot-nginx -y
```

#### **Configuration Nginx**
```nginx
# /etc/nginx/sites-available/yobalema
server {
    listen 80;
    server_name yobalema.sn www.yobalema.sn;
    
    # Redirection HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yobalema.sn www.yobalema.sn;
    
    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yobalema.sn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yobalema.sn/privkey.pem;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    
    # PWA Support
    location /app/manifest.webmanifest {
        add_header Content-Type application/manifest+json;
        add_header Cache-Control "public, max-age=86400";
    }
    
    # Service Worker (no cache)
    location /app/src/sw.js {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Pragma "no-cache";
        add_header Expires "0";
    }
    
    # Static assets (long cache)
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        gzip_static on;
    }
    
    # Frontend (PWA)
    location / {
        root /var/www/yobalema;
        try_files $uri $uri/ /app/index.html;
        
        # GZIP compression
        gzip on;
        gzip_vary on;
        gzip_min_length 1024;
        gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    }
    
    # API Backend
    location /api/ {
        proxy_pass http://localhost:3000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # CORS headers
        add_header Access-Control-Allow-Origin "https://yobalema.sn" always;
        add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS" always;
        add_header Access-Control-Allow-Headers "Authorization, Content-Type" always;
    }
    
    # WebSocket pour temps réel
    location /socket.io/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### **2. Backend API (Node.js + Express)**

#### **Structure du projet backend**
```
yobalema-api/
├── package.json
├── server.js
├── config/
│   ├── database.js
│   └── config.js
├── models/
│   ├── User.js
│   ├── Trip.js
│   └── Booking.js
├── routes/
│   ├── auth.js
│   ├── trips.js
│   ├── users.js
│   └── notifications.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── services/
│   ├── push-notifications.js
│   ├── payments.js
│   └── geolocation.js
└── utils/
    └── helpers.js
```

#### **package.json**
```json
{
  "name": "yobalema-api",
  "version": "1.0.0",
  "description": "API Backend pour Yobaléma PWA",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "pg": "^8.11.3",
    "sequelize": "^6.32.1",
    "socket.io": "^4.7.2",
    "web-push": "^3.6.3",
    "axios": "^1.5.0",
    "multer": "^1.4.5-lts.1",
    "compression": "^1.7.4",
    "rate-limiter-flexible": "^2.4.2",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.6.4"
  }
}
```

#### **Configuration PM2**
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'yobalema-api',
    script: 'server.js',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/pm2/yobalema-error.log',
    out_file: '/var/log/pm2/yobalema-out.log',
    log_file: '/var/log/pm2/yobalema-combined.log',
    time: true
  }]
};
```

### **3. Base de Données PostgreSQL**

#### **Schéma de base**
```sql
-- Utilisateurs
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    rating DECIMAL(3,2) DEFAULT 0,
    reviews_count INTEGER DEFAULT 0,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Véhicules
CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    make VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    color VARCHAR(30),
    year INTEGER,
    license_plate VARCHAR(20),
    seats INTEGER DEFAULT 4,
    photo_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trajets
CREATE TABLE trips (
    id SERIAL PRIMARY KEY,
    driver_id INTEGER REFERENCES users(id),
    vehicle_id INTEGER REFERENCES vehicles(id),
    from_city VARCHAR(100) NOT NULL,
    to_city VARCHAR(100) NOT NULL,
    from_coords POINT,
    to_coords POINT,
    departure_date DATE NOT NULL,
    departure_time TIME NOT NULL,
    arrival_time TIME,
    price INTEGER NOT NULL, -- en F CFA
    total_seats INTEGER NOT NULL,
    available_seats INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    amenities TEXT[], -- ['wifi', 'ac', 'music']
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Points de prise en charge
CREATE TABLE pickup_points (
    id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(id),
    name VARCHAR(200) NOT NULL,
    coords POINT NOT NULL,
    order_index INTEGER DEFAULT 0
);

-- Réservations
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(id),
    passenger_id INTEGER REFERENCES users(id),
    seats_booked INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending', -- pending, confirmed, cancelled
    pickup_point_id INTEGER REFERENCES pickup_points(id),
    payment_status VARCHAR(20) DEFAULT 'pending',
    payment_method VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(id),
    sender_id INTEGER REFERENCES users(id),
    content TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Avis
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(id),
    reviewer_id INTEGER REFERENCES users(id),
    reviewed_id INTEGER REFERENCES users(id),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour performance
CREATE INDEX idx_trips_route ON trips(from_city, to_city, departure_date);
CREATE INDEX idx_trips_driver ON trips(driver_id);
CREATE INDEX idx_bookings_passenger ON bookings(passenger_id);
CREATE INDEX idx_messages_trip ON messages(trip_id);
```

### **4. Services Externes Nécessaires**

#### **🔔 Notifications Push**
```javascript
// Configuration Web Push
const webpush = require('web-push');

webpush.setVapidDetails(
  'mailto:contact@yobalema.sn',
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);
```

#### **💳 Intégration Paiements**
- **Orange Money API** (Sénégal)
- **Wave API** (Alternative)
- **Stripe** (Cartes internationales)

#### **📍 Services de Géolocalisation**
- **Nominatim** (OpenStreetMap - Gratuit)
- **Google Maps API** (Payant mais plus précis)

### **5. Déploiement avec Docker (Optionnel)**

#### **Dockerfile Frontend**
```dockerfile
FROM nginx:alpine

# Copier les fichiers de l'app
COPY app/ /usr/share/nginx/html/app/
COPY *.html /usr/share/nginx/html/

# Configuration Nginx
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### **Dockerfile Backend**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copier package.json
COPY package*.json ./
RUN npm ci --only=production

# Copier le code source
COPY . .

EXPOSE 3000

USER node

CMD ["node", "server.js"]
```

#### **docker-compose.yml**
```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "80:80"
    depends_on:
      - backend
    
  backend:
    build: ./api
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
    depends_on:
      - postgres
    
  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=yobalema
      - POSTGRES_USER=${DB_USER}
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🚀 Étapes de Déploiement

### **Phase 1: Préparation (1-2 jours)**

1. **Créer les comptes Digital Ocean**
   ```bash
   # Créer un Droplet Ubuntu 22.04
   # Configurer les clés SSH
   # Créer une base PostgreSQL managée
   ```

2. **Configurer le domaine**
   ```bash
   # Acheter yobalema.sn
   # Configurer les DNS vers Digital Ocean
   # A record: @ -> IP_DROPLET
   # A record: www -> IP_DROPLET
   ```

### **Phase 2: Infrastructure (2-3 jours)**

1. **Configuration serveur**
   ```bash
   # Se connecter au droplet
   ssh root@YOUR_DROPLET_IP
   
   # Installer les dépendances
   ./install-dependencies.sh
   
   # Configurer Nginx
   sudo cp nginx.conf /etc/nginx/sites-available/yobalema
   sudo ln -s /etc/nginx/sites-available/yobalema /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

2. **SSL/TLS**
   ```bash
   # Obtenir certificat Let's Encrypt
   sudo certbot --nginx -d yobalema.sn -d www.yobalema.sn
   ```

### **Phase 3: Backend API (3-5 jours)**

1. **Développer l'API réelle**
   - Remplacer l'API simulée
   - Implémenter l'authentification JWT
   - Créer les endpoints CRUD
   - Intégrer les paiements

2. **Déployer l'API**
   ```bash
   # Cloner le repo API
   git clone https://github.com/yobalema/yobalema-api.git
   cd yobalema-api
   
   # Installer dépendances
   npm install
   
   # Configurer PM2
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

### **Phase 4: Frontend PWA (1-2 jours)**

1. **Adapter le frontend**
   ```bash
   # Modifier les URLs d'API
   # Configurer les variables d'environnement
   # Optimiser pour la production
   ```

2. **Déployer le frontend**
   ```bash
   # Copier les fichiers
   sudo cp -r app/ /var/www/yobalema/
   sudo chown -R www-data:www-data /var/www/yobalema/
   ```

### **Phase 5: Tests et Optimisation (2-3 jours)**

1. **Tests de charge**
2. **Optimisation performance**
3. **Configuration monitoring**
4. **Backup automatique**

## 📊 Monitoring et Maintenance

### **Logs et Métriques**
```bash
# Logs Nginx
sudo tail -f /var/log/nginx/access.log

# Logs PM2
pm2 logs yobalema-api

# Métriques système
htop
df -h
```

### **Backup Automatique**
```bash
# Script de backup quotidien
#!/bin/bash
pg_dump $DATABASE_URL > /backup/yobalema-$(date +%Y%m%d).sql
aws s3 cp /backup/ s3://yobalema-backups/ --recursive
```

## 💰 Estimation des Coûts

### **Coûts Digital Ocean (Mensuel)**
- **Droplet 4GB**: $24/mois
- **PostgreSQL Managed**: $15/mois
- **Load Balancer**: $12/mois
- **Spaces (250GB)**: $5/mois
- **Bandwidth**: ~$5/mois
- **Backups**: $2/mois

**Total: ~$63/mois**

### **Coûts Externes**
- **Domaine .sn**: ~$50/an
- **Orange Money API**: Commission par transaction
- **Monitoring (Datadog)**: $15/mois (optionnel)

## 🔒 Sécurité

### **Mesures Essentielles**
- ✅ HTTPS obligatoire
- ✅ Authentification JWT
- ✅ Rate limiting
- ✅ Validation des données
- ✅ Backup chiffré
- ✅ Firewall configuré
- ✅ Mises à jour automatiques

## 📈 Scalabilité

### **Étapes de croissance**
1. **0-1000 utilisateurs**: Architecture simple
2. **1000-10000 utilisateurs**: Load balancer + 2 droplets
3. **10000+ utilisateurs**: Microservices + Kubernetes

---

**🎯 Résultat Final**: Une PWA Yobaléma robuste, sécurisée et scalable, prête pour le marché sénégalais du covoiturage !