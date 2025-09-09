// Sélecteur de thème neumorphique avec support mobile
import { themeService, themeUtils } from '../services/theme.js';

export function addThemeSelectorToPage(options = {}) {
  const {
    position = 'top-right',
    compact = false
  } = options;
  
  // Vérifier si le sélecteur existe déjà
  if (document.getElementById('theme-selector-widget')) {
    return;
  }
  
  // Détecter si on est sur mobile et utiliser le sélecteur approprié
  const isMobile = window.innerWidth < 640;
  
  if (isMobile) {
    // Charger et utiliser le sélecteur mobile
    import('./mobile-theme-selector.js').then(module => {
      module.addMobileThemeSelectorToPage(options);
    }).catch(() => {
      // Fallback vers le sélecteur standard si le mobile n'est pas disponible
      addStandardThemeSelector(options);
    });
    return;
  }
  
  // Utiliser le sélecteur standard pour desktop
  addStandardThemeSelector(options);
}

function addStandardThemeSelector(options = {}) {
  const {
    position = 'top-right',
    compact = false
  } = options;

  const selector = document.createElement('div');
  selector.id = 'theme-selector-widget';
  selector.className = `fixed z-50 ${getPositionClasses(position)}`;
  
  if (compact) {
    renderCompactSelector(selector);
  } else {
    renderFullSelector(selector);
  }

  document.body.appendChild(selector);
  
  // Initialiser les événements
  initializeThemeSelector(selector);
  
  return selector;
}

function getPositionClasses(position) {
  switch (position) {
    case 'top-left':
      return 'top-4 left-4';
    case 'top-right':
      return 'top-4 right-4';
    case 'bottom-left':
      return 'bottom-4 left-4';
    case 'bottom-right':
      return 'bottom-4 right-4';
    default:
      return 'top-4 right-4';
  }
}

function renderCompactSelector(container) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div class="${themeUtils.getClasses('card')} p-2">
      <div class="flex items-center space-x-2">
        <!-- Bouton de basculement de thème -->
        <button id="theme-toggle" class="${themeUtils.getClasses('button')} p-2" title="Basculer le thème">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ${state.effectiveTheme === 'dark' ? 
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>' :
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>'
            }
          </svg>
        </button>
        
        <!-- Bouton neumorphique -->
        <button id="neumorphic-toggle" class="${themeUtils.getClasses('button')} p-2" title="Basculer le mode neumorphique">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ${state.isNeumorphic ? 
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>' :
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
            }
          </svg>
        </button>
        
        <!-- Bouton de fermeture -->
        <button id="close-theme-selector" class="${themeUtils.getClasses('button')} p-2" title="Fermer">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    </div>
  `;
}

function renderFullSelector(container) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div class="${themeUtils.getClasses('card')} p-4 min-w-64">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold neu-text-primary">Apparence</h3>
        <button id="close-theme-selector" class="${themeUtils.getClasses('button')} p-1 w-8 h-8">
          <svg class="w-4 h-4 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <!-- Sélection de thème -->
      <div class="mb-4">
        <label class="block text-sm font-medium neu-text-secondary mb-2">
          Thème
        </label>
        <div class="grid grid-cols-3 gap-2">
          <button class="theme-option ${themeUtils.getClasses('button')} p-3 text-center ${state.theme === 'light' ? 'ring-2 ring-primary' : ''}" data-theme="light">
            <div class="w-6 h-6 bg-white border-2 border-gray-300 rounded-full mx-auto mb-1"></div>
            <span class="text-xs neu-text-primary">Clair</span>
          </button>
          <button class="theme-option ${themeUtils.getClasses('button')} p-3 text-center ${state.theme === 'dark' ? 'ring-2 ring-primary' : ''}" data-theme="dark">
            <div class="w-6 h-6 bg-gray-800 border-2 border-gray-600 rounded-full mx-auto mb-1"></div>
            <span class="text-xs neu-text-primary">Sombre</span>
          </button>
          <button class="theme-option ${themeUtils.getClasses('button')} p-3 text-center ${state.theme === 'auto' ? 'ring-2 ring-primary' : ''}" data-theme="auto">
            <div class="w-6 h-6 bg-gradient-to-r from-white to-gray-800 border-2 border-gray-400 rounded-full mx-auto mb-1"></div>
            <span class="text-xs neu-text-primary">Auto</span>
          </button>
        </div>
      </div>
      
      <!-- Mode neumorphique -->
      <div class="mb-4">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium neu-text-primary">Mode neumorphique</span>
          <button id="neumorphic-toggle" class="${themeUtils.getClasses('button')} relative w-12 h-6 rounded-full transition-colors ${state.isNeumorphic ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}">
            <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${state.isNeumorphic ? 'translate-x-6' : 'translate-x-0'}"></div>
          </button>
        </div>
      </div>
      
      <!-- Aperçu -->
      <div class="mb-4">
        <label class="block text-sm font-medium neu-text-secondary mb-2">
          Aperçu
        </label>
        <div class="${themeUtils.getClasses('card')} p-3">
          <div class="flex items-center space-x-2 mb-2">
            <div class="${themeUtils.getClasses('icon')} w-8 h-8">
              <svg class="w-4 h-4 neu-text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"></path>
              </svg>
            </div>
            <span class="text-sm neu-text-primary">Exemple de texte</span>
          </div>
          <button class="${themeUtils.getClasses('button')} text-sm px-3 py-1 neu-text-primary">
            Bouton exemple
          </button>
        </div>
      </div>
      
      <!-- Actions -->
      <div class="flex space-x-2">
        <button id="reset-theme" class="${themeUtils.getClasses('button')} flex-1 text-sm py-2 neu-text-secondary">
          Réinitialiser
        </button>
      </div>
    </div>
  `;
}

