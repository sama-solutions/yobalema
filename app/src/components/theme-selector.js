// Sélecteur de thème neumorphique avec support mobile
import { themeService, themeUtils } from '../services/theme.js';

export function addThemeSelectorToPage(options = {}) {
  const {
    position = 'top-right',
    compact = false
  } = options;
  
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
  selector.className = `theme-selector fixed z-50 ${getPositionClasses(position)}`;
  
  if (compact) {
    renderCompactSelector(selector, showNeumorphicToggle);
  } else {
    renderFullSelector(selector, showNeumorphicToggle);
  }

  container.appendChild(selector);
  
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

function renderCompactSelector(container, showNeumorphicToggle) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div class="${themeUtils.getClasses('card')} p-2">
      <div class="flex items-center space-x-2">
        <!-- Bouton de basculement de thème -->
        <button id="theme-toggle" class="${themeUtils.getClasses('button')} p-2" title="Basculer le thème">
          <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ${state.effectiveTheme === 'dark' ? 
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>' :
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>'
            }
          </svg>
        </button>
        
        ${showNeumorphicToggle ? `
          <!-- Bouton neumorphique -->
          <button id="neumorphic-toggle" class="${themeUtils.getClasses('button')} p-2" title="Basculer le mode neumorphique">
            <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${state.isNeumorphic ? 
                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>' :
                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
              }
            </svg>
          </button>
        ` : ''}
        
        <!-- Bouton de menu -->
        <button id="theme-menu-toggle" class="${themeUtils.getClasses('button')} p-2" title="Options de thème">
          <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
          </svg>
        </button>
      </div>
      
      <!-- Menu déroulant -->
      <div id="theme-menu" class="hidden absolute top-full right-0 mt-2 ${themeUtils.getClasses('card')} min-w-48">
        ${renderThemeMenu(state)}
      </div>
    </div>
  `;
}

function renderFullSelector(container, showNeumorphicToggle) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div class="${themeUtils.getClasses('card')} p-4 min-w-64">
      <h3 class="text-lg font-semibold ${themeUtils.getTextColor()} mb-4">Apparence</h3>
      
      <!-- Sélection de thème -->
      <div class="mb-4">
        <label class="block text-sm font-medium ${themeUtils.getTextColor('secondary')} mb-2">
          Thème
        </label>
        <div class="grid grid-cols-3 gap-2">
          <button class="theme-option ${state.currentTheme === 'light' ? 'active' : ''}" data-theme="light">
            <div class="w-8 h-8 bg-white border-2 border-gray-300 rounded-full mx-auto mb-1"></div>
            <span class="text-xs">Clair</span>
          </button>
          <button class="theme-option ${state.currentTheme === 'dark' ? 'active' : ''}" data-theme="dark">
            <div class="w-8 h-8 bg-gray-800 border-2 border-gray-600 rounded-full mx-auto mb-1"></div>
            <span class="text-xs">Sombre</span>
          </button>
          <button class="theme-option ${state.currentTheme === 'auto' ? 'active' : ''}" data-theme="auto">
            <div class="w-8 h-8 bg-gradient-to-r from-white to-gray-800 border-2 border-gray-400 rounded-full mx-auto mb-1"></div>
            <span class="text-xs">Auto</span>
          </button>
        </div>
      </div>
      
      ${showNeumorphicToggle ? `
        <!-- Mode neumorphique -->
        <div class="mb-4">
          <label class="flex items-center justify-between">
            <span class="text-sm font-medium ${themeUtils.getTextColor('secondary')}">
              Mode neumorphique
            </span>
            <div class="relative">
              <input type="checkbox" id="neumorphic-checkbox" ${state.isNeumorphic ? 'checked' : ''} class="sr-only">
              <div class="neumorphic-switch w-11 h-6 ${themeUtils.getClasses('inset')} rounded-full cursor-pointer">
                <div class="neumorphic-switch-thumb w-4 h-4 ${themeUtils.getClasses('button')} rounded-full transform transition-transform ${state.isNeumorphic ? 'translate-x-5' : 'translate-x-1'} mt-1"></div>
              </div>
            </div>
          </label>
        </div>
      ` : ''}
      
      <!-- Aperçu -->
      <div class="mb-4">
        <label class="block text-sm font-medium ${themeUtils.getTextColor('secondary')} mb-2">
          Aperçu
        </label>
        <div class="${themeUtils.getClasses('card')} p-3">
          <div class="flex items-center space-x-2 mb-2">
            <div class="${themeUtils.getClasses('icon')} w-8 h-8">
              <svg class="w-4 h-4 ${themeUtils.getTextColor()}" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"></path>
              </svg>
            </div>
            <span class="text-sm ${themeUtils.getTextColor()}">Exemple de texte</span>
          </div>
          <button class="${themeUtils.getClasses('button')} text-sm px-3 py-1 ${themeUtils.getTextColor()}">
            Bouton exemple
          </button>
        </div>
      </div>
      
      <!-- Actions -->
      <div class="flex space-x-2">
        <button id="reset-theme" class="${themeUtils.getClasses('button')} flex-1 text-sm py-2 ${themeUtils.getTextColor('secondary')}">
          Réinitialiser
        </button>
        <button id="close-theme-selector" class="${themeUtils.getClasses('button')} flex-1 text-sm py-2 text-white" style="background: var(--color-primary);">
          Fermer
        </button>
      </div>
    </div>
  `;
}

