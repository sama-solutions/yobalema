// Page de suivi en temps réel
import { realtimeLocationService, locationUtils } from '../services/realtime-location.js';

export function mountTracking(root, params = {}) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col bg-gray-50';

  const tripId = params.tripId || '1';
  const mode = params.mode || 'passenger'; // 'passenger' ou 'driver'

  // Données simulées du trajet
  const tripData = {
    id: tripId,
    driver: {
      name: 'Moussa Diop',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      phone: '+221 77 123 45 67'
    },
    from: { name: 'Dakar', coords: [14.6937, -17.4441] },
    to: { name: 'Thiès', coords: [14.7911, -16.9260] },
    startTime: '08:30',
    estimatedDuration: 75, // minutes
    passengers: [
      { name: 'Vous', status: 'picked_up' },
      { name: 'Fatou S.', status: 'waiting' }
    ]
  };

  container.innerHTML = `
    <header class="bg-white shadow-sm sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <div class="text-center">
          <h1 class="text-lg font-bold text-gray-800">Suivi en temps réel</h1>
          <p class="text-sm text-gray-600">${tripData.from.name} → ${tripData.to.name}</p>
        </div>
        <button id="share-location" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow flex flex-col">
      <!-- Carte -->
      <div class="relative flex-grow">
        <div id="map" class="w-full h-full"></div>
        
        <!-- Contrôles de la carte -->
        <div class="absolute top-4 right-4 space-y-2">
          <button id="center-map" class="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </button>
          
          <button id="toggle-tracking" class="w-10 h-10 bg-primary rounded-full shadow-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </div>

        <!-- Informations de position -->
        <div class="absolute bottom-4 left-4 right-4">
          <div class="bg-white rounded-xl shadow-lg p-4">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-3">
                <img src="${tripData.driver.avatar}" alt="${tripData.driver.name}" class="w-10 h-10 rounded-full">
                <div>
                  <h3 class="font-semibold text-gray-900">${tripData.driver.name}</h3>
                  <p class="text-sm text-gray-600" id="driver-status">En route vers vous</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-primary" id="eta">5 min</p>
                <p class="text-xs text-gray-500">Arrivée estimée</p>
              </div>
            </div>
            
            <div class="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <p class="font-semibold text-gray-900" id="distance">2.3 km</p>
                <p class="text-gray-500">Distance</p>
              </div>
              <div>
                <p class="font-semibold text-gray-900" id="speed">45 km/h</p>
                <p class="text-gray-500">Vitesse</p>
              </div>
              <div>
                <p class="font-semibold text-gray-900" id="accuracy">±5m</p>
                <p class="text-gray-500">Précision</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Panneau d'informations -->
      <div class="bg-white border-t">
        <div class="max-w-md mx-auto p-4">
          <!-- Progression du trajet -->
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Progression</span>
              <span class="text-sm text-gray-500" id="progress-percent">25%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div id="progress-bar" class="bg-primary h-2 rounded-full transition-all duration-500" style="width: 25%"></div>
            </div>
          </div>

          <!-- Passagers -->
          <div class="mb-4">
            <h4 class="text-sm font-medium text-gray-700 mb-2">Passagers (${tripData.passengers.length})</h4>
            <div class="space-y-2">
              ${tripData.passengers.map(passenger => `
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-900">${passenger.name}</span>
                  <span class="text-xs px-2 py-1 rounded-full ${
                    passenger.status === 'picked_up' ? 'bg-green-100 text-green-800' :
                    passenger.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }">
                    ${passenger.status === 'picked_up' ? 'À bord' :
                      passenger.status === 'waiting' ? 'En attente' : 'Confirmé'}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Actions rapides -->
          <div class="grid grid-cols-2 gap-3">
            <button id="call-driver" class="flex items-center justify-center space-x-2 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Appeler</span>
            </button>
            
            <button id="message-driver" class="flex items-center justify-center space-x-2 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"></path>
              </svg>
              <span>Message</span>
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Notifications -->
    <div id="notifications" class="fixed top-20 right-4 z-50 space-y-2"></div>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeTrackingFeatures(container, tripData, mode);
}

