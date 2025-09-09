// Page des résultats de recherche fonctionnelle
export function mountSearchResults(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col bg-gray-50';

  // Récupérer les paramètres de recherche
  const searchParams = window.yobalemasState?.search || {
    from: 'Dakar',
    to: 'Thiès',
    date: new Date().toISOString().split('T')[0],
    pax: 1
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
          <h1 class="text-lg font-bold text-gray-800">${searchParams.from} → ${searchParams.to}</h1>
          <p class="text-sm text-gray-600">${formatDate(searchParams.date)} • ${searchParams.pax} passager(s)</p>
        </div>
        <button id="filter-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-4">
        <!-- Statistiques de recherche -->
        <div class="bg-white p-4 rounded-xl shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Trajets trouvés</p>
              <p class="text-2xl font-bold text-primary" id="results-count">3</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-600">Prix moyen</p>
              <p class="text-lg font-semibold text-gray-900">2 750 F CFA</p>
            </div>
          </div>
        </div>

        <!-- Filtres rapides -->
        <div class="bg-white p-4 rounded-xl shadow-sm">
          <div class="flex space-x-2 overflow-x-auto">
            <button class="filter-btn active px-3 py-1 rounded-full text-sm whitespace-nowrap bg-primary text-white" data-filter="all">
              Tous
            </button>
            <button class="filter-btn px-3 py-1 rounded-full text-sm whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200" data-filter="morning">
              Matin
            </button>
            <button class="filter-btn px-3 py-1 rounded-full text-sm whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200" data-filter="afternoon">
              Après-midi
            </button>
            <button class="filter-btn px-3 py-1 rounded-full text-sm whitespace-nowrap bg-gray-100 text-gray-700 hover:bg-gray-200" data-filter="cheap">
              Moins cher
            </button>
          </div>
        </div>

        <!-- Liste des trajets -->
        <div id="trips-list" class="space-y-4">
          <!-- Trajet 1 -->
          <div class="trip-card bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow" data-trip-id="1" data-time="morning" data-price="2500">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Moussa Diop" class="w-12 h-12 rounded-full">
                <div>
                  <h3 class="font-semibold text-gray-900">Moussa Diop</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(5)}
                    </div>
                    <span class="text-sm text-gray-600">(4.9)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-primary">2 500 F</p>
                <p class="text-sm text-gray-600">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold">08:30</p>
                  <p class="text-sm text-gray-600">${searchParams.from}</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="text-sm text-gray-600">1h 15min</div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold">09:45</p>
                  <p class="text-sm text-gray-600">${searchParams.to}</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">2 places</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">WiFi</span>
                <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Clim</span>
              </div>
            </div>
          </div>

          <!-- Trajet 2 -->
          <div class="trip-card bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow" data-trip-id="2" data-time="morning" data-price="3000">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Awa Ndiaye" class="w-12 h-12 rounded-full">
                <div>
                  <h3 class="font-semibold text-gray-900">Awa Ndiaye</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(4)}${'☆'}
                    </div>
                    <span class="text-sm text-gray-600">(4.8)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-primary">3 000 F</p>
                <p class="text-sm text-gray-600">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold">10:10</p>
                  <p class="text-sm text-gray-600">${searchParams.from}</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="text-sm text-gray-600">1h 15min</div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold">11:25</p>
                  <p class="text-sm text-gray-600">${searchParams.to}</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">1 place</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Clim</span>
                <span class="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">Musique</span>
              </div>
            </div>
          </div>

          <!-- Trajet 3 -->
          <div class="trip-card bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow" data-trip-id="3" data-time="afternoon" data-price="8000">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="Ibrahima Fall" class="w-12 h-12 rounded-full">
                <div>
                  <h3 class="font-semibold text-gray-900">Ibrahima Fall</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(4)}${'☆'}
                    </div>
                    <span class="text-sm text-gray-600">(4.7)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-primary">8 000 F</p>
                <p class="text-sm text-gray-600">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold">14:00</p>
                  <p class="text-sm text-gray-600">Dakar</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="text-sm text-gray-600">3h 30min</div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold">17:30</p>
                  <p class="text-sm text-gray-600">Saint-Louis</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">3 places</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm text-gray-600">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">WiFi</span>
                <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Clim</span>
                <span class="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Chargeur</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Message si aucun résultat -->
        <div id="no-results" class="hidden text-center py-8">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 20a7.962 7.962 0 01-5-1.709M5 18V6a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2z"></path>
          </svg>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Aucun trajet trouvé</h3>
          <p class="text-gray-600">Essayez de modifier vos critères de recherche</p>
        </div>

        <!-- Notifications -->
        <div id="notifications" class="fixed top-20 right-4 z-50 space-y-2"></div>
      </div>
    </main>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeResultsFeatures(container);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}

function initializeResultsFeatures(container) {
  const backBtn = container.querySelector('#back-btn');
  const filterBtns = container.querySelectorAll('.filter-btn');
  const tripCards = container.querySelectorAll('.trip-card');
  const noResults = container.querySelector('#no-results');
  const resultsList = container.querySelector('#trips-list');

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
    window.location.hash = '#/search';
  });

  // Filtres
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Retirer la classe active de tous les boutons
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-primary', 'text-white');
        b.classList.add('bg-gray-100', 'text-gray-700');
      });

      // Ajouter la classe active au bouton cliqué
      btn.classList.add('active', 'bg-primary', 'text-white');
      btn.classList.remove('bg-gray-100', 'text-gray-700');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      tripCards.forEach(card => {
        let shouldShow = true;

        if (filter === 'morning') {
          const time = card.dataset.time;
          shouldShow = time === 'morning';
        } else if (filter === 'afternoon') {
          const time = card.dataset.time;
          shouldShow = time === 'afternoon';
        } else if (filter === 'cheap') {
          const price = parseInt(card.dataset.price);
          shouldShow = price <= 3000;
        }

        if (shouldShow) {
          card.style.display = 'block';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Mettre à jour le compteur
      const resultsCount = container.querySelector('#results-count');
      resultsCount.textContent = visibleCount;

      // Afficher/masquer le message "aucun résultat"
      if (visibleCount === 0) {
        resultsList.style.display = 'none';
        noResults.classList.remove('hidden');
      } else {
        resultsList.style.display = 'block';
        noResults.classList.add('hidden');
      }

      showNotification(`Filtre appliqué: ${btn.textContent}`, 'info');
    });
  });

  // Clic sur les cartes de trajet
  tripCards.forEach(card => {
    card.addEventListener('click', () => {
      const tripId = card.dataset.tripId;
      showNotification(`Sélection du trajet ${tripId}`, 'success');
      
      // Sauvegarder le trajet sélectionné
      if (window.yobalemasState) {
        window.yobalemasState.selectedTrip = { id: tripId };
      } else {
        window.yobalemasState = { selectedTrip: { id: tripId } };
      }

      // Rediriger vers les détails
      window.location.hash = `#/trip/${tripId}`;
    });
  });
}