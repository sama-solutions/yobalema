// Service de gestion des thèmes (neumorphique + mode sombre)
class ThemeService {
  constructor() {
    this.currentTheme = this.getStoredTheme() || 'light';
    this.isNeumorphic = this.getStoredNeumorphic() !== false; // Par défaut activé
    this.callbacks = new Set();
    this.init();
  }

  // Initialiser le service
  init() {
    this.applyTheme();
    this.setupSystemThemeListener();
  }

  // Obtenir le thème stocké
  getStoredTheme() {
    return localStorage.getItem('yobalema_theme');
  }

  // Obtenir l'état neumorphique stocké
  getStoredNeumorphic() {
    const stored = localStorage.getItem('yobalema_neumorphic');
    return stored !== null ? JSON.parse(stored) : true;
  }

  // Détecter le thème système
  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Écouter les changements de thème système
  setupSystemThemeListener() {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (e) => {
      if (this.currentTheme === 'auto') {
        this.applyTheme();
        this.notifyCallbacks();
      }
    });
  }

  // Définir le thème
  setTheme(theme) {
    this.currentTheme = theme;
    localStorage.setItem('yobalema_theme', theme);
    this.applyTheme();
    this.notifyCallbacks();
  }

  // Basculer entre clair et sombre
  toggleTheme() {
    const newTheme = this.getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  // Activer/désactiver le mode neumorphique
  setNeumorphic(enabled) {
    this.isNeumorphic = enabled;
    localStorage.setItem('yobalema_neumorphic', JSON.stringify(enabled));
    this.applyTheme();
    this.notifyCallbacks();
  }

  // Basculer le mode neumorphique
  toggleNeumorphic() {
    this.setNeumorphic(!this.isNeumorphic);
  }

  // Obtenir le thème effectif (résoudre 'auto')
  getEffectiveTheme() {
    if (this.currentTheme === 'auto') {
      return this.getSystemTheme();
    }
    return this.currentTheme;
  }

  // Appliquer le thème au DOM
  applyTheme() {
    const effectiveTheme = this.getEffectiveTheme();
    const root = document.documentElement;

    // Supprimer les anciennes classes
    root.classList.remove('light', 'dark', 'neumorphic', 'flat');

    // Ajouter les nouvelles classes
    root.classList.add(effectiveTheme);
    root.classList.add(this.isNeumorphic ? 'neumorphic' : 'flat');

    // Définir les variables CSS
    this.setCSSVariables(effectiveTheme);

    // Mettre à jour la couleur de la barre d'état
    this.updateStatusBarColor(effectiveTheme);
  }

  // Définir les variables CSS pour les thèmes
  setCSSVariables(theme) {
    const root = document.documentElement;

    if (theme === 'dark') {
      // Thème sombre
      root.style.setProperty('--bg-primary', '#1a1a1a');
      root.style.setProperty('--bg-secondary', '#2d2d2d');
      root.style.setProperty('--bg-tertiary', '#3a3a3a');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#b3b3b3');
      root.style.setProperty('--text-tertiary', '#808080');
      root.style.setProperty('--border-color', '#404040');
      root.style.setProperty('--shadow-color', 'rgba(0, 0, 0, 0.5)');
      root.style.setProperty('--highlight-color', 'rgba(255, 255, 255, 0.1)');
      
      // Neumorphisme sombre
      if (this.isNeumorphic) {
        root.style.setProperty('--neu-shadow-dark', '#0d0d0d');
        root.style.setProperty('--neu-shadow-light', '#404040');
        root.style.setProperty('--neu-inset-dark', 'inset 2px 2px 5px #0d0d0d');
        root.style.setProperty('--neu-inset-light', 'inset -2px -2px 5px #404040');
        root.style.setProperty('--neu-outset', '3px 3px 6px #0d0d0d, -3px -3px 6px #404040');
      }
    } else {
      // Thème clair
      root.style.setProperty('--bg-primary', '#f0f0f3');
      root.style.setProperty('--bg-secondary', '#ffffff');
      root.style.setProperty('--bg-tertiary', '#fafafa');
      root.style.setProperty('--text-primary', '#2d3748');
      root.style.setProperty('--text-secondary', '#4a5568');
      root.style.setProperty('--text-tertiary', '#718096');
      root.style.setProperty('--border-color', '#e2e8f0');
      root.style.setProperty('--shadow-color', 'rgba(0, 0, 0, 0.1)');
      root.style.setProperty('--highlight-color', 'rgba(255, 255, 255, 0.8)');
      
      // Neumorphisme clair
      if (this.isNeumorphic) {
        root.style.setProperty('--neu-shadow-dark', '#d1d9e6');
        root.style.setProperty('--neu-shadow-light', '#ffffff');
        root.style.setProperty('--neu-inset-dark', 'inset 2px 2px 5px #d1d9e6');
        root.style.setProperty('--neu-inset-light', 'inset -2px -2px 5px #ffffff');
        root.style.setProperty('--neu-outset', '3px 3px 6px #d1d9e6, -3px -3px 6px #ffffff');
      }
    }

    // Couleurs de l'application (restent constantes)
    root.style.setProperty('--color-primary', '#FF7A00');
    root.style.setProperty('--color-secondary', '#005B7F');
    root.style.setProperty('--color-success', '#10B981');
    root.style.setProperty('--color-warning', '#F59E0B');
    root.style.setProperty('--color-error', '#EF4444');
    root.style.setProperty('--color-info', '#3B82F6');
  }

  // Mettre à jour la couleur de la barre d'état
  updateStatusBarColor(theme) {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.content = theme === 'dark' ? '#1a1a1a' : '#FF7A00';
    }
  }

  // S'abonner aux changements de thème
  subscribe(callback) {
    this.callbacks.add(callback);
    return () => this.callbacks.delete(callback);
  }

  // Notifier les callbacks
  notifyCallbacks() {
    this.callbacks.forEach(callback => {
      try {
        callback({
          theme: this.currentTheme,
          effectiveTheme: this.getEffectiveTheme(),
          isNeumorphic: this.isNeumorphic
        });
      } catch (error) {
        console.error('Erreur dans callback de thème:', error);
      }
    });
  }

  // Obtenir l'état actuel
  getState() {
    return {
      theme: this.currentTheme,
      effectiveTheme: this.getEffectiveTheme(),
      isNeumorphic: this.isNeumorphic,
      systemTheme: this.getSystemTheme()
    };
  }

  // Générer les classes CSS neumorphiques
  getNeumorphicClasses(variant = 'default') {
    if (!this.isNeumorphic) {
      return this.getFlatClasses(variant);
    }

    const baseClasses = 'transition-all duration-200';
    
    switch (variant) {
      case 'card':
        return `${baseClasses} neu-card`;
      case 'button':
        return `${baseClasses} neu-button hover:neu-button-pressed active:neu-button-pressed`;
      case 'input':
        return `${baseClasses} neu-input focus:neu-input-focused`;
      case 'inset':
        return `${baseClasses} neu-inset`;
      case 'raised':
        return `${baseClasses} neu-raised`;
      default:
        return `${baseClasses} neu-default`;
    }
  }

  // Classes pour le mode plat (fallback)
  getFlatClasses(variant = 'default') {
    const baseClasses = 'transition-all duration-200';
    
    switch (variant) {
      case 'card':
        return `${baseClasses} bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700`;
      case 'button':
        return `${baseClasses} bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg active:shadow-sm`;
      case 'input':
        return `${baseClasses} bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent`;
      case 'inset':
        return `${baseClasses} bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg`;
      case 'raised':
        return `${baseClasses} bg-white dark:bg-gray-800 shadow-lg rounded-xl`;
      default:
        return `${baseClasses} bg-white dark:bg-gray-800`;
    }
  }
}

