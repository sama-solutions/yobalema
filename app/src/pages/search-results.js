// Page des résultats de recherche avec design neumorphique et mode sombre
import { themeUtils, themeService } from '../services/theme.js';
import { addThemeSelectorToPage } from '../components/theme-selector.js';

export function mountSearchResults(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  // Récupérer les paramètres de recherche
  const searchParams = window.yobalemasState?.search || {
    from: 'Dakar',
    to: 'Thiès',
    date: new Date().toISOString().split('T')[0],
    pax: 1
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
          <h1 class="text-lg font-bold neu-text-primary">${searchParams.from} → ${searchParams.to}</h1>
          <p class="text-sm neu-text-secondary">${formatDate(searchParams.date)} • ${searchParams.pax} passager(s)</p>
        </div>
        <button id="filter-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-4">
        <!-- Statistiques de recherche -->
        <div class="${themeUtils.getClasses('card')}">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm neu-text-secondary">Trajets trouvés</p>
              <p class="text-2xl font-bold neu-text-primary-brand" id="results-count">3</p>
            </div>
            <div class="text-right">
              <p class="text-sm neu-text-secondary">Prix moyen</p>
              <p class="text-lg font-semibold neu-text-primary">2 750 F CFA</p>
            </div>
          </div>
        </div>

        <!-- Filtres rapides -->
        <div class="${themeUtils.getClasses('card')}">
          <div class="neu-nav">
            <button class="neu-nav-item active" data-filter="all">
              Tous
            </button>
            <button class="neu-nav-item" data-filter="morning">
              Matin
            </button>
            <button class="neu-nav-item" data-filter="afternoon">
              Après-midi
            </button>
            <button class="neu-nav-item" data-filter="cheap">
              Moins cher
            </button>
          </div>
        </div>

        <!-- Liste des trajets -->
        <div id="trips-list" class="space-y-4">
          <!-- Trajet 1 -->
          <div class="trip-card neu-trip-card" data-trip-id="1" data-time="morning" data-price="2500">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <div class="${themeUtils.getClasses('raised')} w-12 h-12 rounded-full p-1">
                  <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Moussa Diop" class="w-full h-full rounded-full object-cover">
                </div>
                <div>
                  <h3 class="font-semibold neu-text-primary">Moussa Diop</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(5)}
                    </div>
                    <span class="text-sm neu-text-secondary">(4.9)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold neu-text-primary-brand">2 500 F</p>
                <p class="text-sm neu-text-secondary">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">08:30</p>
                  <p class="text-sm neu-text-secondary">${searchParams.from}</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="text-sm neu-text-tertiary">1h 15min</div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">09:45</p>
                  <p class="text-sm neu-text-secondary">${searchParams.to}</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-secondary">2 places</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-success">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="neu-badge amenity-badge">WiFi</span>
                <span class="neu-badge amenity-badge">Clim</span>
              </div>
            </div>
          </div>

          <!-- Trajet 2 -->
          <div class="trip-card neu-trip-card" data-trip-id="2" data-time="morning" data-price="3000">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <div class="${themeUtils.getClasses('raised')} w-12 h-12 rounded-full p-1">
                  <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Awa Ndiaye" class="w-full h-full rounded-full object-cover">
                </div>
                <div>
                  <h3 class="font-semibold neu-text-primary">Awa Ndiaye</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(4)}${'☆'}
                    </div>
                    <span class="text-sm neu-text-secondary">(4.8)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold neu-text-primary-brand">3 000 F</p>
                <p class="text-sm neu-text-secondary">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">10:10</p>
                  <p class="text-sm neu-text-secondary">${searchParams.from}</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="text-sm neu-text-tertiary">1h 15min</div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">11:25</p>
                  <p class="text-sm neu-text-secondary">${searchParams.to}</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 515.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-secondary">1 place</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-success">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="neu-badge amenity-badge">Clim</span>
                <span class="neu-badge amenity-badge">Musique</span>
              </div>
            </div>
          </div>

          <!-- Trajet 3 -->
          <div class="trip-card neu-trip-card" data-trip-id="3" data-time="afternoon" data-price="8000">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center space-x-3">
                <div class="${themeUtils.getClasses('raised')} w-12 h-12 rounded-full p-1">
                  <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="Ibrahima Fall" class="w-full h-full rounded-full object-cover">
                </div>
                <div>
                  <h3 class="font-semibold neu-text-primary">Ibrahima Fall</h3>
                  <div class="flex items-center space-x-1">
                    <div class="flex text-yellow-400">
                      ${'★'.repeat(4)}${'☆'}
                    </div>
                    <span class="text-sm neu-text-secondary">(4.7)</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold neu-text-primary-brand">8 000 F</p>
                <p class="text-sm neu-text-secondary">par personne</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">14:00</p>
                  <p class="text-sm neu-text-secondary">Dakar</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="text-sm neu-text-tertiary">3h 30min</div>
                  <div class="flex-1 h-0.5 mx-2 route-line"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold neu-text-primary">17:30</p>
                  <p class="text-sm neu-text-secondary">Saint-Louis</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 515.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 919.288 0M15 7a3 3 0 11-6 0 3 3 0 616 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-secondary">3 places</span>
                </div>
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 neu-text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm neu-text-success">Vérifié</span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="neu-badge amenity-badge">WiFi</span>
                <span class="neu-badge amenity-badge">Clim</span>
                <span class="neu-badge amenity-badge">Chargeur</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Message si aucun résultat -->
        <div id="no-results" class="hidden text-center py-8">
          <div class="${themeUtils.getClasses('card')} text-center">
            <svg class="w-16 h-16 neu-text-tertiary mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 20a7.962 7.962 0 01-5-1.709M5 18V6a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2z"></path>
            </svg>
            <h3 class="text-lg font-semibold neu-text-primary mb-2">Aucun trajet trouvé</h3>
            <p class="neu-text-secondary">Essayez de modifier vos critères de recherche</p>
          </div>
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
  initializeResultsFeatures(container);
  
  // S'abonner aux changements de thème pour mettre à jour les couleurs
  themeService.subscribe(() => {
    updateDynamicColors(container);
  });
  
  // Appliquer les couleurs initiales
  updateDynamicColors(container);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}

function updateDynamicColors(container) {
  // Mettre à jour les lignes de route
  const routeLines = container.querySelectorAll('.route-line');
  routeLines.forEach(line => {
    line.style.backgroundColor = 'var(--text-tertiary)';
    line.style.opacity = '0.3';
  });
  
  // Mettre à jour les badges d'amenités
  const amenityBadges = container.querySelectorAll('.amenity-badge');
  amenityBadges.forEach(badge => {
    badge.style.backgroundColor = 'var(--bg-tertiary)';
    badge.style.color = 'var(--text-secondary)';
  });
}

function initializeResultsFeatures(container) {
  const backBtn = container.querySelector('#back-btn');
  const filterBtns = container.querySelectorAll('.neu-nav-item');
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
        b.classList.remove('active');
      });

      // Ajouter la classe active au bouton cliqué
      btn.classList.add('active');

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