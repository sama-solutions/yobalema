// Page des détails de trajet avec design neumorphique
import { themeUtils, themeService } from '../services/theme.js';
import { addThemeSelectorToPage } from '../components/theme-selector.js';

export function mountTripDetails(root, params) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  const tripId = params.id || '1';

  // Données simulées des trajets
  const trips = {
    '1': {
      id: '1',
      driver: {
        name: 'Moussa Diop',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        rating: 4.9,
        reviews: 112,
        verified: true,
        bio: 'Professionnel du marketing, je fais le trajet Dakar-Thiès tous les jours pour le travail.'
      },
      from: 'Dakar',
      to: 'Thiès',
      date: '2025-01-10',
      startTime: '08:30',
      endTime: '09:45',
      duration: '1h 15min',
      price: 2500,
      availableSeats: 2,
      totalSeats: 4,
      amenities: ['wifi', 'music', 'ac'],
      vehicle: {
        make: 'Peugeot',
        model: '308',
        color: 'Grise',
        year: 2019
      }
    },
    '2': {
      id: '2',
      driver: {
        name: 'Awa Ndiaye',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
        rating: 4.8,
        reviews: 98,
        verified: true,
        bio: 'Enseignante passionnée, je partage mes trajets pour réduire les coûts.'
      },
      from: 'Dakar',
      to: 'Thiès',
      date: '2025-01-10',
      startTime: '10:10',
      endTime: '11:25',
      duration: '1h 15min',
      price: 3000,
      availableSeats: 1,
      totalSeats: 4,
      amenities: ['music', 'ac'],
      vehicle: {
        make: 'Toyota',
        model: 'Corolla',
        color: 'Blanche',
        year: 2020
      }
    },
    '3': {
      id: '3',
      driver: {
        name: 'Ibrahima Fall',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
        rating: 4.7,
        reviews: 156,
        verified: true,
        bio: 'Entrepreneur dans le digital, toujours en déplacement entre Dakar et les régions.'
      },
      from: 'Dakar',
      to: 'Saint-Louis',
      date: '2025-01-10',
      startTime: '14:00',
      endTime: '17:30',
      duration: '3h 30min',
      price: 8000,
      availableSeats: 3,
      totalSeats: 4,
      amenities: ['wifi', 'music', 'ac', 'phone_charger'],
      vehicle: {
        make: 'Hyundai',
        model: 'Accent',
        color: 'Noire',
        year: 2021
      }
    }
  };

  const trip = trips[tripId] || trips['1'];

  container.innerHTML = `
    <header class="neu-header sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <div class="text-center">
          <h1 class="text-lg font-bold neu-text-primary">Détails du trajet</h1>
        </div>
        <button id="share-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-4">
        <!-- Informations du trajet -->
        <div class="${themeUtils.getClasses('card')}">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-4">
              <div class="text-center">
                <p class="text-2xl font-bold neu-text-primary">${trip.startTime}</p>
                <p class="text-sm neu-text-secondary">${trip.from}</p>
              </div>
              <div class="flex-1 flex items-center">
                <div class="w-3 h-3 bg-primary rounded-full"></div>
                <div class="flex-1 h-1 mx-3 route-line"></div>
                <div class="text-sm neu-text-tertiary bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">${trip.duration}</div>
                <div class="flex-1 h-1 mx-3 route-line"></div>
                <div class="w-3 h-3 bg-secondary rounded-full"></div>
              </div>
              <div class="text-center">
                <p class="text-2xl font-bold neu-text-primary">${trip.endTime}</p>
                <p class="text-sm neu-text-secondary">${trip.to}</p>
              </div>
            </div>
          </div>
          
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm neu-text-secondary">Date</p>
              <p class="font-semibold neu-text-primary">${formatDate(trip.date)}</p>
            </div>
            <div class="text-right">
              <p class="text-3xl font-bold neu-text-primary-brand">${trip.price.toLocaleString()} F</p>
              <p class="text-sm neu-text-secondary">par personne</p>
            </div>
          </div>
        </div>

        <!-- Profil du conducteur -->
        <div class="${themeUtils.getClasses('card')}">
          <h3 class="text-lg font-semibold neu-text-primary mb-4">Votre conducteur</h3>
          <div class="flex items-start space-x-4">
            <div class="${themeUtils.getClasses('raised')} w-16 h-16 rounded-full p-1">
              <img src="${trip.driver.avatar}" alt="${trip.driver.name}" class="w-full h-full rounded-full object-cover">
            </div>
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-1">
                <h4 class="text-lg font-semibold neu-text-primary">${trip.driver.name}</h4>
                ${trip.driver.verified ? '<svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>' : ''}
              </div>
              <div class="flex items-center space-x-2 mb-2">
                <div class="flex text-yellow-400">
                  ${'★'.repeat(Math.floor(trip.driver.rating))}${'☆'.repeat(5 - Math.floor(trip.driver.rating))}
                </div>
                <span class="text-sm neu-text-secondary">(${trip.driver.rating}) • ${trip.driver.reviews} avis</span>
              </div>
              <p class="text-sm neu-text-secondary">${trip.driver.bio}</p>
            </div>
          </div>
          
          <div class="mt-4 flex space-x-2">
            <button id="contact-driver" class="neu-button-primary flex-1 py-2 px-4 text-white">
              <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"></path>
              </svg>
              Message
            </button>
            <button id="call-driver" class="${themeUtils.getClasses('button')} flex-1 py-2 px-4">
              <svg class="w-4 h-4 inline mr-2 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span class="neu-text-primary">Appeler</span>
            </button>
          </div>
        </div>

        <!-- Véhicule et équipements -->
        <div class="${themeUtils.getClasses('card')}">
          <h3 class="text-lg font-semibold neu-text-primary mb-4">Véhicule et équipements</h3>
          
          <div class="flex items-center space-x-4 mb-4">
            <div class="${themeUtils.getClasses('icon')} w-12 h-12">
              <svg class="w-6 h-6 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0M15 17a2 2 0 104 0"></path>
              </svg>
            </div>
            <div>
              <p class="font-semibold neu-text-primary">${trip.vehicle.make} ${trip.vehicle.model}</p>
              <p class="text-sm neu-text-secondary">${trip.vehicle.color} • ${trip.vehicle.year}</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            ${trip.amenities.includes('wifi') ? '<div class="flex items-center space-x-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg"><svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"></path></svg><span class="text-sm text-blue-800 dark:text-blue-200">WiFi</span></div>' : ''}
            ${trip.amenities.includes('ac') ? '<div class="flex items-center space-x-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg"><svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path></svg><span class="text-sm text-green-800 dark:text-green-200">Climatisation</span></div>' : ''}
            ${trip.amenities.includes('music') ? '<div class="flex items-center space-x-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg"><svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg><span class="text-sm text-purple-800 dark:text-purple-200">Musique</span></div>' : ''}
            ${trip.amenities.includes('phone_charger') ? '<div class="flex items-center space-x-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg"><svg class="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg><span class="text-sm text-yellow-800 dark:text-yellow-200">Chargeur</span></div>' : ''}
          </div>
        </div>

        <!-- Places disponibles -->
        <div class="${themeUtils.getClasses('card')}">
          <h3 class="text-lg font-semibold neu-text-primary mb-4">Places disponibles</h3>
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span class="neu-text-primary">${trip.availableSeats} place(s) disponible(s) sur ${trip.totalSeats}</span>
            </div>
            <div class="flex space-x-1">
              ${Array.from({length: trip.totalSeats}, (_, i) => 
                `<div class="${themeUtils.getClasses('inset')} w-6 h-6 rounded flex items-center justify-center ${i < trip.totalSeats - trip.availableSeats ? 'bg-red-100 dark:bg-red-900/20' : 'bg-green-100 dark:bg-green-900/20'}">
                  ${i < trip.totalSeats - trip.availableSeats ? 
                    '<svg class="w-3 h-3 text-red-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>' : 
                    '<svg class="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>'
                  }
                </div>`
              ).join('')}
            </div>
          </div>
          
          <div class="space-y-3">
            <div>
              <label class="neu-label">Nombre de places à réserver</label>
              <select id="seats-select" class="${themeUtils.getClasses('input')} w-full">
                ${Array.from({length: Math.min(trip.availableSeats, 4)}, (_, i) => 
                  `<option value="${i + 1}">${i + 1} place${i > 0 ? 's' : ''}</option>`
                ).join('')}
              </select>
            </div>
            
            <div class="${themeUtils.getClasses('inset')} flex items-center justify-between p-3 rounded-lg">
              <span class="neu-text-primary">Total à payer</span>
              <span id="total-price" class="text-xl font-bold neu-text-primary-brand">${trip.price.toLocaleString()} F CFA</span>
            </div>
          </div>
        </div>

        <!-- Bouton de réservation -->
        <div class="sticky bottom-4">
          <button id="book-btn" class="neu-button-primary w-full py-4 font-semibold text-lg text-white shadow-lg">
            <span id="book-text">Réserver maintenant</span>
            <div id="book-loading" class="hidden flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Réservation en cours...
            </div>
          </button>
        </div>

        <!-- Notifications -->
        <div id="notifications" class="fixed top-20 right-4 z-50 space-y-2"></div>
      </div>
    </main>
  `;

  root.appendChild(container);

  // Ajouter le sélecteur de thème
  addThemeSelectorToPage({ compact: true, position: 'top-right' });

  // Initialiser les fonctionnalités
  initializeTripDetailsFeatures(container, trip);
  
  // S'abonner aux changements de thème
  themeService.subscribe(() => {
    updateDynamicColors(container);
  });
  
  // Appliquer les couleurs initiales
  updateDynamicColors(container);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function updateDynamicColors(container) {
  // Mettre à jour les lignes de route
  const routeLines = container.querySelectorAll('.route-line');
  routeLines.forEach(line => {
    line.style.backgroundColor = 'var(--text-tertiary)';
    line.style.opacity = '0.3';
  });
}

