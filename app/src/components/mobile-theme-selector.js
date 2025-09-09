// Sélecteur de thème optimisé pour mobile
import { enhancedThemeService, enhancedThemeUtils } from '../services/theme-enhanced.js';

export function addMobileThemeSelectorToPage(options = {}) {
  const {
    showColorPicker = true
  } = options;

  // Vérifier si le sélecteur existe déjà
  if (document.getElementById('mobile-theme-selector')) {
    return;
  }

  const selector = document.createElement('div');
  selector.id = 'mobile-theme-selector';
  selector.className = 'fixed inset-0 z-50 flex items-end justify-center bg-black bg-opacity-50 transition-all duration-300';

  const currentState = enhancedThemeService.getState();
  const availableColors = enhancedThemeUtils.getAvailableColors();

  selector.innerHTML = `
    <div class="${enhancedThemeUtils.getClasses('card')} w-full max-w-md mx-4 mb-4 max-h-[80vh] overflow-y-auto rounded-t-2xl">
      <!-- En-tête -->
      <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold neu-text-primary">Personnaliser le thème</h3>
        <button id="mobile-theme-close" class="${enhancedThemeUtils.getClasses('button')} p-2 w-8 h-8">
          <svg class="w-4 h-4 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <div class="p-4 space-y-6">
        <!-- Mode clair/sombre -->
        <div>
          <h4 class="text-sm font-medium neu-text-primary mb-3">Mode d'affichage</h4>
          <div class="grid grid-cols-3 gap-2">
            <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-3 text-center ${currentState.theme === 'light' ? 'ring-2 ring-primary' : ''}" data-theme="light">
              <svg class="w-6 h-6 mx-auto mb-2 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              <div class="text-sm neu-text-primary">Clair</div>
            </button>
            
            <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-3 text-center ${currentState.theme === 'dark' ? 'ring-2 ring-primary' : ''}" data-theme="dark">
              <svg class="w-6 h-6 mx-auto mb-2 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
              <div class="text-sm neu-text-primary">Sombre</div>
            </button>
            
            <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-3 text-center ${currentState.theme === 'auto' ? 'ring-2 ring-primary' : ''}" data-theme="auto">
              <svg class="w-6 h-6 mx-auto mb-2 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <div class="text-sm neu-text-primary">Auto</div>
            </button>
          </div>
        </div>
        
        <!-- Mode neumorphique -->
        <div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-medium neu-text-primary">Design neumorphique</span>
            <button id="mobile-toggle-neumorphic" class="${enhancedThemeUtils.getClasses('button')} relative w-14 h-7 rounded-full transition-colors ${currentState.isNeumorphic ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}">
              <div class="absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${currentState.isNeumorphic ? 'translate-x-7' : 'translate-x-0'}"></div>
            </button>
          </div>
          <p class="text-xs neu-text-tertiary mt-1">Activez pour un design en relief 3D</p>
        </div>
        
        <!-- Palette de couleurs -->
        ${showColorPicker ? `
          <div>
            <h4 class="text-sm font-medium neu-text-primary mb-3">Palette de couleurs</h4>
            <div class="space-y-2">
              ${availableColors.map(scheme => `
                <button 
                  class="color-scheme-option ${enhancedThemeUtils.getClasses('button')} w-full p-3 text-left transition-all duration-200 ${
                    scheme.key === currentState.colorScheme ? 'ring-2 ring-primary' : ''
                  }"
                  data-scheme="${scheme.key}"
                >
                  <div class="flex items-center space-x-3">
                    <div class="flex space-x-1">
                      <div class="w-4 h-4 rounded-full" style="background-color: ${scheme.primary};"></div>
                      <div class="w-4 h-4 rounded-full" style="background-color: ${scheme.secondary};"></div>
                      <div class="w-4 h-4 rounded-full" style="background-color: ${scheme.accent};"></div>
                    </div>
                    <div class="flex-1">
                      <div class="font-medium neu-text-primary">${scheme.name}</div>
                      <div class="text-xs neu-text-tertiary">${scheme.primary}</div>
                    </div>
                    ${scheme.key === currentState.colorScheme ? `
                      <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                      </svg>
                    ` : ''}
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Aperçu -->
        <div>
          <h4 class="text-sm font-medium neu-text-primary mb-3">Aperçu</h4>
          <div class="space-y-3">
            <div class="flex space-x-2">
              <div class="neu-button-primary px-4 py-2 text-sm text-white rounded flex-1 text-center">Primaire</div>
              <div class="neu-button-secondary px-4 py-2 text-sm text-white rounded flex-1 text-center">Secondaire</div>
            </div>
            <div class="${enhancedThemeUtils.getClasses('inset')} p-3 rounded text-sm neu-text-secondary">
              Élément en creux - Design neumorphique
            </div>
            <div class="${enhancedThemeUtils.getClasses('raised')} p-3 rounded text-sm neu-text-primary">
              Élément en relief - Effet 3D
            </div>
          </div>
        </div>
        
        <!-- Actions -->
        <div class="flex space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button id="mobile-reset-theme" class="${enhancedThemeUtils.getClasses('button')} flex-1 py-3 text-sm">
            <span class="neu-text-secondary">Réinitialiser</span>
          </button>
          <button id="mobile-apply-theme" class="neu-button-primary flex-1 py-3 text-sm text-white font-semibold">
            Appliquer
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(selector);

  // Initialiser les fonctionnalités
  initializeMobileThemeSelector(selector);
}

function initializeMobileThemeSelector(container) {
  const closeBtn = container.querySelector('#mobile-theme-close');
  const applyBtn = container.querySelector('#mobile-apply-theme');
  const toggleNeumorphicBtn = container.querySelector('#mobile-toggle-neumorphic');
  const resetBtn = container.querySelector('#mobile-reset-theme');
  const themeModeOptions = container.querySelectorAll('.theme-mode-option');
  const colorSchemeOptions = container.querySelectorAll('.color-scheme-option');

  // Fonction pour afficher les notifications
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className = `${bgColor} text-white px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-full fixed bottom-4 left-4 right-4 z-50 mx-4`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.remove('translate-y-full');
    }, 100);

    setTimeout(() => {
      notification.classList.add('translate-y-full');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  // Fermer le sélecteur
  function closeSelector() {
    container.style.opacity = '0';
    container.style.transform = 'translateY(100%)';
    setTimeout(() => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, 300);
  }

  closeBtn.addEventListener('click', closeSelector);
  applyBtn.addEventListener('click', closeSelector);

  // Fermer en cliquant sur l'arrière-plan
  container.addEventListener('click', (e) => {
    if (e.target === container) {
      closeSelector();
    }
  });

  // Basculer le mode neumorphique
  toggleNeumorphicBtn.addEventListener('click', () => {
    enhancedThemeService.toggleNeumorphic();
    const isNeumorphic = enhancedThemeService.isNeumorphic;
    showNotification(`Mode neumorphique ${isNeumorphic ? 'activé' : 'désactivé'}`, 'info');
    updateMobileThemeSelector(container);
  });

  // Réinitialiser le thème
  resetBtn.addEventListener('click', () => {
    enhancedThemeService.setTheme('light');
    enhancedThemeService.setColorScheme('orange');
    enhancedThemeService.setNeumorphic(true);
    showNotification('Thème réinitialisé', 'success');
    updateMobileThemeSelector(container);
  });

  // Sélection du mode de thème
  themeModeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.dataset.theme;
      enhancedThemeService.setTheme(theme);
      showNotification(`Mode ${theme} activé`, 'success');
      updateMobileThemeSelector(container);
    });
  });

  // Sélection de la palette de couleurs
  colorSchemeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const scheme = option.dataset.scheme;
      const schemeName = enhancedThemeUtils.getAvailableColors().find(c => c.key === scheme)?.name;
      
      enhancedThemeService.setColorScheme(scheme);
      showNotification(`Palette "${schemeName}" appliquée`, 'success');
      updateMobileThemeSelector(container);
    });
  });

  // Animation d'entrée
  setTimeout(() => {
    container.style.opacity = '1';
    container.style.transform = 'translateY(0)';
  }, 100);

  // Écouter les changements de thème
  const unsubscribe = enhancedThemeService.subscribe(() => {
    updateMobileThemeSelector(container);
  });

  // Nettoyer lors de la fermeture
  container.addEventListener('remove', () => {
    unsubscribe();
  });
}

function updateMobileThemeSelector(container) {
  const currentState = enhancedThemeService.getState();
  
  // Mettre à jour les modes de thème
  const themeModeOptions = container.querySelectorAll('.theme-mode-option');
  themeModeOptions.forEach(option => {
    const isSelected = option.dataset.theme === currentState.theme;
    
    if (isSelected) {
      option.classList.add('ring-2', 'ring-primary');
    } else {
      option.classList.remove('ring-2', 'ring-primary');
    }
  });
  
  // Mettre à jour les palettes de couleurs
  const colorSchemeOptions = container.querySelectorAll('.color-scheme-option');
  colorSchemeOptions.forEach(option => {
    const isSelected = option.dataset.scheme === currentState.colorScheme;
    
    if (isSelected) {
      option.classList.add('ring-2', 'ring-primary');
    } else {
      option.classList.remove('ring-2', 'ring-primary');
    }
  });
  
  // Mettre à jour le toggle neumorphique
  const toggleBtn = container.querySelector('#mobile-toggle-neumorphic');
  const toggleIndicator = toggleBtn.querySelector('div');
  
  if (currentState.isNeumorphic) {
    toggleBtn.classList.add('bg-primary');
    toggleBtn.classList.remove('bg-gray-300', 'dark:bg-gray-600');
    toggleIndicator.classList.add('translate-x-7');
    toggleIndicator.classList.remove('translate-x-0');
  } else {
    toggleBtn.classList.remove('bg-primary');
    toggleBtn.classList.add('bg-gray-300', 'dark:bg-gray-600');
    toggleIndicator.classList.remove('translate-x-7');
    toggleIndicator.classList.add('translate-x-0');
  }
}

// Fonction pour détecter si on est sur mobile et utiliser le bon sélecteur
export function addResponsiveThemeSelector(options = {}) {
  const isMobile = window.innerWidth < 640;
  
  if (isMobile) {
    addMobileThemeSelectorToPage(options);
  } else {
    // Importer et utiliser le sélecteur desktop
    import('./enhanced-theme-selector.js').then(module => {
      module.addEnhancedThemeSelectorToPage({ position: 'center', ...options });
    });
  }
}

// Bouton flottant optimisé pour mobile
export function addMobileThemeButton(options = {}) {
  const {
    position = 'bottom-right'
  } = options;

  // Vérifier si le bouton existe déjà
  if (document.getElementById('mobile-theme-fab')) {
    return;
  }

  const fab = document.createElement('button');
  fab.id = 'mobile-theme-fab';
  fab.className = `${enhancedThemeUtils.getClasses('raised')} fixed ${getPositionClasses(position)} w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 group z-40`;
  fab.style.background = 'var(--gradient-primary)';

  fab.innerHTML = `
    <div class="text-white group-hover:scale-110 transition-transform duration-200">
      <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
      </svg>
    </div>
  `;

  document.body.appendChild(fab);

  fab.addEventListener('click', () => {
    // Fermer le sélecteur existant s'il y en a un
    const existingSelector = document.getElementById('mobile-theme-selector');
    if (existingSelector) {
      existingSelector.remove();
    } else {
      addResponsiveThemeSelector();
    }
  });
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
      return 'bottom-4 right-4';
  }
}"