function initializeThemeSelector(container) {
  // Bouton de basculement rapide
  const themeToggle = container.querySelector('#theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      themeService.toggleTheme();
      updateThemeSelector(container);
    });
  }

  // Bouton neumorphique
  const neumorphicToggle = container.querySelector('#neumorphic-toggle');
  if (neumorphicToggle) {
    neumorphicToggle.addEventListener('click', () => {
      themeService.toggleNeumorphic();
      updateThemeSelector(container);
    });
  }

  // Options de thème
  const themeOptions = container.querySelectorAll('.theme-option');
  themeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.dataset.theme;
      if (theme) {
        themeService.setTheme(theme);
        updateThemeSelector(container);
      }
    });
  });

  // Bouton de réinitialisation
  const resetButton = container.querySelector('#reset-theme');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      themeService.setTheme('light');
      themeService.setNeumorphic(true);
      updateThemeSelector(container);
    });
  }

  // Bouton de fermeture
  const closeButton = container.querySelector('#close-theme-selector');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      container.remove();
    });
  }

  // S'abonner aux changements de thème
  themeService.subscribe(() => {
    updateThemeSelector(container);
  });
}

function updateThemeSelector(container) {
  const state = themeService.getState();
  
  // Mettre à jour les boutons de thème
  const themeOptions = container.querySelectorAll('.theme-option');
  themeOptions.forEach(option => {
    const isSelected = option.dataset.theme === state.theme;
    
    if (isSelected) {
      option.classList.add('ring-2', 'ring-primary');
    } else {
      option.classList.remove('ring-2', 'ring-primary');
    }
  });
  
  // Mettre à jour le toggle neumorphique
  const toggleBtn = container.querySelector('#neumorphic-toggle');
  if (toggleBtn) {
    const toggleIndicator = toggleBtn.querySelector('div');
    
    if (state.isNeumorphic) {
      toggleBtn.classList.add('bg-primary');
      toggleBtn.classList.remove('bg-gray-300', 'dark:bg-gray-600');
      if (toggleIndicator) {
        toggleIndicator.classList.add('translate-x-6');
        toggleIndicator.classList.remove('translate-x-0');
      }
    } else {
      toggleBtn.classList.remove('bg-primary');
      toggleBtn.classList.add('bg-gray-300', 'dark:bg-gray-600');
      if (toggleIndicator) {
        toggleIndicator.classList.remove('translate-x-6');
        toggleIndicator.classList.add('translate-x-0');
      }
    }
  }
  
  // Mettre à jour l'icône du toggle de thème
  const themeToggle = container.querySelector('#theme-toggle svg');
  if (themeToggle) {
    if (state.effectiveTheme === 'dark') {
      themeToggle.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
    } else {
      themeToggle.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    }
  }
}"