// Instance singleton
export const themeService = new ThemeService();

// Utilitaires pour les composants
export const themeUtils = {
  // Obtenir les classes pour un élément
  getClasses(variant = 'default') {
    return themeService.getNeumorphicClasses(variant);
  },

  // Vérifier si le mode sombre est actif
  isDark() {
    return themeService.getEffectiveTheme() === 'dark';
  },

  // Vérifier si le mode neumorphique est actif
  isNeumorphic() {
    return themeService.isNeumorphic;
  },

  // Obtenir la couleur de texte appropriée
  getTextColor(level = 'primary') {
    const isDark = this.isDark();
    switch (level) {
      case 'primary':
        return isDark ? 'text-white' : 'text-gray-900';
      case 'secondary':
        return isDark ? 'text-gray-300' : 'text-gray-600';
      case 'tertiary':
        return isDark ? 'text-gray-500' : 'text-gray-400';
      default:
        return isDark ? 'text-white' : 'text-gray-900';
    }
  },

  // Obtenir la couleur de fond appropriée
  getBgColor(level = 'primary') {
    const isDark = this.isDark();
    switch (level) {
      case 'primary':
        return isDark ? 'bg-gray-900' : 'bg-gray-50';
      case 'secondary':
        return isDark ? 'bg-gray-800' : 'bg-white';
      case 'tertiary':
        return isDark ? 'bg-gray-700' : 'bg-gray-100';
      default:
        return isDark ? 'bg-gray-900' : 'bg-gray-50';
    }
  }
};

// Initialisation automatique
if (typeof window !== 'undefined') {
  // Appliquer le thème immédiatement pour éviter le flash
  themeService.applyTheme();
}