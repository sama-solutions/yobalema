// Script de diagnostic pour le thème neumorphique
console.log('🔍 Diagnostic du thème neumorphique');

// Vérifier si les services sont chargés
setTimeout(() => {
  console.log('📊 État des services:');
  
  // Vérifier le service de thème
  if (window.themeService) {
    console.log('✅ ThemeService chargé');
    console.log('📋 État actuel:', window.themeService.getState());
  } else {
    console.log('❌ ThemeService non chargé');
  }
  
  // Vérifier les utilitaires
  if (window.themeUtils) {
    console.log('✅ ThemeUtils chargé');
  } else {
    console.log('❌ ThemeUtils non chargé');
  }
  
  // Vérifier les classes CSS
  const root = document.documentElement;
  const body = document.body;
  
  console.log('🎨 Classes appliquées:');
  console.log('Root classes:', root.className);
  console.log('Body classes:', body.className);
  
  // Vérifier les variables CSS
  const computedStyle = getComputedStyle(root);
  console.log('🎯 Variables CSS:');
  console.log('--bg-primary:', computedStyle.getPropertyValue('--bg-primary'));
  console.log('--bg-secondary:', computedStyle.getPropertyValue('--bg-secondary'));
  console.log('--text-primary:', computedStyle.getPropertyValue('--text-primary'));
  console.log('--neu-outset:', computedStyle.getPropertyValue('--neu-outset'));
  
  // Tester les fonctions
  if (window.themeService) {
    console.log('🧪 Test des fonctions:');
    
    // Test basculement thème
    const originalTheme = window.themeService.currentTheme;
    console.log('Thème original:', originalTheme);
    
    window.themeService.toggleTheme();
    console.log('Après basculement:', window.themeService.currentTheme);
    
    // Remettre le thème original
    window.themeService.setTheme(originalTheme);
    console.log('Thème restauré:', window.themeService.currentTheme);
    
    // Test neumorphique
    const originalNeumorphic = window.themeService.isNeumorphic;
    console.log('Neumorphique original:', originalNeumorphic);
    
    window.themeService.toggleNeumorphic();
    console.log('Après basculement neumorphique:', window.themeService.isNeumorphic);
    
    // Remettre l'état original
    window.themeService.setNeumorphic(originalNeumorphic);
    console.log('Neumorphique restauré:', window.themeService.isNeumorphic);
  }
  
  // Vérifier les éléments neumorphiques
  console.log('🔍 Éléments neumorphiques trouvés:');
  const neuElements = document.querySelectorAll('[class*="neu-"]');
  console.log('Nombre d\'éléments neu-*:', neuElements.length);
  
  neuElements.forEach((el, index) => {
    if (index < 5) { // Afficher seulement les 5 premiers
      console.log(`Element ${index + 1}:`, el.className);
    }
  });
  
  // Vérifier le sélecteur de thème
  const themeSelector = document.querySelector('.theme-selector');
  if (themeSelector) {
    console.log('✅ Sélecteur de thème trouvé');
  } else {
    console.log('❌ Sélecteur de thème non trouvé');
  }
  
  console.log('🎉 Diagnostic terminé');
  
}, 2000);

// Fonction pour forcer l'application du thème
window.forceApplyTheme = function() {
  console.log('🔧 Application forcée du thème...');
  
  if (window.themeService) {
    window.themeService.applyTheme();
    console.log('✅ Thème appliqué');
  } else {
    console.log('❌ Service de thème non disponible');
  }
};

// Fonction pour tester le mode sombre
window.testDarkMode = function() {
  console.log('🌙 Test du mode sombre...');
  
  if (window.themeService) {
    window.themeService.setTheme('dark');
    console.log('✅ Mode sombre activé');
  } else {
    console.log('❌ Service de thème non disponible');
  }
};

// Fonction pour tester le mode clair
window.testLightMode = function() {
  console.log('☀️ Test du mode clair...');
  
  if (window.themeService) {
    window.themeService.setTheme('light');
    console.log('✅ Mode clair activé');
  } else {
    console.log('❌ Service de thème non disponible');
  }
};

// Fonction pour tester le neumorphique
window.testNeumorphic = function() {
  console.log('🎨 Test du mode neumorphique...');
  
  if (window.themeService) {
    window.themeService.toggleNeumorphic();
    console.log('✅ Mode neumorphique basculé:', window.themeService.isNeumorphic);
  } else {
    console.log('❌ Service de thème non disponible');
  }
};

console.log('🛠️ Fonctions de debug disponibles:');
console.log('- forceApplyTheme()');
console.log('- testDarkMode()');
console.log('- testLightMode()');
console.log('- testNeumorphic()');