function initializeTripDetailsFeatures(container, trip) {
  const backBtn = container.querySelector('#back-btn');
  const shareBtn = container.querySelector('#share-btn');
  const contactBtn = container.querySelector('#contact-driver');
  const callBtn = container.querySelector('#call-driver');
  const seatsSelect = container.querySelector('#seats-select');
  const totalPrice = container.querySelector('#total-price');
  const bookBtn = container.querySelector('#book-btn');
  const bookText = container.querySelector('#book-text');
  const bookLoading = container.querySelector('#book-loading');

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

  // Bouton retour
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/results';
  });

  // Bouton partage
  shareBtn.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({
        title: `Trajet ${trip.from} → ${trip.to}`,
        text: `Trajet avec ${trip.driver.name} le ${formatDate(trip.date)} à ${trip.startTime}`,
        url: window.location.href
      });
    } else {
      // Fallback: copier dans le presse-papier
      navigator.clipboard.writeText(window.location.href).then(() => {
        showNotification('Lien copié dans le presse-papier', 'success');
      });
    }
  });

  // Contact conducteur
  contactBtn.addEventListener('click', () => {
    // Rediriger vers la messagerie avec ce conducteur
    window.location.hash = `#/messages/${trip.id}`;
  });

  // Appeler conducteur
  callBtn.addEventListener('click', () => {
    showNotification(`Appel vers ${trip.driver.name}`, 'info');
  });

  // Calcul du prix total
  seatsSelect.addEventListener('change', () => {
    const seats = parseInt(seatsSelect.value);
    const total = trip.price * seats;
    totalPrice.textContent = `${total.toLocaleString()} F CFA`;
  });

  // Réservation
  bookBtn.addEventListener('click', async () => {
    const seats = parseInt(seatsSelect.value);
    const total = trip.price * seats;

    // Animation de chargement
    bookBtn.disabled = true;
    bookText.classList.add('hidden');
    bookLoading.classList.remove('hidden');

    try {
      // Simuler le processus de réservation
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Sauvegarder les détails de la réservation
      const booking = {
        tripId: trip.id,
        driver: trip.driver.name,
        from: trip.from,
        to: trip.to,
        date: trip.date,
        time: trip.startTime,
        seats: seats,
        totalPrice: total,
        bookingId: `BK${Date.now()}`,
        status: 'confirmed'
      };

      if (window.yobalemasState) {
        window.yobalemasState.booking = booking;
      } else {
        window.yobalemasState = { booking: booking };
      }

      showNotification('Réservation confirmée !', 'success');
      
      // Rediriger vers la confirmation
      window.location.hash = '#/confirm';
    } catch (error) {
      showNotification('Erreur lors de la réservation', 'error');
    } finally {
      bookBtn.disabled = false;
      bookText.classList.remove('hidden');
      bookLoading.classList.add('hidden');
    }
  });
}