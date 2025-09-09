// Page de recherche fonctionnelle avec interactions
export function mountSearch(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col bg-gray-50';

  container.innerHTML = `
    <header class="bg-white shadow-sm sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">Y</span>
          </div>
          <h1 class="text-lg font-bold text-gray-800">Yobaléma</h1>
        </div>
        <div class="flex items-center space-x-2">
          <button id="profile-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </button>
          <button id="location-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          </button>
        </div>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-4">
        <!-- Titre -->
        <div class="text-center py-4">
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Où souhaitez-vous aller ?</h2>
          <p class="text-gray-600">Trouvez un trajet en quelques clics</p>
        </div>

        <!-- Formulaire de recherche -->
        <div class="bg-white p-6 rounded-xl shadow-lg">
          <div class="space-y-4">
            <!-- Champ Départ -->
            <div class="relative">
              <label class="block text-sm font-medium text-gray-700 mb-2">Départ</label>
              <div class="relative">
                <input id="from" class="w-full border border-gray-300 rounded-lg p-3 pl-10 focus:ring-2 focus:ring-primary focus:border-transparent" 
                       placeholder="D'où partez-vous ?" autocomplete="off" />
                <svg class="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                </svg>
                <button id="use-location" class="absolute right-3 top-3 text-primary hover:text-orange-600">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                  </svg>
                </button>
              </div>
              <div id="from-suggestions" class="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg hidden"></div>
            </div>

            <!-- Bouton d'échange -->
            <div class="flex justify-center">
              <button id="swap-btn" class="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path>
                </svg>
              </button>
            </div>

            <!-- Champ Arrivée -->
            <div class="relative">
              <label class="block text-sm font-medium text-gray-700 mb-2">Arrivée</label>
              <div class="relative">
                <input id="to" class="w-full border border-gray-300 rounded-lg p-3 pl-10 focus:ring-2 focus:ring-primary focus:border-transparent" 
                       placeholder="Où allez-vous ?" autocomplete="off" />
                <svg class="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                </svg>
              </div>
              <div id="to-suggestions" class="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg hidden"></div>
            </div>

            <!-- Date et Passagers -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input id="date" type="date" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Passagers</label>
                <select id="pax" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option value="1">1 passager</option>
                  <option value="2">2 passagers</option>
                  <option value="3">3 passagers</option>
                  <option value="4">4 passagers</option>
                </select>
              </div>
            </div>

            <!-- Bouton de recherche -->
            <button id="submit" class="w-full py-4 rounded-lg bg-primary text-white font-semibold text-lg hover:bg-orange-600 transition-colors shadow-lg">
              <span id="submit-text">Trouver un trajet</span>
              <div id="submit-loading" class="hidden flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Recherche en cours...
              </div>
            </button>
          </div>
        </div>

        <!-- Trajets populaires -->
        <div class="bg-white p-4 rounded-xl shadow">
          <h3 class="text-sm font-semibold text-gray-700 mb-3">Trajets populaires</h3>
          <div id="popular-routes" class="space-y-2">
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" data-from="Dakar" data-to="Thiès">
              <div>
                <div class="text-sm font-medium">Dakar → Thiès</div>
                <div class="text-xs text-gray-500">45 trajets/semaine • À partir de 2 500 F</div>
              </div>
              <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" data-from="Dakar" data-to="Saint-Louis">
              <div>
                <div class="text-sm font-medium">Dakar → Saint-Louis</div>
                <div class="text-xs text-gray-500">23 trajets/semaine • À partir de 8 000 F</div>
              </div>
              <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" data-from="Dakar" data-to="Kaolack">
              <div>
                <div class="text-sm font-medium">Dakar → Kaolack</div>
                <div class="text-xs text-gray-500">18 trajets/semaine • À partir de 5 000 F</div>
              </div>
              <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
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
  initializeBasicFeatures(container);
}

function initializeBasicFeatures(container) {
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

    notification.className = `${bgColor} text-white px-4 py-2 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
    notification.textContent = message;

    const notificationsContainer = container.querySelector('#notifications');
    notificationsContainer.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);

    // Suppression automatique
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
        item.className = 'p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0';
        item.innerHTML = `
          <div class="font-medium">${city.name}</div>
          <div class="text-sm text-gray-500">${city.region}</div>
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
    locationBtn.classList.add('animate-pulse');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulation - en réalité on ferait un appel à une API de géocodage inverse
          fromInput.value = 'Dakar';
          showNotification('Position détectée: Dakar', 'success');
          locationBtn.classList.remove('animate-pulse');
        },
        (error) => {
          fromInput.value = 'Dakar';
          showNotification('Position par défaut: Dakar', 'info');
          locationBtn.classList.remove('animate-pulse');
        }
      );
    } else {
      fromInput.value = 'Dakar';
      showNotification('Géolocalisation non supportée', 'warning');
      locationBtn.classList.remove('animate-pulse');
    }
  }

  locationBtn.addEventListener('click', useCurrentLocation);
  useLocationBtn.addEventListener('click', useCurrentLocation);

  // Bouton profil
  profileBtn.addEventListener('click', () => {
    // Vérifier si l'utilisateur est connecté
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
      fromInput.value = route.dataset.from;
      toInput.value = route.dataset.to;
      showNotification(`Trajet sélectionné: ${route.dataset.from} → ${route.dataset.to}`, 'success');
    });
  });

  // Validation en temps réel
  function validateForm() {
    const isValid = fromInput.value.trim() && toInput.value.trim() && dateInput.value;
    submitBtn.classList.toggle('opacity-50', !isValid);
    submitBtn.disabled = !isValid;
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
      // Sauvegarder les paramètres de recherche dans le state global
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