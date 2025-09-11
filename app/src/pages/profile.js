import { createVehicleGallery } from "../components/vehicle-gallery.js";
// Page de profil utilisateur avec design neumorphique
import { themeUtils } from '../services/theme.js';

export function mountProfile(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  // Récupérer l'utilisateur connecté
  const user = window.yobalemasState?.user || JSON.parse(localStorage.getItem('yobalema_user') || 'null');
  
  if (!user) {
    window.location.hash = '#/auth/login';
    return;
  }

  container.innerHTML = `
    <header class="neu-header sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <h1 class="text-xl font-bold ${themeUtils.getTextColor()}">Mon profil</h1>
        <button id="settings-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-6">
        <!-- Profil principal -->
        <div class="${themeUtils.getClasses('card')} text-center">
          <div class="relative inline-block mb-6">
            <div class="${themeUtils.getClasses('raised')} w-24 h-24 rounded-full p-1 mx-auto">
              <img src="${user.avatar}" alt="${user.name}" class="w-full h-full rounded-full object-cover">
            </div>
            <button id="change-avatar" class="neu-button-primary absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </button>
          </div>
          
          <h2 class="text-2xl font-bold ${themeUtils.getTextColor()} mb-2">${user.name}</h2>
          <p class="${themeUtils.getTextColor('secondary')} mb-4">${user.email}</p>
          
          <div class="flex items-center justify-center space-x-4 mb-6">
            ${user.verified ? `
              <div class="flex items-center space-x-2 text-green-600">
                <div class="${themeUtils.getClasses('icon')} w-6 h-6 bg-green-100">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <span class="text-sm font-medium">Vérifié</span>
              </div>
            ` : `
              <button id="verify-account" class="flex items-center space-x-2 text-orange-600 hover:text-orange-700">
                <div class="${themeUtils.getClasses('icon')} w-6 h-6 bg-orange-100">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>
                <span class="text-sm font-medium">Vérifier</span>
              </button>
            `}
            
            <div class="text-sm ${themeUtils.getTextColor('secondary')}">
              Membre depuis ${formatJoinDate(user.joinDate)}
            </div>
          </div>

          <div class="grid grid-cols-3 gap-6">
            <div class="${themeUtils.getClasses('inset')} p-4 rounded-xl">
              <p class="text-2xl font-bold text-primary">12</p>
              <p class="text-xs ${themeUtils.getTextColor('secondary')}">Trajets</p>
            </div>
            <div class="${themeUtils.getClasses('inset')} p-4 rounded-xl">
              <p class="text-2xl font-bold text-green-600">4.8</p>
              <p class="text-xs ${themeUtils.getTextColor('secondary')}">Note</p>
            </div>
            <div class="${themeUtils.getClasses('inset')} p-4 rounded-xl">
              <p class="text-2xl font-bold text-blue-600">85%</p>
              <p class="text-xs ${themeUtils.getTextColor('secondary')}">Ponctualité</p>
            </div>
          </div>
        </div>

        <!-- Actions rapides -->
        <div class="grid grid-cols-2 gap-4">
          <button id="edit-profile" class="${themeUtils.getClasses('card')} p-4 hover:transform hover:scale-105 transition-all">
            <div class="text-center">
              <div class="${themeUtils.getClasses('icon')} w-12 h-12 bg-primary/10 mx-auto mb-3">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
              </div>
              <p class="text-sm font-medium ${themeUtils.getTextColor()}">Modifier</p>
            </div>
          </button>

          <button id="my-trips" class="${themeUtils.getClasses('card')} p-4 hover:transform hover:scale-105 transition-all">
            <div class="text-center">
              <div class="${themeUtils.getClasses('icon')} w-12 h-12 bg-blue-100 mx-auto mb-3">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
              </div>
              <p class="text-sm font-medium ${themeUtils.getTextColor()}">Mes trajets</p>
            </div>
          </button>
        </div>

        <!-- Devenir chauffeur -->
        <div class="${themeUtils.getClasses('card')} p-6 text-center bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
          <div class="${themeUtils.getClasses('icon')} w-16 h-16 bg-primary/20 mx-auto mb-4">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
            </svg>
          </div>
          <h3 class="text-lg font-bold ${themeUtils.getTextColor()} mb-2">Devenir Chauffeur Yobaléma</h3>
          <p class="${themeUtils.getTextColor('secondary')} mb-4">Gagnez de l'argent en conduisant avec votre propre véhicule</p>
          <div class="flex items-center justify-center space-x-4 mb-4 text-sm ${themeUtils.getTextColor('secondary')}">
            <div class="flex items-center space-x-1">
              <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
              </svg>
              <span>Revenus flexibles</span>
            </div>
            <div class="flex items-center space-x-1">
              <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
              </svg>
              <span>Horaires libres</span>
            </div>
          </div>
          <button id="become-driver" class="neu-button-primary w-full py-3 rounded-xl font-medium text-white">
            🚗 Commencer l'inscription
          </button>
        </div>

        <!-- Menu principal -->
        <div class="${themeUtils.getClasses('card')} overflow-hidden">
          <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <!-- Favoris -->
            <button id="favorites" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-red-100">
                <svg class="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Favoris</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Trajets et conducteurs favoris</p>
              </div>
              <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            <!-- Historique -->
            <button id="history" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-purple-100">
                <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Historique</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Tous vos trajets passés</p>
              </div>
              <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            <!-- Paiements -->
            <button id="payments" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-green-100">
                <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Paiements</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Méthodes et historique</p>
              </div>
              <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            <!-- Notifications -->
            <button id="notifications" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-yellow-100">
                <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4 19h6v-6H4v6zM16 3h5v5h-5V3zM4 3h6v6H4V3z"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Notifications</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Préférences et alertes</p>
              </div>
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 bg-red-500 rounded-full"></span>
                <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- Support et légal -->
        <div class="${themeUtils.getClasses('card')} overflow-hidden">
          <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <button id="help" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-blue-100">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Aide & Support</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">FAQ et contact</p>
              </div>
              <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>

            <button id="legal" class="w-full flex items-center space-x-4 p-4 hover:${themeUtils.getBgColor('tertiary')} transition-colors">
              <div class="${themeUtils.getClasses('icon')} w-10 h-10 bg-gray-100">
                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <div class="flex-1 text-left">
                <p class="font-medium ${themeUtils.getTextColor()}">Mentions légales</p>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">CGU et confidentialité</p>
              </div>
              <svg class="w-5 h-5 ${themeUtils.getTextColor('tertiary')}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Déconnexion -->
        <button id="logout" class="w-full neu-button-secondary py-4 rounded-xl font-medium text-white">
          Se déconnecter
        </button>

        <!-- Version -->
        <div class="text-center text-sm ${themeUtils.getTextColor('tertiary')}">
          Yobaléma v1.3 • Made with ❤️ in Senegal
        </div>

        <!-- Notifications -->
        <div id="notifications-container" class="fixed top-4 right-4 z-50 space-y-2"></div>
      </div>
    </main>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeProfileFeatures(container, user);
}

function formatJoinDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 30) {
    return `${diffDays} jour${diffDays > 1 ? 's' : ''}`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} mois`;
  } else {
    const years = Math.floor(diffDays / 365);
    return `${years} an${years > 1 ? 's' : ''}`;
  }
}

