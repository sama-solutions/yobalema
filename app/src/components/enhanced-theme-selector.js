// Sélecteur de thème amélioré avec options de couleurs
import { enhancedThemeService, enhancedThemeUtils } from '../services/theme-enhanced.js';

export function addEnhancedThemeSelectorToPage(options = {}) {
  const {
    position = 'top-right',
    compact = false,
    showColorPicker = true
  } = options;

  // Vérifier si le sélecteur existe déjà
  if (document.getElementById('enhanced-theme-selector')) {
    return;
  }

  const selector = document.createElement('div');
  selector.id = 'enhanced-theme-selector';
  selector.className = getPositionClasses(position);

  const currentState = enhancedThemeService.getState();
  const availableColors = enhancedThemeUtils.getAvailableColors();

  selector.innerHTML = `
    <div class="${enhancedThemeUtils.getClasses('card')} p-3 sm:p-4 w-full max-w-xs sm:max-w-sm mx-4 sm:mx-0 max-h-screen overflow-y-auto">
      <div class="flex items-center justify-between mb-3 sm:mb-4">
        <h3 class="text-base sm:text-lg font-semibold neu-text-primary">Thème</h3>
        <button id="theme-selector-close" class="${enhancedThemeUtils.getClasses('button')} p-1 w-7 h-7 sm:w-8 sm:h-8">
          <svg class="w-3 h-3 sm:w-4 sm:h-4 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <!-- Mode clair/sombre -->
      <div class="mb-4 sm:mb-6">
        <h4 class="text-xs sm:text-sm font-medium neu-text-primary mb-2 sm:mb-3">Mode d'affichage</h4>
        <div class="grid grid-cols-3 gap-1 sm:gap-2">
          <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-2 sm:p-3 text-center ${currentState.theme === 'light' ? 'ring-2 ring-primary' : ''}" data-theme="light">
            <svg class="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
            </svg>
            <div class="text-xs neu-text-primary">Clair</div>
          </button>
          
          <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-2 sm:p-3 text-center ${currentState.theme === 'dark' ? 'ring-2 ring-primary' : ''}" data-theme="dark">
            <svg class="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
            </svg>
            <div class="text-xs neu-text-primary">Sombre</div>
          </button>
          
          <button class="theme-mode-option ${enhancedThemeUtils.getClasses('button')} p-2 sm:p-3 text-center ${currentState.theme === 'auto' ? 'ring-2 ring-primary' : ''}" data-theme="auto">
            <svg class="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <div class="text-xs neu-text-primary">Auto</div>
          </button>
        </div>
      </div>
      
      <!-- Palette de couleurs -->
      ${showColorPicker ? `
        <div class="mb-4 sm:mb-6">
          <h4 class="text-xs sm:text-sm font-medium neu-text-primary mb-2 sm:mb-3">Palette de couleurs</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 max-h-32 sm:max-h-48 overflow-y-auto">
            ${availableColors.map(scheme => `
              <button 
                class="color-scheme-option ${enhancedThemeUtils.getClasses('button')} p-2 text-left transition-all duration-200 ${
                  scheme.key === currentState.colorScheme ? 'ring-2 ring-primary' : ''
                }"
                data-scheme="${scheme.key}"
              >
                <div class="flex items-center space-x-2">
                  <div class="flex space-x-1">
                    <div class="w-3 h-3 rounded-full" style="background-color: ${scheme.primary};"></div>
                    <div class="w-3 h-3 rounded-full" style="background-color: ${scheme.secondary};"></div>
                    <div class="w-3 h-3 rounded-full" style="background-color: ${scheme.accent};"></div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="font-medium neu-text-primary text-xs truncate">${scheme.name}</div>
                  </div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
      
      <!-- Mode neumorphique -->
      <div class="mb-3 sm:mb-4">
        <div class="flex items-center justify-between">
          <span class="text-xs sm:text-sm font-medium neu-text-primary">Design neumorphique</span>
          <button id="toggle-neumorphic" class="${enhancedThemeUtils.getClasses('button')} relative w-10 h-5 sm:w-12 sm:h-6 rounded-full transition-colors ${currentState.isNeumorphic ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}">
            <div class="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full transition-transform ${currentState.isNeumorphic ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'}"></div>
          </button>
        </div>
      </div>
      
      <!-- Aperçu -->
      <div class="border-t border-gray-200 dark:border-gray-700 pt-3 sm:pt-4">
        <h4 class="text-xs sm:text-sm font-medium neu-text-primary mb-2 sm:mb-3">Aperçu</h4>
        <div class="space-y-2">
          <div class="flex space-x-1 sm:space-x-2">
            <div class="neu-button-primary px-2 sm:px-3 py-1 text-xs text-white rounded flex-1 text-center">Primaire</div>
            <div class="neu-button-secondary px-2 sm:px-3 py-1 text-xs text-white rounded flex-1 text-center">Secondaire</div>
          </div>
          <div class="${enhancedThemeUtils.getClasses('inset')} p-2 rounded text-xs neu-text-secondary">
            Élément en creux
          </div>
          <div class="${enhancedThemeUtils.getClasses('raised')} p-2 rounded text-xs neu-text-primary">
            Élément en relief
          </div>
        </div>
      </div>
      
      <!-- Actions -->
      <div class="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
        <div class="flex space-x-1 sm:space-x-2">
          <button id="reset-theme" class="${enhancedThemeUtils.getClasses('button')} flex-1 py-2 text-xs">
            <span class="neu-text-secondary">Réinitialiser</span>
          </button>
          <button id="export-theme" class="${enhancedThemeUtils.getClasses('button')} flex-1 py-2 text-xs">
            <span class="neu-text-secondary">Exporter</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(selector);

  // Initialiser les fonctionnalités
  initializeEnhancedThemeSelector(selector);
}

function getPositionClasses(position) {
  const baseClasses = 'fixed z-50 transition-all duration-300';
  
  // Détection mobile
  const isMobile = window.innerWidth < 640;
  
  if (isMobile) {
    // Sur mobile, toujours centrer et prendre toute la largeur disponible
    return `${baseClasses} inset-4 flex items-center justify-center`;
  }
  
  switch (position) {
    case 'top-left':
      return `${baseClasses} top-4 left-4`;
    case 'top-right':
      return `${baseClasses} top-4 right-4`;
    case 'bottom-left':
      return `${baseClasses} bottom-4 left-4`;
    case 'bottom-right':
      return `${baseClasses} bottom-4 right-4`;
    case 'center':
      return `${baseClasses} top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`;
    default:
      return `${baseClasses} top-4 right-4`;
  }
}

function initializeEnhancedThemeSelector(container) {
  const closeBtn = container.querySelector('#theme-selector-close');
  const toggleNeumorphicBtn = container.querySelector('#toggle-neumorphic');
  const resetBtn = container.querySelector('#reset-theme');
  const exportBtn = container.querySelector('#export-theme');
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

    notification.className = `${bgColor} text-white px-4 py-2 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full fixed top-4 right-4 z-50`;
    notification.textContent = message;

    document.body.appendChild(notification);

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

  // Fermer le sélecteur
  closeBtn.addEventListener('click', () => {
    container.style.opacity = '0';
    container.style.transform = 'scale(0.95)';
    setTimeout(() => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, 300);
  });

  // Basculer le mode neumorphique
  toggleNeumorphicBtn.addEventListener('click', () => {
    enhancedThemeService.toggleNeumorphic();
    const isNeumorphic = enhancedThemeService.isNeumorphic;
    showNotification(`Mode neumorphique ${isNeumorphic ? 'activé' : 'désactivé'}`, 'info');
    updateThemeSelector(container);
  });

  // Réinitialiser le thème
  resetBtn.addEventListener('click', () => {
    enhancedThemeService.setTheme('light');
    enhancedThemeService.setColorScheme('orange');
    enhancedThemeService.setNeumorphic(true);
    showNotification('Thème réinitialisé', 'success');
    updateThemeSelector(container);
  });

  // Exporter le thème
  exportBtn.addEventListener('click', () => {
    const state = enhancedThemeService.getState();
    const themeConfig = {
      theme: state.theme,
      colorScheme: state.colorScheme,
      isNeumorphic: state.isNeumorphic,
      timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(themeConfig, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `yobalema-theme-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    showNotification('Configuration exportée', 'success');
  });

  // Sélection du mode de thème
  themeModeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.dataset.theme;
      enhancedThemeService.setTheme(theme);
      showNotification(`Mode ${theme} activé`, 'success');
      updateThemeSelector(container);
    });
  });

  // Sélection de la palette de couleurs
  colorSchemeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const scheme = option.dataset.scheme;
      const schemeName = enhancedThemeUtils.getAvailableColors().find(c => c.key === scheme)?.name;
      
      enhancedThemeService.setColorScheme(scheme);
      showNotification(`Palette "${schemeName}" appliquée`, 'success');
      updateThemeSelector(container);
    });
  });

  // Animation d'entrée
  setTimeout(() => {
    container.style.opacity = '1';
    container.style.transform = 'scale(1)';
  }, 100);

  // Écouter les changements de thème
  const unsubscribe = enhancedThemeService.subscribe(() => {
    updateThemeSelector(container);
  });

  // Nettoyer lors de la fermeture
  container.addEventListener('remove', () => {
    unsubscribe();
  });
}