function renderThemeMenu(state) {
  return `
    <div class="p-3">
      <div class="space-y-2">
        <button class="theme-menu-item w-full text-left px-3 py-2 rounded-lg hover:${themeUtils.getBgColor('tertiary')} ${themeUtils.getTextColor()}" data-theme="light">
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-white border border-gray-300 rounded-full"></div>
            <span>Thème clair</span>
            ${state.currentTheme === 'light' ? '<svg class="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>' : ''}
          </div>
        </button>
        
        <button class="theme-menu-item w-full text-left px-3 py-2 rounded-lg hover:${themeUtils.getBgColor('tertiary')} ${themeUtils.getTextColor()}" data-theme="dark">
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-gray-800 border border-gray-600 rounded-full"></div>
            <span>Thème sombre</span>
            ${state.currentTheme === 'dark' ? '<svg class="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>' : ''}
          </div>
        </button>
        
        <button class="theme-menu-item w-full text-left px-3 py-2 rounded-lg hover:${themeUtils.getBgColor('tertiary')} ${themeUtils.getTextColor()}" data-theme="auto">
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-gradient-to-r from-white to-gray-800 border border-gray-400 rounded-full"></div>
            <span>Automatique</span>
            ${state.currentTheme === 'auto' ? '<svg class="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>' : ''}
          </div>
        </button>
        
        <hr class="my-2 border-gray-200 dark:border-gray-700">
        
        <button id="neumorphic-menu-toggle" class="w-full text-left px-3 py-2 rounded-lg hover:${themeUtils.getBgColor('tertiary')} ${themeUtils.getTextColor()}">
          <div class="flex items-center justify-between">
            <span>Mode neumorphique</span>
            <div class="w-8 h-4 ${themeUtils.getClasses('inset')} rounded-full relative">
              <div class="w-3 h-3 ${themeUtils.getClasses('button')} rounded-full absolute top-0.5 transition-transform ${state.isNeumorphic ? 'translate-x-4' : 'translate-x-0.5'}"></div>
            </div>
          </div>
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

  // Bouton neumorphique rapide
  const neumorphicToggle = container.querySelector('#neumorphic-toggle');
  if (neumorphicToggle) {
    neumorphicToggle.addEventListener('click', () => {
      themeService.toggleNeumorphic();
      updateThemeSelector(container);
    });
  }

  // Menu déroulant
  const menuToggle = container.querySelector('#theme-menu-toggle');
  const menu = container.querySelector('#theme-menu');
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    // Fermer le menu en cliquant ailleurs
    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        menu.classList.add('hidden');
      }
    });
  }

  // Options de thème
  const themeOptions = container.querySelectorAll('.theme-option, .theme-menu-item');
  themeOptions.forEach(option => {
    option.addEventListener('click', () => {
      const theme = option.dataset.theme;
      if (theme) {
        themeService.setTheme(theme);
        updateThemeSelector(container);
        if (menu) menu.classList.add('hidden');
      }
    });
  });

  // Checkbox neumorphique
  const neumorphicCheckbox = container.querySelector('#neumorphic-checkbox');
  if (neumorphicCheckbox) {
    neumorphicCheckbox.addEventListener('change', () => {
      themeService.setNeumorphic(neumorphicCheckbox.checked);
      updateThemeSelector(container);
    });
  }

  // Toggle neumorphique dans le menu
  const neumorphicMenuToggle = container.querySelector('#neumorphic-menu-toggle');
  if (neumorphicMenuToggle) {
    neumorphicMenuToggle.addEventListener('click', () => {
      themeService.toggleNeumorphic();
      updateThemeSelector(container);
    });
  }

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
      container.style.display = 'none';
    });
  }

  // S'abonner aux changements de thème
  themeService.subscribe(() => {
    updateThemeSelector(container);
  });
}

function updateThemeSelector(container) {
  // Recharger le contenu du sélecteur
  const themeSelector = container.querySelector('.theme-selector');
  if (!themeSelector) return;
  
  const isCompact = themeSelector.children.length === 1;
  const showNeumorphic = container.querySelector('#neumorphic-toggle') !== null;
  
  // Vider et recréer le contenu
  themeSelector.innerHTML = '';
  
  if (isCompact) {
    renderCompactSelector(themeSelector, showNeumorphic);
  } else {
    renderFullSelector(themeSelector, showNeumorphic);
  }
  
  // Réinitialiser les événements
  initializeThemeSelector(container);
}

// Fonction utilitaire pour ajouter le sélecteur à une page
export function addThemeSelectorToPage(options = {}) {
  const existingSelector = document.querySelector('.theme-selector');
  if (existingSelector) {
    existingSelector.remove();
  }

  return createThemeSelector(document.body, {
    compact: true,
    position: 'top-right',
    ...options
  });
}