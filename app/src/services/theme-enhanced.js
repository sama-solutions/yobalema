// Service de gestion des thèmes avec palettes de couleurs étendues
class EnhancedThemeService {
  constructor() {
    this.currentTheme = this.getStoredTheme() || 'light';
    this.currentColorScheme = this.getStoredColorScheme() || 'orange'; // Palette par défaut
    this.isNeumorphic = this.getStoredNeumorphic() !== false;
    this.callbacks = new Set();
    this.colorSchemes = this.initColorSchemes();
    this.init();
  }

  // Définir les palettes de couleurs disponibles
  initColorSchemes() {
    return {
      orange: {
        name: 'Orange Classique',
        primary: '#FF7A00',
        secondary: '#005B7F',
        accent: '#FFB366',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
        gradient: 'linear-gradient(135deg, #FF7A00 0%, #FFB366 100%)'
      },
      blue: {
        name: 'Bleu Océan',
        primary: '#0EA5E9',
        secondary: '#1E40AF',
        accent: '#7DD3FC',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#2563EB',
        gradient: 'linear-gradient(135deg, #0EA5E9 0%, #7DD3FC 100%)'
      },
      purple: {
        name: 'Violet Moderne',
        primary: '#8B5CF6',
        secondary: '#5B21B6',
        accent: '#C4B5FD',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#3B82F6',
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #C4B5FD 100%)'
      },
      green: {
        name: 'Vert Nature',
        primary: '#10B981',
        secondary: '#047857',
        accent: '#6EE7B7',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#0891B2',
        gradient: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)'
      },
      red: {
        name: 'Rouge Passion',
        primary: '#EF4444',
        secondary: '#B91C1C',
        accent: '#FCA5A5',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#3B82F6',
        gradient: 'linear-gradient(135deg, #EF4444 0%, #FCA5A5 100%)'
      },
      pink: {
        name: 'Rose Élégant',
        primary: '#EC4899',
        secondary: '#BE185D',
        accent: '#F9A8D4',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#3B82F6',
        gradient: 'linear-gradient(135deg, #EC4899 0%, #F9A8D4 100%)'
      },
      teal: {
        name: 'Turquoise Tropical',
        primary: '#14B8A6',
        secondary: '#0F766E',
        accent: '#5EEAD4',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#0891B2',
        gradient: 'linear-gradient(135deg, #14B8A6 0%, #5EEAD4 100%)'
      },
      indigo: {
        name: 'Indigo Profond',
        primary: '#6366F1',
        secondary: '#4338CA',
        accent: '#A5B4FC',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#3B82F6',
        gradient: 'linear-gradient(135deg, #6366F1 0%, #A5B4FC 100%)'
      },
      amber: {
        name: 'Ambre Doré',
        primary: '#F59E0B',
        secondary: '#D97706',
        accent: '#FCD34D',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#0891B2',
        gradient: 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)'
      },
      slate: {
        name: 'Ardoise Moderne',
        primary: '#64748B',
        secondary: '#334155',
        accent: '#94A3B8',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        info: '#0891B2',
        gradient: 'linear-gradient(135deg, #64748B 0%, #94A3B8 100%)'
      }
    };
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

  // Obtenir la palette de couleurs stockée
  getStoredColorScheme() {
    return localStorage.getItem('yobalema_color_scheme');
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

  // Définir la palette de couleurs
  setColorScheme(scheme) {
    if (this.colorSchemes[scheme]) {
      this.currentColorScheme = scheme;
      localStorage.setItem('yobalema_color_scheme', scheme);
      this.applyTheme();
      this.notifyCallbacks();
    }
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

  // Obtenir la palette de couleurs actuelle
  getCurrentColorScheme() {
    return this.colorSchemes[this.currentColorScheme];
  }

  // Obtenir toutes les palettes disponibles
  getAvailableColorSchemes() {
    return Object.keys(this.colorSchemes).map(key => ({
      key,
      ...this.colorSchemes[key]
    }));
  }

  // Appliquer le thème au DOM
  applyTheme() {
    const effectiveTheme = this.getEffectiveTheme();
    const colorScheme = this.getCurrentColorScheme();
    const root = document.documentElement;

    // Supprimer les anciennes classes
    root.classList.remove('light', 'dark', 'neumorphic', 'flat');

    // Ajouter les nouvelles classes
    root.classList.add(effectiveTheme);
    root.classList.add(this.isNeumorphic ? 'neumorphic' : 'flat');

    // Définir les variables CSS
    this.setCSSVariables(effectiveTheme, colorScheme);

    // Mettre à jour la couleur de la barre d'état
    this.updateStatusBarColor(effectiveTheme, colorScheme);
  }

  // Définir les variables CSS pour les thèmes
  setCSSVariables(theme, colorScheme) {
    const root = document.documentElement;

    // Variables de couleurs de l'application
    root.style.setProperty('--color-primary', colorScheme.primary);
    root.style.setProperty('--color-secondary', colorScheme.secondary);
    root.style.setProperty('--color-accent', colorScheme.accent);
    root.style.setProperty('--color-success', colorScheme.success);
    root.style.setProperty('--color-warning', colorScheme.warning);
    root.style.setProperty('--color-error', colorScheme.error);
    root.style.setProperty('--color-info', colorScheme.info);
    root.style.setProperty('--gradient-primary', colorScheme.gradient);

    if (theme === 'dark') {
      // Thème sombre avec adaptation aux couleurs
      const primaryRgb = this.hexToRgb(colorScheme.primary);
      const secondaryRgb = this.hexToRgb(colorScheme.secondary);
      
      root.style.setProperty('--bg-primary', '#1a1a1a');
      root.style.setProperty('--bg-secondary', '#2d2d2d');
      root.style.setProperty('--bg-tertiary', '#3a3a3a');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#b3b3b3');
      root.style.setProperty('--text-tertiary', '#808080');
      root.style.setProperty('--border-color', '#404040');
      root.style.setProperty('--shadow-color', 'rgba(0, 0, 0, 0.5)');\n      root.style.setProperty('--highlight-color', 'rgba(255, 255, 255, 0.1)');\n      \n      // Couleurs adaptées au thème sombre\n      root.style.setProperty('--primary-dark', `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.8)`);\n      root.style.setProperty('--secondary-dark', `rgba(${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}, 0.8)`);\n      \n      // Neumorphisme sombre\n      if (this.isNeumorphic) {\n        root.style.setProperty('--neu-shadow-dark', '#0d0d0d');\n        root.style.setProperty('--neu-shadow-light', '#404040');\n        root.style.setProperty('--neu-inset-dark', 'inset 2px 2px 5px #0d0d0d');\n        root.style.setProperty('--neu-inset-light', 'inset -2px -2px 5px #404040');\n        root.style.setProperty('--neu-outset', '3px 3px 6px #0d0d0d, -3px -3px 6px #404040');\n      }\n    } else {\n      // Thème clair avec adaptation aux couleurs\n      const primaryRgb = this.hexToRgb(colorScheme.primary);\n      const secondaryRgb = this.hexToRgb(colorScheme.secondary);\n      \n      root.style.setProperty('--bg-primary', '#f0f0f3');\n      root.style.setProperty('--bg-secondary', '#ffffff');\n      root.style.setProperty('--bg-tertiary', '#fafafa');\n      root.style.setProperty('--text-primary', '#2d3748');\n      root.style.setProperty('--text-secondary', '#4a5568');\n      root.style.setProperty('--text-tertiary', '#718096');\n      root.style.setProperty('--border-color', '#e2e8f0');\n      root.style.setProperty('--shadow-color', 'rgba(0, 0, 0, 0.1)');\n      root.style.setProperty('--highlight-color', 'rgba(255, 255, 255, 0.8)');\n      \n      // Couleurs adaptées au thème clair\n      root.style.setProperty('--primary-light', `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.1)`);\n      root.style.setProperty('--secondary-light', `rgba(${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}, 0.1)`);\n      \n      // Neumorphisme clair\n      if (this.isNeumorphic) {\n        root.style.setProperty('--neu-shadow-dark', '#d1d9e6');\n        root.style.setProperty('--neu-shadow-light', '#ffffff');\n        root.style.setProperty('--neu-inset-dark', 'inset 2px 2px 5px #d1d9e6');\n        root.style.setProperty('--neu-inset-light', 'inset -2px -2px 5px #ffffff');\n        root.style.setProperty('--neu-outset', '3px 3px 6px #d1d9e6, -3px -3px 6px #ffffff');\n      }\n    }\n  }\n\n  // Convertir hex en RGB\n  hexToRgb(hex) {\n    const result = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex);\n    return result ? {\n      r: parseInt(result[1], 16),\n      g: parseInt(result[2], 16),\n      b: parseInt(result[3], 16)\n    } : null;\n  }\n\n  // Mettre à jour la couleur de la barre d'état\n  updateStatusBarColor(theme, colorScheme) {\n    const metaThemeColor = document.querySelector('meta[name=\"theme-color\"]');\n    if (metaThemeColor) {\n      metaThemeColor.content = theme === 'dark' ? '#1a1a1a' : colorScheme.primary;\n    }\n  }\n\n  // S'abonner aux changements de thème\n  subscribe(callback) {\n    this.callbacks.add(callback);\n    return () => this.callbacks.delete(callback);\n  }\n\n  // Notifier les callbacks\n  notifyCallbacks() {\n    this.callbacks.forEach(callback => {\n      try {\n        callback({\n          theme: this.currentTheme,\n          effectiveTheme: this.getEffectiveTheme(),\n          colorScheme: this.currentColorScheme,\n          isNeumorphic: this.isNeumorphic\n        });\n      } catch (error) {\n        console.error('Erreur dans callback de thème:', error);\n      }\n    });\n  }\n\n  // Obtenir l'état actuel\n  getState() {\n    return {\n      theme: this.currentTheme,\n      effectiveTheme: this.getEffectiveTheme(),\n      colorScheme: this.currentColorScheme,\n      isNeumorphic: this.isNeumorphic,\n      systemTheme: this.getSystemTheme(),\n      availableColorSchemes: this.getAvailableColorSchemes()\n    };\n  }\n\n  // Générer les classes CSS neumorphiques\n  getNeumorphicClasses(variant = 'default') {\n    if (!this.isNeumorphic) {\n      return this.getFlatClasses(variant);\n    }\n\n    const baseClasses = 'transition-all duration-200';\n    \n    switch (variant) {\n      case 'card':\n        return `${baseClasses} neu-card`;\n      case 'button':\n        return `${baseClasses} neu-button hover:neu-button-pressed active:neu-button-pressed`;\n      case 'input':\n        return `${baseClasses} neu-input focus:neu-input-focused`;\n      case 'inset':\n        return `${baseClasses} neu-inset`;\n      case 'raised':\n        return `${baseClasses} neu-raised`;\n      case 'icon':\n        return `${baseClasses} neu-icon`;\n      default:\n        return `${baseClasses} neu-default`;\n    }\n  }\n\n  // Classes pour le mode plat (fallback)\n  getFlatClasses(variant = 'default') {\n    const baseClasses = 'transition-all duration-200';\n    \n    switch (variant) {\n      case 'card':\n        return `${baseClasses} bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700`;\n      case 'button':\n        return `${baseClasses} bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg active:shadow-sm`;\n      case 'input':\n        return `${baseClasses} bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent`;\n      case 'inset':\n        return `${baseClasses} bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg`;\n      case 'raised':\n        return `${baseClasses} bg-white dark:bg-gray-800 shadow-lg rounded-xl`;\n      case 'icon':\n        return `${baseClasses} bg-white dark:bg-gray-800 shadow-md rounded-lg`;\n      default:\n        return `${baseClasses} bg-white dark:bg-gray-800`;\n    }\n  }\n}\n\n// Instance singleton\nexport const enhancedThemeService = new EnhancedThemeService();\n\n// Utilitaires pour les composants\nexport const enhancedThemeUtils = {\n  // Obtenir les classes pour un élément\n  getClasses(variant = 'default') {\n    return enhancedThemeService.getNeumorphicClasses(variant);\n  },\n\n  // Vérifier si le mode sombre est actif\n  isDark() {\n    return enhancedThemeService.getEffectiveTheme() === 'dark';\n  },\n\n  // Vérifier si le mode neumorphique est actif\n  isNeumorphic() {\n    return enhancedThemeService.isNeumorphic;\n  },\n\n  // Obtenir la couleur de texte appropriée\n  getTextColor(level = 'primary') {\n    const isDark = this.isDark();\n    switch (level) {\n      case 'primary':\n        return isDark ? 'text-white' : 'text-gray-900';\n      case 'secondary':\n        return isDark ? 'text-gray-300' : 'text-gray-600';\n      case 'tertiary':\n        return isDark ? 'text-gray-500' : 'text-gray-400';\n      default:\n        return isDark ? 'text-white' : 'text-gray-900';\n    }\n  },\n\n  // Obtenir la couleur de fond appropriée\n  getBgColor(level = 'primary') {\n    const isDark = this.isDark();\n    switch (level) {\n      case 'primary':\n        return isDark ? 'bg-gray-900' : 'bg-gray-50';\n      case 'secondary':\n        return isDark ? 'bg-gray-800' : 'bg-white';\n      case 'tertiary':\n        return isDark ? 'bg-gray-700' : 'bg-gray-100';\n      default:\n        return isDark ? 'bg-gray-900' : 'bg-gray-50';\n    }\n  },\n\n  // Obtenir la palette de couleurs actuelle\n  getCurrentColors() {\n    return enhancedThemeService.getCurrentColorScheme();\n  },\n\n  // Obtenir toutes les palettes disponibles\n  getAvailableColors() {\n    return enhancedThemeService.getAvailableColorSchemes();\n  }\n};\n\n// Initialisation automatique\nif (typeof window !== 'undefined') {\n  // Appliquer le thème immédiatement pour éviter le flash\n  enhancedThemeService.applyTheme();\n}"