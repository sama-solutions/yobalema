// Page de recherche avec design neumorphique
import { themeUtils } from '../services/theme.js';

export function mountSearch(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  container.innerHTML = `
    <header class="neu-header sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-gradient-to-br from-primary to-secondary">
            <span class="text-white font-bold text-lg">Y</span>
          </div>
          <h1 class="text-xl font-bold neu-text-primary">Yobaléma</h1>
        </div>
        <div class="flex items-center space-x-2">
          <button id="profile-btn" class="${themeUtils.getClasses('button')} p-2">
            <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </button>
          <button id="location-btn" class="${themeUtils.getClasses('button')} p-2">
            <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-6">
        <!-- Titre accrocheur -->
        <div class="text-center py-6">
          <h2 class="text-3xl font-bold neu-text-primary mb-3">Où souhaitez-vous aller ?</h2>
          <p class="neu-text-secondary text-lg">Trouvez un trajet en quelques clics</p>
        </div>

        <!-- Formulaire de recherche -->
        <div class="${themeUtils.getClasses('card')}">
          <div class="space-y-6">
            <!-- Champ Départ -->
            <div class="relative">
              <label class="block text-sm font-medium neu-text-secondary mb-3">Départ</label>
              <div class="relative">
                <input id="from" class="${themeUtils.getClasses('input')} has-icons-both w-full py-4 text-lg" 
                       placeholder="D'où partez-vous ?" autocomplete="off" />
                <div class="${themeUtils.getClasses('icon')} absolute left-3 top-3 w-8 h-8">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  </svg>
                </div>
                <button id="use-location" class="${themeUtils.getClasses('button')} absolute right-3 top-3 w-8 h-8 p-1">
                  <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                  </svg>
                </button>
              </div>
              <div id="from-suggestions" class="absolute z-10 w-full ${themeUtils.getClasses('card')} mt-2 hidden max-h-48 overflow-y-auto"></div>
            </div>

            <!-- Bouton d'échange -->
            <div class="flex justify-center">
              <button id="swap-btn" class="${themeUtils.getClasses('button')} p-3 rounded-full">
                <svg class="w-6 h-6 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path>
                </svg>
              </button>
            </div>

            <!-- Champ Arrivée -->
            <div class="relative">
              <label class="block text-sm font-medium neu-text-secondary mb-3">Arrivée</label>
              <div class="relative">
                <input id="to" class="${themeUtils.getClasses('input')} has-icon-left w-full py-4 text-lg" 
                       placeholder="Où allez-vous ?" autocomplete="off" />
                <div class="${themeUtils.getClasses('icon')} absolute left-3 top-3 w-8 h-8">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  </svg>
                </div>
              </div>
              <div id="to-suggestions" class="absolute z-10 w-full ${themeUtils.getClasses('card')} mt-2 hidden max-h-48 overflow-y-auto"></div>
            </div>

            <!-- Date et Passagers -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium neu-text-secondary mb-3">Date</label>
                <input id="date" type="date" class="${themeUtils.getClasses('input')} w-full py-4" />
              </div>
              <div>
                <label class="block text-sm font-medium neu-text-secondary mb-3">Passagers</label>
                <select id="pax" class="${themeUtils.getClasses('input')} w-full py-4">
                  <option value="1">1 passager</option>
                  <option value="2">2 passagers</option>
                  <option value="3">3 passagers</option>
                  <option value="4">4 passagers</option>
                </select>
              </div>
            </div>

            <!-- Bouton de recherche -->
            <button id="submit" class="neu-button-primary w-full py-4 rounded-xl font-semibold text-lg text-white shadow-lg">
              <span id="submit-text">Trouver un trajet</span>
              <div id="submit-loading" class="hidden flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Recherche en cours...
              </div>
            </button>
          </div>
        </div>

        <!-- Trajets populaires -->
        <div class="${themeUtils.getClasses('card')}">
          <h3 class="text-lg font-semibold neu-text-primary mb-4">Trajets populaires</h3>
          <div id="popular-routes" class="space-y-3">
            <div class="neu-trip-card p-4 cursor-pointer hover:transform hover:scale-105 transition-all" data-from="Dakar" data-to="Thiès">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-lg font-semibold neu-text-primary">Dakar → Thiès</div>
                  <div class="text-sm neu-text-secondary">45 trajets/semaine • À partir de 2 500 F</div>
                </div>
                <div class="${themeUtils.getClasses('icon')} w-10 h-10">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="neu-trip-card p-4 cursor-pointer hover:transform hover:scale-105 transition-all" data-from="Dakar" data-to="Saint-Louis">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-lg font-semibold neu-text-primary">Dakar → Saint-Louis</div>
                  <div class="text-sm neu-text-secondary">23 trajets/semaine • À partir de 8 000 F</div>
                </div>
                <div class="${themeUtils.getClasses('icon')} w-10 h-10">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            <div class="neu-trip-card p-4 cursor-pointer hover:transform hover:scale-105 transition-all" data-from="Dakar" data-to="Kaolack">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-lg font-semibold neu-text-primary">Dakar → Kaolack</div>
                  <div class="text-sm neu-text-secondary">18 trajets/semaine • À partir de 5 000 F</div>
                </div>
                <div class="${themeUtils.getClasses('icon')} w-10 h-10">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Notifications -->
        <div id="notifications" class="fixed top-20 right-4 z-50 space-y-2"></div>
      </div>
    </main>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeSearchFeatures(container);
}

function initializeSearchFeatures(container) {
  const fromInput = container.querySelector('#from');
  const toInput = container.querySelector('#to');
  const dateInput = container.querySelector('#date');
  const paxSelect = container.querySelector('#pax');
  const submitBtn = container.querySelector('#submit');
  const submitText = container.querySelector('#submit-text');
  const submitLoading = container.querySelector('#submit-loading');
  const swapBtn = container.querySelector('#swap-btn');
  const locationBtn = container.querySelector('#location-btn');
  const useLocationBtn = container.querySelector('#use-location');
  const profileBtn = container.querySelector('#profile-btn');
  const popularRoutes = container.querySelectorAll('[data-from]');

  // Définir la date par défaut à aujourd'hui
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;

  // Villes sénégalaises pour l'autocomplétion
  const cities = [
    { name: 'Dakar', region: 'Dakar' },
    { name: 'Thiès', region: 'Thiès' },
    { name: 'Saint-Louis', region: 'Saint-Louis' },
    { name: 'Kaolack', region: 'Kaolack' },
    { name: 'Ziguinchor', region: 'Ziguinchor' },
    { name: 'Mbour', region: 'Thiès' },
    { name: 'Touba', region: 'Diourbel' },
    { name: 'Rufisque', region: 'Dakar' }
  ];

  // Fonction pour afficher les notifications
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className = `${bgColor} text-white px-4 py-3 rounded-xl shadow-lg transform transition-all duration-300 translate-x-full`;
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

  // Autocomplétion simple
  function setupAutocomplete(input, suggestionsContainer) {
    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (query.length < 2) {
        suggestionsContainer.classList.add('hidden');
        return;
      }

      const matches = cities.filter(city => 
        city.name.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        suggestionsContainer.classList.add('hidden');
        return;
      }

      suggestionsContainer.innerHTML = '';
      matches.forEach(city => {
        const item = document.createElement('div');
        item.className = `p-4 hover:${themeUtils.getBgColor('tertiary')} cursor-pointer border-b border-gray-200 dark:border-gray-700 last:border-b-0 transition-colors`;
        item.innerHTML = `
          <div class="font-medium ${themeUtils.getTextColor()}">${city.name}</div>
          <div class="text-sm ${themeUtils.getTextColor('secondary')}">${city.region}</div>
        `;
        
        item.addEventListener('click', () => {
          input.value = city.name;
          suggestionsContainer.classList.add('hidden');
        });
        
        suggestionsContainer.appendChild(item);
      });

      suggestionsContainer.classList.remove('hidden');
    });

    input.addEventListener('blur', () => {
      setTimeout(() => {
        suggestionsContainer.classList.add('hidden');
      }, 200);
    });
  }

  // Initialiser l'autocomplétion
  const fromSuggestions = container.querySelector('#from-suggestions');
  const toSuggestions = container.querySelector('#to-suggestions');
  setupAutocomplete(fromInput, fromSuggestions);
  setupAutocomplete(toInput, toSuggestions);

  // Bouton d'échange
  swapBtn.addEventListener('click', () => {
    const fromValue = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = fromValue;
    showNotification('Départ et arrivée échangés', 'info');
  });

  // Géolocalisation
  function useCurrentLocation() {
    locationBtn.classList.add('neu-pulse');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fromInput.value = 'Dakar';
          showNotification('Position détectée: Dakar', 'success');
          locationBtn.classList.remove('neu-pulse');
        },
        (error) => {
          fromInput.value = 'Dakar';
          showNotification('Position par défaut: Dakar', 'info');
          locationBtn.classList.remove('neu-pulse');
        }
      );
    } else {
      fromInput.value = 'Dakar';
      showNotification('Géolocalisation non supportée', 'warning');
      locationBtn.classList.remove('neu-pulse');
    }
  }

  locationBtn.addEventListener('click', useCurrentLocation);
  useLocationBtn.addEventListener('click', useCurrentLocation);

  // Bouton profil
  profileBtn.addEventListener('click', () => {
    const isAuthenticated = localStorage.getItem('yobalema_auth') === 'true';
    
    if (isAuthenticated) {
      window.location.hash = '#/profile';
    } else {
      window.location.hash = '#/auth/login';
    }
  });

  // Trajets populaires
  popularRoutes.forEach(route => {
    route.addEventListener('click', () => {
      const from = route.dataset.from;
      const to = route.dataset.to;
      
      fromInput.value = from;
      toInput.value = to;
      
      // Déclencher les événements input pour activer la validation
      fromInput.dispatchEvent(new Event('input', { bubbles: true }));
      toInput.dispatchEvent(new Event('input', { bubbles: true }));
      
      // Déclencher manuellement la validation après avoir rempli les champs
      setTimeout(() => {
        validateForm();
      }, 100);
      
      showNotification(`Trajet sélectionné: ${from} → ${to}`, 'success');
    });
  });

  // Validation en temps réel
  function validateForm() {
    const from = fromInput.value.trim();
    const to = toInput.value.trim();
    const date = dateInput.value;
    
    const isValid = from && to && date;
    
    if (isValid) {
      submitBtn.classList.remove('opacity-50');
      submitBtn.disabled = false;
    } else {
      submitBtn.classList.add('opacity-50');
      submitBtn.disabled = true;
    }
    
    return isValid;
  }

  [fromInput, toInput, dateInput].forEach(input => {
    input.addEventListener('input', validateForm);
  });

  // Soumission du formulaire
  submitBtn.addEventListener('click', async () => {
    if (!validateForm()) {
      showNotification('Veuillez remplir tous les champs obligatoires', 'warning');
      return;
    }

    const from = fromInput.value.trim();
    const to = toInput.value.trim();
    const date = dateInput.value;
    const pax = parseInt(paxSelect.value, 10);

    // Animation de chargement
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    submitLoading.classList.remove('hidden');

    try {
      // Sauvegarder les paramètres de recherche
      if (window.yobalemasState) {
        window.yobalemasState.search = { from, to, date, pax };
      } else {
        window.yobalemasState = { search: { from, to, date, pax } };
      }

      // Simuler un délai de recherche
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      showNotification(`Recherche: ${from} → ${to} le ${date}`, 'success');
      
      // Rediriger vers les résultats
      window.location.hash = '#/results';
    } catch (error) {
      showNotification('Erreur lors de la recherche', 'error');
    } finally {
      submitBtn.disabled = false;
      submitText.classList.remove('hidden');
      submitLoading.classList.add('hidden');
    }
  });

  // Validation initiale
  validateForm();
}