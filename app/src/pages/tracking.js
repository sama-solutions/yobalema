// Page de suivi en temps réel avec design neumorphique
import { themeUtils, themeService } from '../services/theme.js';
import { addThemeSelectorToPage } from '../components/theme-selector.js';

export function mountTracking(root, params = {}) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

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
    <header class="neu-header sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <div class="text-center">
          <h1 class="text-lg font-bold neu-text-primary">Suivi en temps réel</h1>
          <p class="text-sm neu-text-secondary">${tripData.from.name} → ${tripData.to.name}</p>
        </div>
        <button id="share-location" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <button id="center-map" class="${themeUtils.getClasses('raised')} w-10 h-10 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </button>
          
          <button id="toggle-tracking" class="neu-button-primary w-10 h-10 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </div>

        <!-- Informations de position -->
        <div class="absolute bottom-4 left-4 right-4">
          <div class="${themeUtils.getClasses('card')}">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-3">
                <div class="${themeUtils.getClasses('raised')} w-10 h-10 rounded-full p-1">
                  <img src="${tripData.driver.avatar}" alt="${tripData.driver.name}" class="w-full h-full rounded-full object-cover">
                </div>
                <div>
                  <h3 class="font-semibold neu-text-primary">${tripData.driver.name}</h3>
                  <p class="text-sm neu-text-secondary" id="driver-status">En route vers vous</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold neu-text-primary-brand" id="eta">5 min</p>
                <p class="text-xs neu-text-tertiary">Arrivée estimée</p>
              </div>
            </div>
            
            <div class="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <p class="font-semibold neu-text-primary" id="distance">2.3 km</p>
                <p class="neu-text-tertiary">Distance</p>
              </div>
              <div>
                <p class="font-semibold neu-text-primary" id="speed">45 km/h</p>
                <p class="neu-text-tertiary">Vitesse</p>
              </div>
              <div>
                <p class="font-semibold neu-text-primary" id="accuracy">±5m</p>
                <p class="neu-text-tertiary">Précision</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Panneau d'informations -->
      <div class="neu-header border-t border-gray-200 dark:border-gray-700">
        <div class="max-w-md mx-auto p-4">
          <!-- Progression du trajet -->
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium neu-text-primary">Progression</span>
              <span class="text-sm neu-text-tertiary" id="progress-percent">25%</span>
            </div>
            <div class="${themeUtils.getClasses('inset')} w-full rounded-full h-2 p-1">
              <div id="progress-bar" class="bg-primary h-full rounded-full transition-all duration-500" style="width: 25%"></div>
            </div>
          </div>

          <!-- Passagers -->
          <div class="mb-4">
            <h4 class="text-sm font-medium neu-text-primary mb-2">Passagers (${tripData.passengers.length})</h4>
            <div class="space-y-2">
              ${tripData.passengers.map(passenger => `
                <div class="flex items-center justify-between">
                  <span class="text-sm neu-text-primary">${passenger.name}</span>
                  <span class="neu-badge text-xs px-2 py-1 rounded-full ${
                    passenger.status === 'picked_up' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200' :
                    passenger.status === 'waiting' ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200' :
                    'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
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
            <button id="call-driver" class="neu-button-secondary flex items-center justify-center space-x-2 py-2 px-4 text-white bg-green-500 hover:bg-green-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Appeler</span>
            </button>
            
            <button id="message-driver" class="neu-button-secondary flex items-center justify-center space-x-2 py-2 px-4 text-white bg-blue-500 hover:bg-blue-600">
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

  // Ajouter le sélecteur de thème
  addThemeSelectorToPage({ compact: true, position: 'top-right' });

  // Initialiser les fonctionnalités
  initializeTrackingFeatures(container, tripData, mode);
  
  // S'abonner aux changements de thème
  themeService.subscribe(() => {
    updateDynamicColors(container);
  });
  
  // Appliquer les couleurs initiales
  updateDynamicColors(container);
}

function updateDynamicColors(container) {
  // Mettre à jour les éléments dynamiques si nécessaire
  const badges = container.querySelectorAll('.neu-badge');
  badges.forEach(badge => {
    // Les couleurs sont déjà gérées par les classes CSS
  });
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

  // Initialiser la carte (simulation sans Leaflet)
  function initializeMap() {
    const mapElement = container.querySelector('#map');
    
    // Créer une carte simulée avec un design neumorphique
    mapElement.innerHTML = `
      <div class="w-full h-full ${themeUtils.getClasses('inset')} flex items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900/20 dark:to-green-900/20"></div>
        <div class="relative z-10 text-center">
          <div class="${themeUtils.getClasses('raised')} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-primary">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold neu-text-primary mb-2">Carte GPS</h3>
          <p class="text-sm neu-text-secondary">Suivi en temps réel activé</p>
          <div class="mt-4 flex items-center justify-center space-x-4">
            <div class="${themeUtils.getClasses('raised')} w-3 h-3 rounded-full bg-primary animate-pulse"></div>
            <span class="text-xs neu-text-tertiary">Votre position</span>
          </div>
        </div>
        
        <!-- Simulation de marqueurs -->
        <div class="absolute top-1/4 left-1/3 ${themeUtils.getClasses('raised')} w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"></path>
            <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z"></path>
          </svg>
        </div>
        
        <div class="absolute bottom-1/3 right-1/4 ${themeUtils.getClasses('raised')} w-6 h-6 rounded-full bg-blue-500 animate-pulse"></div>
      </div>
    `;

    // Simuler le mouvement
    simulateMovement();
  }

  // Simuler le mouvement du conducteur
  function simulateMovement() {
    const driverMarker = container.querySelector('.bg-primary.w-8.h-8');
    if (driverMarker) {
      setInterval(() => {
        const randomX = Math.random() * 20 - 10; // -10 à +10
        const randomY = Math.random() * 20 - 10;
        driverMarker.style.transform = `translate(${randomX}px, ${randomY}px)`;
      }, 3000);
    }
  }

  // Démarrer le suivi de position
  async function startTracking() {
    try {
      showNotification('Démarrage du suivi GPS...', 'info');
      
      // Simuler l'activation du GPS
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      isTracking = true;
      
      // Changer l'icône du bouton
      toggleTrackingBtn.innerHTML = `
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9l3 3 3-3"></path>
        </svg>
      `;
      
      showNotification('Suivi GPS activé', 'success');
      
      // Simuler les mises à jour de position
      startPositionUpdates();
      
    } catch (error) {
      showNotification('Erreur GPS: ' + error.message, 'error');
    }
  }

  // Arrêter le suivi
  function stopTracking() {
    isTracking = false;
    
    // Restaurer l'icône du bouton
    toggleTrackingBtn.innerHTML = `
      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
      </svg>
    `;
    
    showNotification('Suivi GPS arrêté', 'info');
  }

  // Simuler les mises à jour de position
  function startPositionUpdates() {
    if (!isTracking) return;
    
    setInterval(() => {
      if (!isTracking) return;
      
      // Simuler des données de position
      const distance = Math.random() * 5 + 1; // 1-6 km
      const speed = Math.random() * 30 + 30; // 30-60 km/h
      const accuracy = Math.random() * 10 + 5; // 5-15m
      const eta = Math.round(distance / speed * 60); // minutes
      
      // Mettre à jour l'interface
      container.querySelector('#distance').textContent = `${distance.toFixed(1)} km`;
      container.querySelector('#speed').textContent = `${Math.round(speed)} km/h`;
      container.querySelector('#accuracy').textContent = `±${Math.round(accuracy)}m`;
      container.querySelector('#eta').textContent = `${eta} min`;
      
      // Mettre à jour la progression
      const progress = Math.min(100, (6 - distance) / 6 * 100);
      container.querySelector('#progress-percent').textContent = `${Math.round(progress)}%`;
      container.querySelector('#progress-bar').style.width = `${progress}%`;
      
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
      const shareLink = `Je suis en route ! Trajet ${tripData.from.name} → ${tripData.to.name}`;
      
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

  centerMapBtn.addEventListener('click', () => {
    showNotification('Carte centrée sur votre position', 'success');
    // Ici on centrerait la vraie carte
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