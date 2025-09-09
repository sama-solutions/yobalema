// Sélecteur de thème neumorphique avec support mobile - Version corrigée
import { themeService, themeUtils } from '../services/theme.js';

export function addThemeSelectorToPage(options = {}) {
  const {
    position = 'top-right',
    compact = false
  } = options;
  
  // Vérifier si le sélecteur existe déjà
  const existingSelector = document.getElementById('theme-selector-widget');
  if (existingSelector) {
    existingSelector.remove();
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
  
  // Styles inline pour s'assurer de la visibilité
  const positionStyles = getPositionStyles(position);
  selector.style.cssText = `
    position: fixed;
    z-index: 9999;
    ${positionStyles}
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: ${compact ? '8px' : '16px'};
    min-width: ${compact ? '120px' : '280px'};
    transition: all 0.3s ease;
  `;
  
  if (compact) {
    renderCompactSelector(selector);
  } else {
    renderFullSelector(selector);
  }

  document.body.appendChild(selector);
  
  // Initialiser les événements
  initializeThemeSelector(selector);
  
  // Animation d'entrée
  setTimeout(() => {
    selector.style.transform = 'translateY(0) scale(1)';
    selector.style.opacity = '1';
  }, 100);
  
  return selector;
}

function getPositionStyles(position) {
  switch (position) {
    case 'top-left':
      return 'top: 20px; left: 20px;';
    case 'top-right':
      return 'top: 20px; right: 20px;';
    case 'bottom-left':
      return 'bottom: 20px; left: 20px;';
    case 'bottom-right':
      return 'bottom: 20px; right: 20px;';
    case 'center':
      return 'top: 50%; left: 50%; transform: translate(-50%, -50%);';
    default:
      return 'top: 20px; right: 20px;';
  }
}

function renderCompactSelector(container) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <!-- Bouton de basculement de thème -->
      <button id="theme-toggle" style="
        background: rgba(255, 255, 255, 0.8);
        border: none;
        border-radius: 8px;
        padding: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
      " title="Basculer le thème">
        <svg style="width: 20px; height: 20px; color: #4a5568;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${state.effectiveTheme === 'dark' ? 
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>' :
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>'
          }
        </svg>
      </button>
      
      <!-- Bouton neumorphique -->
      <button id="neumorphic-toggle" style="
        background: rgba(255, 255, 255, 0.8);
        border: none;
        border-radius: 8px;
        padding: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
      " title="Basculer le mode neumorphique">
        <svg style="width: 20px; height: 20px; color: ${state.isNeumorphic ? '#FF7A00' : '#4a5568'};" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${state.isNeumorphic ? 
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>' :
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
          }
        </svg>
      </button>
      
      <!-- Bouton d'expansion -->
      <button id="expand-selector" style="
        background: rgba(255, 255, 255, 0.8);
        border: none;
        border-radius: 8px;
        padding: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
      " title="Ouvrir le sélecteur complet">
        <svg style="width: 20px; height: 20px; color: #4a5568;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
      </button>
      
      <!-- Bouton de fermeture -->
      <button id="close-theme-selector" style="
        background: rgba(255, 255, 255, 0.8);
        border: none;
        border-radius: 8px;
        padding: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
      " title="Fermer">
        <svg style="width: 20px; height: 20px; color: #4a5568;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
  `;
}

function renderFullSelector(container) {
  const state = themeService.getState();
  
  container.innerHTML = `
    <div style="padding: 8px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
        <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #2d3748;">Apparence</h3>
        <button id="close-theme-selector" style="
          background: rgba(255, 255, 255, 0.8);
          border: none;
          border-radius: 6px;
          padding: 4px;
          cursor: pointer;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg style="width: 16px; height: 16px; color: #4a5568;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <!-- Sélection de thème -->
      <div style="margin-bottom: 16px;">
        <label style="display: block; font-size: 14px; font-weight: 500; color: #4a5568; margin-bottom: 8px;">
          Thème
        </label>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
          <button class="theme-option" data-theme="light" style="
            background: rgba(255, 255, 255, 0.8);
            border: ${state.theme === 'light' ? '2px solid #FF7A00' : '1px solid #e2e8f0'};
            border-radius: 8px;
            padding: 12px;
            cursor: pointer;
            text-align: center;
            transition: all 0.2s ease;
          ">
            <div style="width: 24px; height: 24px; background: white; border: 2px solid #e2e8f0; border-radius: 50%; margin: 0 auto 4px;"></div>
            <span style="font-size: 12px; color: #2d3748;">Clair</span>
          </button>
          <button class="theme-option" data-theme="dark" style="
            background: rgba(255, 255, 255, 0.8);
            border: ${state.theme === 'dark' ? '2px solid #FF7A00' : '1px solid #e2e8f0'};
            border-radius: 8px;
            padding: 12px;
            cursor: pointer;
            text-align: center;
            transition: all 0.2s ease;
          ">
            <div style="width: 24px; height: 24px; background: #2d3748; border: 2px solid #4a5568; border-radius: 50%; margin: 0 auto 4px;"></div>
            <span style="font-size: 12px; color: #2d3748;">Sombre</span>
          </button>
          <button class="theme-option" data-theme="auto" style="
            background: rgba(255, 255, 255, 0.8);
            border: ${state.theme === 'auto' ? '2px solid #FF7A00' : '1px solid #e2e8f0'};
            border-radius: 8px;
            padding: 12px;
            cursor: pointer;
            text-align: center;
            transition: all 0.2s ease;
          ">
            <div style="width: 24px; height: 24px; background: linear-gradient(to right, white 50%, #2d3748 50%); border: 2px solid #9ca3af; border-radius: 50%; margin: 0 auto 4px;"></div>
            <span style="font-size: 12px; color: #2d3748;">Auto</span>
          </button>
        </div>
      </div>
      
      <!-- Mode neumorphique -->
      <div style="margin-bottom: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span style="font-size: 14px; font-weight: 500; color: #2d3748;">Mode neumorphique</span>
          <button id="neumorphic-toggle" style="
            position: relative;
            width: 48px;
            height: 24px;
            border-radius: 12px;
            border: none;
            cursor: pointer;
            transition: all 0.2s ease;
            background: ${state.isNeumorphic ? '#FF7A00' : '#e2e8f0'};
          ">
            <div style="
              position: absolute;
              top: 2px;
              left: ${state.isNeumorphic ? '26px' : '2px'};
              width: 20px;
              height: 20px;
              background: white;
              border-radius: 50%;
              transition: all 0.2s ease;
            "></div>
          </button>
        </div>
      </div>
      
      <!-- Aperçu -->
      <div style="margin-bottom: 16px;">
        <label style="display: block; font-size: 14px; font-weight: 500; color: #4a5568; margin-bottom: 8px;">
          Aperçu
        </label>
        <div style="
          background: rgba(255, 255, 255, 0.6);
          border-radius: 12px;
          padding: 12px;
          border: 1px solid #e2e8f0;
        ">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <div style="
              width: 32px;
              height: 32px;
              background: rgba(255, 122, 0, 0.1);
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <svg style="width: 16px; height: 16px; color: #FF7A00;" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"></path>
              </svg>
            </div>
            <span style="font-size: 14px; color: #2d3748;">Exemple de texte</span>
          </div>
          <button style="
            background: rgba(255, 122, 0, 0.1);
            border: 1px solid #FF7A00;
            border-radius: 6px;
            padding: 4px 12px;
            font-size: 12px;
            color: #FF7A00;
            cursor: pointer;
          ">
            Bouton exemple
          </button>
        </div>
      </div>
      
      <!-- Actions -->
      <div style="display: flex; gap: 8px;">
        <button id="reset-theme" style="
          flex: 1;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px;
          font-size: 12px;
          color: #4a5568;
          cursor: pointer;
        ">
          Réinitialiser
        </button>
        <button id="minimize-selector" style="
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px;
          font-size: 12px;
          color: #4a5568;
          cursor: pointer;
        ">
          Réduire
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
      showNotification('Thème basculé', 'success');
    });
    
    // Effet hover
    themeToggle.addEventListener('mouseenter', () => {
      themeToggle.style.background = 'rgba(255, 122, 0, 0.1)';
      themeToggle.style.transform = 'scale(1.05)';
    });
    themeToggle.addEventListener('mouseleave', () => {
      themeToggle.style.background = 'rgba(255, 255, 255, 0.8)';
      themeToggle.style.transform = 'scale(1)';
    });
  }

  // Bouton neumorphique
  const neumorphicToggle = container.querySelector('#neumorphic-toggle');
  if (neumorphicToggle) {
    neumorphicToggle.addEventListener('click', () => {
      themeService.toggleNeumorphic();
      updateThemeSelector(container);
      showNotification('Mode neumorphique basculé', 'success');
    });
    
    // Effet hover
    neumorphicToggle.addEventListener('mouseenter', () => {
      neumorphicToggle.style.transform = 'scale(1.05)';
    });
    neumorphicToggle.addEventListener('mouseleave', () => {
      neumorphicToggle.style.transform = 'scale(1)';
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
        showNotification(`Thème changé: ${theme}`, 'success');
      }
    });
    
    // Effet hover
    option.addEventListener('mouseenter', () => {
      option.style.transform = 'scale(1.02)';
      option.style.background = 'rgba(255, 122, 0, 0.05)';
    });
    option.addEventListener('mouseleave', () => {
      option.style.transform = 'scale(1)';
      option.style.background = 'rgba(255, 255, 255, 0.8)';
    });
  });

  // Bouton de réinitialisation
  const resetButton = container.querySelector('#reset-theme');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      themeService.setTheme('light');
      themeService.setNeumorphic(true);
      updateThemeSelector(container);
      showNotification('Thème réinitialisé', 'success');
    });
  }

  // Bouton d'expansion
  const expandButton = container.querySelector('#expand-selector');
  if (expandButton) {
    expandButton.addEventListener('click', () => {
      container.remove();
      addStandardThemeSelector({ position: 'top-right', compact: false });
    });
  }

  // Bouton de minimisation
  const minimizeButton = container.querySelector('#minimize-selector');
  if (minimizeButton) {
    minimizeButton.addEventListener('click', () => {
      container.remove();
      addStandardThemeSelector({ position: 'top-right', compact: true });
    });
  }

  // Bouton de fermeture
  const closeButton = container.querySelector('#close-theme-selector');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      container.style.transform = 'translateY(-20px) scale(0.95)';
      container.style.opacity = '0';
      setTimeout(() => {
        container.remove();
      }, 300);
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
    option.style.border = isSelected ? '2px solid #FF7A00' : '1px solid #e2e8f0';
  });
  
  // Mettre à jour le toggle neumorphique
  const toggleBtn = container.querySelector('#neumorphic-toggle');
  if (toggleBtn) {
    toggleBtn.style.background = state.isNeumorphic ? '#FF7A00' : '#e2e8f0';
    const toggleIndicator = toggleBtn.querySelector('div');
    if (toggleIndicator) {
      toggleIndicator.style.left = state.isNeumorphic ? '26px' : '2px';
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
  
  // Mettre à jour l'icône neumorphique
  const neumorphicIcon = container.querySelector('#neumorphic-toggle svg');
  if (neumorphicIcon) {
    neumorphicIcon.style.color = state.isNeumorphic ? '#FF7A00' : '#4a5568';
    if (state.isNeumorphic) {
      neumorphicIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>';
    } else {
      neumorphicIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>';
    }
  }
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  const bgColor = {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6'
  }[type] || '#3B82F6';

  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    z-index: 10000;
    background: ${bgColor};
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    font-weight: 500;
    transform: translateX(100%);
    transition: all 0.3s ease;
    max-width: 300px;
  `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}