function initializeTrackingFeatures(container, tripData, mode) {
  const backBtn = container.querySelector('#back-btn');
  const shareLocationBtn = container.querySelector('#share-location');
  const centerMapBtn = container.querySelector('#center-map');
  const toggleTrackingBtn = container.querySelector('#toggle-tracking');
  const callDriverBtn = container.querySelector('#call-driver');
  const messageDriverBtn = container.querySelector('#message-driver');

  let map = null;
  let userMarker = null;
  let driverMarker = null;
  let routeLine = null;
  let isTracking = false;

  // Fonction pour afficher les notifications
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className = `${bgColor} text-white px-4 py-2 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
    notification.textContent = message;

    const notificationsContainer = container.querySelector('#notifications');
    notificationsContainer.appendChild(notification);

    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);

    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  // Initialiser la carte
  function initializeMap() {
    const mapElement = container.querySelector('#map');
    map = L.map(mapElement).setView([14.6937, -17.4441], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Ajouter les marqueurs
    addMapMarkers();
    
    // Dessiner la route
    drawRoute();
  }

  // Ajouter les marqueurs sur la carte
  function addMapMarkers() {
    // Marqueur de départ
    L.marker(tripData.from.coords)
      .addTo(map)
      .bindPopup(`<strong>Départ</strong><br>${tripData.from.name}`)
      .openPopup();

    // Marqueur d'arrivée
    L.marker(tripData.to.coords)
      .addTo(map)
      .bindPopup(`<strong>Arrivée</strong><br>${tripData.to.name}`);

    // Marqueur du conducteur (position simulée)
    const driverPos = [14.6950, -17.4400]; // Position simulée
    driverMarker = L.marker(driverPos, {
      icon: L.divIcon({
        className: 'driver-marker',
        html: `<div class="w-8 h-8 bg-primary rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                 <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                   <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"></path>
                   <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z"></path>
                 </svg>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      })
    }).addTo(map);
  }

  // Dessiner la route
  function drawRoute() {
    const routeCoords = [
      tripData.from.coords,
      [14.6950, -17.4400], // Position actuelle du conducteur
      tripData.to.coords
    ];

    routeLine = L.polyline(routeCoords, {
      color: '#FF7A00',
      weight: 4,
      opacity: 0.7
    }).addTo(map);

    // Ajuster la vue pour inclure toute la route
    map.fitBounds(routeLine.getBounds(), { padding: [20, 20] });
  }

  // Démarrer le suivi de position
  async function startTracking() {
    try {
      showNotification('Démarrage du suivi GPS...', 'info');
      
      await realtimeLocationService.startTracking();
      isTracking = true;
      
      // S'abonner aux mises à jour de position
      const unsubscribe = realtimeLocationService.subscribe((position) => {
        updateUserPosition(position);
        updateTrackingInfo(position);
      });

      // Changer l'icône du bouton
      toggleTrackingBtn.innerHTML = `
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9l3 3 3-3"></path>
        </svg>
      `;
      
      showNotification('Suivi GPS activé', 'success');
      
      // Sauvegarder la fonction de désabonnement
      toggleTrackingBtn.unsubscribe = unsubscribe;
      
    } catch (error) {
      showNotification(error.message, 'error');
    }
  }

  // Arrêter le suivi
  function stopTracking() {
    realtimeLocationService.stopTracking();
    
    if (toggleTrackingBtn.unsubscribe) {
      toggleTrackingBtn.unsubscribe();
    }
    
    isTracking = false;
    
    // Restaurer l'icône du bouton
    toggleTrackingBtn.innerHTML = `
      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
      </svg>
    `;
    
    showNotification('Suivi GPS arrêté', 'info');
  }

  // Mettre à jour la position de l'utilisateur
  function updateUserPosition(position) {
    if (userMarker) {
      map.removeLayer(userMarker);
    }

    userMarker = L.marker([position.latitude, position.longitude], {
      icon: L.divIcon({
        className: 'user-marker',
        html: `<div class="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })
    }).addTo(map);
  }

  // Mettre à jour les informations de suivi
  function updateTrackingInfo(position) {
    // Calculer la distance jusqu'au conducteur
    const driverPos = driverMarker.getLatLng();
    const distance = realtimeLocationService.calculateDistance(
      position,
      { latitude: driverPos.lat, longitude: driverPos.lng }
    );

    // Mettre à jour l'interface
    container.querySelector('#distance').textContent = `${(distance / 1000).toFixed(1)} km`;
    container.querySelector('#speed').textContent = position.speed ? `${Math.round(position.speed * 3.6)} km/h` : '-- km/h';
    container.querySelector('#accuracy').textContent = `±${Math.round(position.accuracy)}m`;

    // Estimer l'ETA
    const eta = Math.round(distance / 1000 / 50 * 60); // Estimation simple
    container.querySelector('#eta').textContent = `${eta} min`;
  }

  // Simuler le mouvement du conducteur
  function simulateDriverMovement() {
    setInterval(() => {
      if (driverMarker) {
        const currentPos = driverMarker.getLatLng();
        const targetPos = tripData.to.coords;
        
        // Déplacer légèrement vers la destination
        const newLat = currentPos.lat + (targetPos[0] - currentPos.lat) * 0.01;
        const newLng = currentPos.lng + (targetPos[1] - currentPos.lng) * 0.01;
        
        driverMarker.setLatLng([newLat, newLng]);
        
        // Mettre à jour la ligne de route
        if (routeLine) {
          const coords = routeLine.getLatLngs();
          coords[1] = L.latLng(newLat, newLng);
          routeLine.setLatLngs(coords);
        }
      }
    }, 5000); // Mise à jour toutes les 5 secondes
  }

  // Event listeners
  backBtn.addEventListener('click', () => {
    if (isTracking) {
      stopTracking();
    }
    window.location.hash = '#/search';
  });

  shareLocationBtn.addEventListener('click', async () => {
    try {
      const position = await realtimeLocationService.getCurrentPosition();
      const shareLink = realtimeLocationService.createLocationShareLink(
        position,
        `Je suis en route ! Trajet ${tripData.from.name} → ${tripData.to.name}`
      );
      
      if (navigator.share) {
        await navigator.share({
          title: 'Ma position en temps réel',
          text: shareLink
        });
      } else {
        await navigator.clipboard.writeText(shareLink);
        showNotification('Lien de position copié', 'success');
      }
    } catch (error) {
      showNotification('Erreur lors du partage', 'error');
    }
  });

  centerMapBtn.addEventListener('click', async () => {
    try {
      const position = await realtimeLocationService.getCurrentPosition();
      map.setView([position.latitude, position.longitude], 15);
      showNotification('Carte centrée sur votre position', 'success');
    } catch (error) {
      showNotification('Impossible de centrer la carte', 'error');
    }
  });

  toggleTrackingBtn.addEventListener('click', () => {
    if (isTracking) {
      stopTracking();
    } else {
      startTracking();
    }
  });

  callDriverBtn.addEventListener('click', () => {
    window.open(`tel:${tripData.driver.phone}`);
  });

  messageDriverBtn.addEventListener('click', () => {
    window.location.hash = `#/messages/${tripData.id}`;
  });

  // Initialisation
  setTimeout(() => {
    initializeMap();
    simulateDriverMovement();
    
    // Démarrer automatiquement le suivi
    startTracking();
  }, 100);

  // Nettoyage lors de la destruction de la page
  window.addEventListener('beforeunload', () => {
    if (isTracking) {
      stopTracking();
    }
  });
}