function initializeProfileFeatures(container, user) {
  // Récupérer tous les éléments
  const backBtn = container.querySelector('#back-btn');
  const settingsBtn = container.querySelector('#settings-btn');
  const changeAvatarBtn = container.querySelector('#change-avatar');
  const verifyAccountBtn = container.querySelector('#verify-account');
  const editProfileBtn = container.querySelector('#edit-profile');
  const myTripsBtn = container.querySelector('#my-trips');
  const favoritesBtn = container.querySelector('#favorites');
  const historyBtn = container.querySelector('#history');
  const paymentsBtn = container.querySelector('#payments');
  const notificationsBtn = container.querySelector('#notifications');
  const helpBtn = container.querySelector('#help');
  const legalBtn = container.querySelector('#legal');
  const logoutBtn = container.querySelector('#logout');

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

    const notificationsContainer = container.querySelector('#notifications-container');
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

  // Navigation
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/search';
  });

  settingsBtn.addEventListener('click', () => {
    showNotification('Paramètres bientôt disponibles', 'info');
  });

  // Actions profil
  changeAvatarBtn.addEventListener('click', () => {
    showNotification('Changement d\'avatar bientôt disponible', 'info');
  });

  if (verifyAccountBtn) {
    verifyAccountBtn.addEventListener('click', () => {
      showNotification('Vérification de compte bientôt disponible', 'info');
    });
  }

  editProfileBtn.addEventListener('click', () => {
    showNotification('Modification du profil bientôt disponible', 'info');
  });

  myTripsBtn.addEventListener('click', () => {
    showNotification('Historique des trajets bientôt disponible', 'info');
  });

  // Devenir chauffeur
  const becomeDriverBtn = container.querySelector('#become-driver');
  becomeDriverBtn.addEventListener('click', () => {
    window.location.hash = '#/driver-registration';
  });

  // Menu principal
  favoritesBtn.addEventListener('click', () => {
    showNotification('Favoris bientôt disponibles', 'info');
  });

  historyBtn.addEventListener('click', () => {
    showNotification('Historique bientôt disponible', 'info');
  });

  paymentsBtn.addEventListener('click', () => {
    showNotification('Gestion des paiements bientôt disponible', 'info');
  });

  notificationsBtn.addEventListener('click', () => {
    showNotification('Paramètres de notifications bientôt disponibles', 'info');
  });

  helpBtn.addEventListener('click', () => {
    showNotification('Centre d\'aide bientôt disponible', 'info');
  });

  legalBtn.addEventListener('click', () => {
    showNotification('Mentions légales bientôt disponibles', 'info');
  });

  // Déconnexion
  logoutBtn.addEventListener('click', () => {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      // Nettoyer les données utilisateur
      localStorage.removeItem('yobalema_user');
      localStorage.removeItem('yobalema_auth');
      
      if (window.yobalemasState) {
        delete window.yobalemasState.user;
        window.yobalemasState.isAuthenticated = false;
      }

      showNotification('Déconnexion réussie', 'success');
      
      setTimeout(() => {
        window.location.hash = '#/search';
      }, 1000);
    }
  });

  // Animation d'entrée
  const elements = container.querySelectorAll('[class*="neu-"]');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 50);
  });
}