function updateThemeSelector(container) {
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
  const toggleBtn = container.querySelector('#toggle-neumorphic');
  const toggleIndicator = toggleBtn.querySelector('div');
  
  if (currentState.isNeumorphic) {
    toggleBtn.classList.add('bg-primary');
    toggleBtn.classList.remove('bg-gray-300', 'dark:bg-gray-600');
    toggleIndicator.classList.add('translate-x-6');
    toggleIndicator.classList.remove('translate-x-0');
  } else {
    toggleBtn.classList.remove('bg-primary');
    toggleBtn.classList.add('bg-gray-300', 'dark:bg-gray-600');
    toggleIndicator.classList.remove('translate-x-6');
    toggleIndicator.classList.add('translate-x-0');
  }
}

// Bouton flottant pour ouvrir le sélecteur de thème amélioré
export function addEnhancedThemeButton(options = {}) {
  const {
    position = 'top-right',
    icon = 'theme'
  } = options;

  // Vérifier si le bouton existe déjà
  if (document.getElementById('enhanced-theme-fab')) {
    return;
  }

  const fab = document.createElement('button');
  fab.id = 'enhanced-theme-fab';
  fab.className = `${enhancedThemeUtils.getClasses('raised')} ${getPositionClasses(position)} w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 group`;
  fab.style.background = 'var(--gradient-primary)';

  const iconSvg = getIconSvg(icon);
  fab.innerHTML = `
    <div class="text-white group-hover:scale-110 transition-transform duration-200">
      ${iconSvg}
    </div>
  `;

  document.body.appendChild(fab);

  fab.addEventListener('click', () => {
    // Fermer le sélecteur existant s'il y en a un
    const existingSelector = document.getElementById('enhanced-theme-selector');
    if (existingSelector) {
      existingSelector.remove();
    } else {
      addEnhancedThemeSelectorToPage({ position: 'center', compact: false });
    }
  });
}

function getIconSvg(icon) {
  const icons = {
    theme: `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
      </svg>
    `,
    palette: `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
      </svg>
    `,
    settings: `
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      </svg>
    `
  };
  
  return icons[icon] || icons.theme;
}"