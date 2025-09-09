// Carte trajet réutilisable avec fonctionnalités avancées
import { utils } from '../services/api.js';

export function TripCard(trip) {
  const card = document.createElement('div');
  card.className = 'bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1';
  
  // Adapter les données selon le format (ancien ou nouveau)
  const startTime = trip.startTime || trip.start;
  const endTime = trip.endTime || trip.end;
  const duration = trip.duration;
  const price = trip.price;
  const driver = trip.driver;
  const availableSeats = trip.availableSeats || trip.seatsLeft;
  const verified = trip.driver?.verified || trip.verified;
  const amenities = trip.amenities || [];
  
  // Icônes pour les équipements
  const amenityIcons = {
    wifi: '📶',
    music: '🎵',
    ac: '❄️',
    phone_charger: '🔌'
  };
  
  const amenitiesHtml = amenities.slice(0, 3).map(amenity => 
    `<span class="text-xs" title="${amenity}">${amenityIcons[amenity] || '✓'}</span>`
  ).join(' ');
  
  card.innerHTML = `
    <div class="p-4">
      <div class="flex justify-between items-start">
        <!-- Horaires et durée -->
        <div class="flex-shrink-0">
          <p class="text-xl font-bold text-gray-900">${startTime}</p>
          <p class="text-sm text-gray-500">→ ${endTime}</p>
          <p class="text-xs text-gray-400 mt-1">${duration}</p>
        </div>
        
        <!-- Profil conducteur -->
        <div class="flex-1 ml-4">
          <div class="flex items-center">
            <div class="relative">
              <img class="h-12 w-12 rounded-full object-cover border-2 border-gray-100" 
                   src="${driver.avatar}" 
                   alt="Photo de ${driver.name}"
                   onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMjQiIGZpbGw9IiNGM0Y0RjYiLz4KPGNpcmNsZSBjeD0iMjQiIGN5PSIyMCIgcj0iOCIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNOCAzNmMwLTggOC0xNiAxNi0xNnMxNiA4IDE2IDE2IiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo='">
              ${verified ? '<div class="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center"><svg class="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg></div>' : ''}
            </div>
            <div class="ml-3">
              <p class="text-md font-semibold text-gray-800">${driver.name}</p>
              <div class="flex items-center mt-1">
                <div class="flex items-center">
                  <span class="text-yellow-400">★</span>
                  <span class="ml-1 text-sm font-bold text-gray-600">${driver.rating}</span>
                  <span class="ml-1 text-sm text-gray-500">(${driver.reviews} avis)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Prix -->
        <div class="text-right">
          <p class="text-lg font-bold text-primary">${utils.formatPrice(price)}</p>
          <p class="text-xs text-gray-500">par place</p>
        </div>
      </div>
      
      <!-- Informations supplémentaires -->
      <div class="mt-4 pt-4 border-t border-gray-100">
        <div class="flex justify-between items-center">
          <div class="flex items-center space-x-2">
            <!-- Badge places disponibles -->
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              availableSeats <= 1 ? 'bg-red-100 text-red-800' : 
              availableSeats <= 2 ? 'bg-yellow-100 text-yellow-800' : 
              'bg-green-100 text-green-800'
            }">
              ${availableSeats} place${availableSeats > 1 ? 's' : ''} restante${availableSeats > 1 ? 's' : ''}
            </span>
            
            <!-- Équipements -->
            ${amenitiesHtml ? `<div class="flex items-center space-x-1">${amenitiesHtml}</div>` : ''}
          </div>
          
          <!-- Flèche -->
          <svg class="w-5 h-5 text-gray-400 transition-transform duration-200 group-hover:translate-x-1" 
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </div>
        
        <!-- Barre de progression des places (optionnelle) -->
        ${trip.totalSeats ? `
          <div class="mt-3">
            <div class="flex justify-between text-xs text-gray-500 mb-1">
              <span>Places occupées</span>
              <span>${trip.totalSeats - availableSeats}/${trip.totalSeats}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-1.5">
              <div class="bg-primary h-1.5 rounded-full transition-all duration-300" 
                   style="width: ${((trip.totalSeats - availableSeats) / trip.totalSeats) * 100}%"></div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Micro-interactions améliorées
  let isAnimating = false;
  
  card.addEventListener('mouseenter', () => {
    if (!isAnimating) {
      card.style.transform = 'translateY(-2px)';
      card.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
    }
  });
  
  card.addEventListener('mouseleave', () => {
    if (!isAnimating) {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
  });
  
  card.addEventListener('mousedown', () => {
    isAnimating = true;
    card.style.transform = 'translateY(0) scale(0.98)';
    card.style.transition = 'transform 0.1s ease-out';
  });
  
  card.addEventListener('mouseup', () => {
    setTimeout(() => {
      card.style.transform = 'translateY(-2px) scale(1)';
      card.style.transition = 'transform 0.2s ease-out';
      setTimeout(() => {
        isAnimating = false;
      }, 200);
    }, 50);
  });
  
  // Gestion du focus pour l'accessibilité
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Trajet de ${startTime} à ${endTime} avec ${driver.name}, ${utils.formatPrice(price)} par place`);
  
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
  
  // Animation d'apparition
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  
  // Déclencher l'animation après un court délai
  requestAnimationFrame(() => {
    card.style.transition = 'all 0.3s ease-out';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  });

  return card;
}