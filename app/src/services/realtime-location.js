// Service de géolocalisation en temps réel
class RealtimeLocationService {
  constructor() {
    this.watchId = null;
    this.currentPosition = null;
    this.isTracking = false;
    this.callbacks = new Set();
    this.options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 30000
    };
  }

  // Démarrer le suivi de position
  startTracking() {
    if (!navigator.geolocation) {
      throw new Error('Géolocalisation non supportée');
    }

    if (this.isTracking) {
      return Promise.resolve(this.currentPosition);
    }

    return new Promise((resolve, reject) => {
      this.watchId = navigator.geolocation.watchPosition(
        (position) => {
          this.currentPosition = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
            speed: position.coords.speed,
            heading: position.coords.heading
          };

          this.isTracking = true;
          this.notifyCallbacks(this.currentPosition);
          resolve(this.currentPosition);
        },
        (error) => {
          console.error('Erreur géolocalisation:', error);
          reject(this.handleLocationError(error));
        },
        this.options
      );
    });
  }

  // Arrêter le suivi
  stopTracking() {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
      this.isTracking = false;
    }
  }

  // Obtenir la position actuelle une seule fois
  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Géolocalisation non supportée'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          };
          resolve(pos);
        },
        (error) => {
          reject(this.handleLocationError(error));
        },
        this.options
      );
    });
  }

  // S'abonner aux mises à jour de position
  subscribe(callback) {
    this.callbacks.add(callback);
    
    // Retourner une fonction de désabonnement
    return () => {
      this.callbacks.delete(callback);
    };
  }

  // Notifier tous les callbacks
  notifyCallbacks(position) {
    this.callbacks.forEach(callback => {
      try {
        callback(position);
      } catch (error) {
        console.error('Erreur dans callback géolocalisation:', error);
      }
    });
  }

  // Gérer les erreurs de géolocalisation
  handleLocationError(error) {
    const errorMessages = {
      1: 'Permission de géolocalisation refusée',
      2: 'Position indisponible',
      3: 'Délai d\'attente dépassé'
    };

    return new Error(errorMessages[error.code] || 'Erreur de géolocalisation inconnue');
  }

  // Calculer la distance entre deux points (en mètres)
  calculateDistance(pos1, pos2) {
    const R = 6371e3; // Rayon de la Terre en mètres
    const φ1 = pos1.latitude * Math.PI / 180;
    const φ2 = pos2.latitude * Math.PI / 180;
    const Δφ = (pos2.latitude - pos1.latitude) * Math.PI / 180;
    const Δλ = (pos2.longitude - pos1.longitude) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  }

  // Calculer la vitesse (km/h)
  calculateSpeed(pos1, pos2, timeMs) {
    const distance = this.calculateDistance(pos1, pos2);
    const timeHours = timeMs / (1000 * 60 * 60);
    return distance / 1000 / timeHours; // km/h
  }

  // Vérifier si on est proche d'un point (rayon en mètres)
  isNearLocation(targetLocation, radius = 100) {
    if (!this.currentPosition) {
      return false;
    }

    const distance = this.calculateDistance(this.currentPosition, targetLocation);
    return distance <= radius;
  }

  // Obtenir l'adresse approximative (géocodage inverse simulé)
  async getReverseGeocode(position) {
    // Simulation - en production, utiliser une vraie API de géocodage
    const senegalCities = [
      { name: 'Dakar', coords: [14.6937, -17.4441] },
      { name: 'Thiès', coords: [14.7911, -16.9260] },
      { name: 'Saint-Louis', coords: [16.0200, -16.4889] },
      { name: 'Kaolack', coords: [14.1500, -16.0833] },
      { name: 'Ziguinchor', coords: [12.5833, -16.2667] },
      { name: 'Mbour', coords: [14.4167, -16.9667] },
      { name: 'Touba', coords: [14.8500, -15.8833] },
      { name: 'Rufisque', coords: [14.7167, -17.2667] }
    ];

    let nearestCity = senegalCities[0];
    let minDistance = this.calculateDistance(
      position,
      { latitude: nearestCity.coords[0], longitude: nearestCity.coords[1] }
    );

    senegalCities.forEach(city => {
      const distance = this.calculateDistance(
        position,
        { latitude: city.coords[0], longitude: city.coords[1] }
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        nearestCity = city;
      }
    });

    return {
      city: nearestCity.name,
      distance: Math.round(minDistance / 1000), // km
      accuracy: position.accuracy || 'unknown'
    };
  }

  // Créer un lien de partage de position
  createLocationShareLink(position, message = '') {
    const lat = position.latitude.toFixed(6);
    const lng = position.longitude.toFixed(6);
    const googleMapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
    
    if (message) {
      return `${message}\n📍 Ma position: ${googleMapsUrl}`;
    }
    
    return googleMapsUrl;
  }

  // Estimer le temps d'arrivée (simulation)
  estimateArrivalTime(destination, currentSpeed = null) {
    if (!this.currentPosition) {
      return null;
    }

    const distance = this.calculateDistance(this.currentPosition, destination);
    const speed = currentSpeed || this.currentPosition.speed || 50; // km/h par défaut
    const timeHours = (distance / 1000) / speed;
    const timeMinutes = Math.round(timeHours * 60);

    return {
      distance: Math.round(distance),
      estimatedTime: timeMinutes,
      arrivalTime: new Date(Date.now() + timeMinutes * 60000)
    };
  }

  // Détecter si on est en mouvement
  isMoving(threshold = 1) { // m/s
    if (!this.currentPosition || !this.currentPosition.speed) {
      return false;
    }
    
    return this.currentPosition.speed > threshold;
  }

  // Obtenir le statut de la géolocalisation
  getStatus() {
    return {
      isSupported: !!navigator.geolocation,
      isTracking: this.isTracking,
      hasPosition: !!this.currentPosition,
      subscribersCount: this.callbacks.size,
      lastUpdate: this.currentPosition?.timestamp || null
    };
  }
}

// Instance singleton
export const realtimeLocationService = new RealtimeLocationService();

// Utilitaires de géolocalisation
export const locationUtils = {
  // Formater les coordonnées
  formatCoordinates(position, precision = 4) {
    return {
      lat: position.latitude.toFixed(precision),
      lng: position.longitude.toFixed(precision)
    };
  },

  // Convertir en format DMS (Degrés, Minutes, Secondes)
  toDMS(coordinate, isLatitude = true) {
    const absolute = Math.abs(coordinate);
    const degrees = Math.floor(absolute);
    const minutesFloat = (absolute - degrees) * 60;
    const minutes = Math.floor(minutesFloat);
    const seconds = Math.round((minutesFloat - minutes) * 60);
    
    const direction = coordinate >= 0 
      ? (isLatitude ? 'N' : 'E') 
      : (isLatitude ? 'S' : 'W');
    
    return `${degrees}°${minutes}'${seconds}"${direction}`;
  },

  // Créer une zone géographique (geofence)
  createGeofence(center, radius) {
    return {
      center,
      radius,
      contains(position) {
        const distance = realtimeLocationService.calculateDistance(center, position);
        return distance <= radius;
      }
    };
  },

  // Interpoler entre deux positions
  interpolatePosition(pos1, pos2, ratio) {
    return {
      latitude: pos1.latitude + (pos2.latitude - pos1.latitude) * ratio,
      longitude: pos1.longitude + (pos2.longitude - pos1.longitude) * ratio,
      timestamp: Date.now()
    };
  }
};