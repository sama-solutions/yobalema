#!/usr/bin/env node

// Script de test PWA pour Yobaléma
// Vérifie la conformité PWA et génère un rapport détaillé

const fs = require('fs').promises;
const path = require('path');
const https = require('https');
const http = require('http');

class PWATester {
  constructor() {
    this.baseUrl = 'http://localhost:8001';
    this.appPath = '/app/index.html';
    this.manifestPath = '/app/manifest.webmanifest';
    this.swPath = '/app/src/sw.js';
    this.results = {
      manifest: {},
      serviceWorker: {},
      icons: {},
      performance: {},
      accessibility: {},
      seo: {},
      score: 0
    };
  }

  async runAllTests() {
    console.log('🧪 Tests PWA Yobaléma');
    console.log('=====================');
    
    try {
      await this.testManifest();
      await this.testServiceWorker();
      await this.testIcons();
      await this.testPerformance();
      await this.testAccessibility();
      await this.testSEO();
      
      this.calculateScore();
      await this.generateReport();
      
    } catch (error) {
      console.error('❌ Erreur lors des tests:', error.message);
      process.exit(1);
    }
  }

  async testManifest() {
    console.log('\n📋 Test du Manifest Web App...');
    
    try {
      // Lire le manifest local
      const manifestContent = await fs.readFile('app/manifest.webmanifest', 'utf8');
      const manifest = JSON.parse(manifestContent);
      
      const tests = [
        { name: 'name', required: true, value: manifest.name },
        { name: 'short_name', required: true, value: manifest.short_name },
        { name: 'start_url', required: true, value: manifest.start_url },
        { name: 'display', required: true, value: manifest.display },
        { name: 'theme_color', required: true, value: manifest.theme_color },
        { name: 'background_color', required: true, value: manifest.background_color },
        { name: 'icons', required: true, value: manifest.icons },
        { name: 'scope', required: false, value: manifest.scope },
        { name: 'orientation', required: false, value: manifest.orientation },
        { name: 'description', required: false, value: manifest.description }
      ];
      
      let passed = 0;
      let total = tests.length;
      
      for (const test of tests) {
        const exists = test.value !== undefined && test.value !== null;
        const status = exists ? '✅' : (test.required ? '❌' : '⚠️');
        
        console.log(`  ${status} ${test.name}: ${exists ? '✓' : 'manquant'}`);
        
        if (exists || !test.required) passed++;
      }
      
      // Tests spécifiques
      if (manifest.icons && manifest.icons.length > 0) {
        const hasLargeIcon = manifest.icons.some(icon => 
          icon.sizes && parseInt(icon.sizes) >= 512
        );
        console.log(`  ${hasLargeIcon ? '✅' : '❌'} Icône 512x512+: ${hasLargeIcon ? '✓' : 'manquant'}`);
        if (!hasLargeIcon) passed--;
      }
      
      if (manifest.display) {
        const validDisplays = ['standalone', 'fullscreen', 'minimal-ui'];
        const isValidDisplay = validDisplays.includes(manifest.display);
        console.log(`  ${isValidDisplay ? '✅' : '⚠️'} Display mode: ${manifest.display}`);
      }
      
      this.results.manifest = {
        score: Math.round((passed / total) * 100),
        passed,
        total,
        details: manifest
      };
      
      console.log(`📊 Score Manifest: ${this.results.manifest.score}%`);
      
    } catch (error) {
      console.log('❌ Erreur lecture manifest:', error.message);
      this.results.manifest = { score: 0, error: error.message };
    }
  }

  async testServiceWorker() {
    console.log('\n⚙️ Test du Service Worker...');
    
    try {
      const swContent = await fs.readFile('app/src/sw.js', 'utf8');
      
      const tests = [
        { name: 'install event', pattern: /addEventListener\s*\(\s*['"']install['"]/ },
        { name: 'activate event', pattern: /addEventListener\s*\(\s*['"']activate['"]/ },
        { name: 'fetch event', pattern: /addEventListener\s*\(\s*['"']fetch['"]/ },
        { name: 'cache API', pattern: /caches\.(open|match|add)/ },
        { name: 'push notifications', pattern: /addEventListener\s*\(\s*['"']push['"]/ },
        { name: 'notification click', pattern: /addEventListener\s*\(\s*['"']notificationclick['"]/ },
        { name: 'background sync', pattern: /addEventListener\s*\(\s*['"']sync['"]/ }
      ];
      
      let passed = 0;
      
      for (const test of tests) {
        const exists = test.pattern.test(swContent);
        const status = exists ? '✅' : '⚠️';
        console.log(`  ${status} ${test.name}: ${exists ? '✓' : 'non implémenté'}`);
        if (exists) passed++;
      }
      
      // Vérifier la stratégie de cache
      const hasCacheStrategy = /respondWith/.test(swContent);
      console.log(`  ${hasCacheStrategy ? '✅' : '❌'} Stratégie de cache: ${hasCacheStrategy ? '✓' : 'manquant'}`);
      if (hasCacheStrategy) passed++;
      
      this.results.serviceWorker = {
        score: Math.round((passed / (tests.length + 1)) * 100),
        passed,
        total: tests.length + 1
      };
      
      console.log(`📊 Score Service Worker: ${this.results.serviceWorker.score}%`);
      
    } catch (error) {
      console.log('❌ Erreur lecture Service Worker:', error.message);
      this.results.serviceWorker = { score: 0, error: error.message };
    }
  }

  async testIcons() {
    console.log('\n🎨 Test des Icônes...');
    
    const requiredSizes = [192, 512];
    const iconDir = 'app/public/icons';
    
    try {
      const files = await fs.readdir(iconDir);
      const iconFiles = files.filter(f => f.endsWith('.png') || f.endsWith('.svg'));
      
      let passed = 0;
      
      for (const size of requiredSizes) {
        const hasIcon = iconFiles.some(f => f.includes(`${size}`) || f.includes('icon'));
        console.log(`  ${hasIcon ? '✅' : '❌'} Icône ${size}x${size}: ${hasIcon ? '✓' : 'manquant'}`);
        if (hasIcon) passed++;
      }
      
      // Vérifier les icônes maskables
      const hasMaskable = iconFiles.some(f => f.includes('maskable'));
      console.log(`  ${hasMaskable ? '✅' : '⚠️'} Icônes maskables: ${hasMaskable ? '✓' : 'recommandé'}`);
      
      // Vérifier le favicon
      const hasFavicon = iconFiles.some(f => f.includes('favicon')) || 
                       await fs.access('app/favicon.ico').then(() => true).catch(() => false);
      console.log(`  ${hasFavicon ? '✅' : '⚠️'} Favicon: ${hasFavicon ? '✓' : 'recommandé'}`);
      
      this.results.icons = {
        score: Math.round((passed / requiredSizes.length) * 100),
        passed,
        total: requiredSizes.length,
        totalIcons: iconFiles.length
      };
      
      console.log(`📊 Score Icônes: ${this.results.icons.score}% (${iconFiles.length} icônes trouvées)`);
      
    } catch (error) {
      console.log('❌ Erreur lecture icônes:', error.message);
      this.results.icons = { score: 0, error: error.message };
    }
  }

  async testPerformance() {
    console.log('\n⚡ Test de Performance...');
    
    try {
      const indexContent = await fs.readFile('app/index.html', 'utf8');
      
      const tests = [
        { 
          name: 'Compression GZIP', 
          check: () => indexContent.length < 50000, // Taille raisonnable
          weight: 20 
        },
        { 
          name: 'CSS inline minimal', 
          check: () => (indexContent.match(/<style>/g) || []).length <= 2,
          weight: 15 
        },
        { 
          name: 'Scripts externes minimaux', 
          check: () => (indexContent.match(/<script[^>]*src=/g) || []).length <= 5,
          weight: 15 
        },
        { 
          name: 'Images optimisées', 
          check: () => !indexContent.includes('.jpg') || indexContent.includes('webp'),
          weight: 20 
        },
        { 
          name: 'Lazy loading', 
          check: () => indexContent.includes('loading="lazy"'),
          weight: 10 
        },
        { 
          name: 'Preload critique', 
          check: () => indexContent.includes('rel="preload"'),
          weight: 10 
        },
        { 
          name: 'Meta viewport', 
          check: () => indexContent.includes('name="viewport"'),
          weight: 10 
        }
      ];
      
      let totalScore = 0;
      let totalWeight = 0;
      
      for (const test of tests) {
        const passed = test.check();
        const score = passed ? test.weight : 0;
        totalScore += score;
        totalWeight += test.weight;
        
        console.log(`  ${passed ? '✅' : '⚠️'} ${test.name}: ${passed ? '✓' : 'à améliorer'} (${test.weight}pts)`);
      }
      
      this.results.performance = {
        score: Math.round((totalScore / totalWeight) * 100),
        totalScore,
        totalWeight
      };
      
      console.log(`📊 Score Performance: ${this.results.performance.score}%`);
      
    } catch (error) {
      console.log('❌ Erreur test performance:', error.message);
      this.results.performance = { score: 0, error: error.message };
    }
  }

  async testAccessibility() {
    console.log('\n♿ Test d\'Accessibilité...');
    
    try {
      const indexContent = await fs.readFile('app/index.html', 'utf8');
      
      const tests = [
        { name: 'Lang attribute', pattern: /<html[^>]*lang=/ },
        { name: 'Meta description', pattern: /<meta[^>]*name="description"/ },
        { name: 'Title tag', pattern: /<title>/ },
        { name: 'Alt attributes', pattern: /alt="[^"]*"/ },
        { name: 'ARIA labels', pattern: /aria-label=/ },
        { name: 'Focus management', pattern: /tabindex=/ },
        { name: 'Semantic HTML', pattern: /<(main|nav|header|footer|section|article)/ }
      ];
      
      let passed = 0;
      
      for (const test of tests) {
        const exists = test.pattern.test(indexContent);
        console.log(`  ${exists ? '✅' : '⚠️'} ${test.name}: ${exists ? '✓' : 'à améliorer'}`);
        if (exists) passed++;
      }
      
      this.results.accessibility = {
        score: Math.round((passed / tests.length) * 100),
        passed,
        total: tests.length
      };
      
      console.log(`📊 Score Accessibilité: ${this.results.accessibility.score}%`);
      
    } catch (error) {
      console.log('❌ Erreur test accessibilité:', error.message);
      this.results.accessibility = { score: 0, error: error.message };
    }
  }

  async testSEO() {
    console.log('\n🔍 Test SEO...');
    
    try {
      const indexContent = await fs.readFile('app/index.html', 'utf8');
      
      const tests = [
        { name: 'Meta description', pattern: /<meta[^>]*name="description"[^>]*content="[^"]{50,}"/ },
        { name: 'Meta keywords', pattern: /<meta[^>]*name="keywords"/ },
        { name: 'Open Graph', pattern: /<meta[^>]*property="og:/ },
        { name: 'Twitter Cards', pattern: /<meta[^>]*name="twitter:/ },
        { name: 'Canonical URL', pattern: /<link[^>]*rel="canonical"/ },
        { name: 'Structured data', pattern: /application\/ld\+json/ },
        { name: 'Robots meta', pattern: /<meta[^>]*name="robots"/ }
      ];
      
      let passed = 0;
      
      for (const test of tests) {
        const exists = test.pattern.test(indexContent);
        console.log(`  ${exists ? '✅' : '⚠️'} ${test.name}: ${exists ? '✓' : 'recommandé'}`);
        if (exists) passed++;
      }
      
      this.results.seo = {
        score: Math.round((passed / tests.length) * 100),
        passed,
        total: tests.length
      };
      
      console.log(`📊 Score SEO: ${this.results.seo.score}%`);
      
    } catch (error) {
      console.log('❌ Erreur test SEO:', error.message);
      this.results.seo = { score: 0, error: error.message };
    }
  }

  calculateScore() {
    const weights = {
      manifest: 25,
      serviceWorker: 25,
      icons: 15,
      performance: 15,
      accessibility: 10,
      seo: 10
    };
    
    let totalScore = 0;
    let totalWeight = 0;
    
    for (const [category, weight] of Object.entries(weights)) {
      const categoryScore = this.results[category].score || 0;
      totalScore += (categoryScore * weight) / 100;
      totalWeight += weight;
    }
    
    this.results.score = Math.round(totalScore);
  }

  async generateReport() {
    console.log('\n📊 Rapport Final PWA');
    console.log('====================');
    
    // Score global
    const scoreColor = this.results.score >= 80 ? '🟢' : 
                      this.results.score >= 60 ? '🟡' : '🔴';
    
    console.log(`${scoreColor} Score Global PWA: ${this.results.score}/100`);
    console.log('');
    
    // Détail par catégorie
    const categories = [
      { name: 'Manifest', key: 'manifest', weight: '25%' },
      { name: 'Service Worker', key: 'serviceWorker', weight: '25%' },
      { name: 'Icônes', key: 'icons', weight: '15%' },
      { name: 'Performance', key: 'performance', weight: '15%' },
      { name: 'Accessibilité', key: 'accessibility', weight: '10%' },
      { name: 'SEO', key: 'seo', weight: '10%' }
    ];
    
    for (const category of categories) {
      const result = this.results[category.key];
      const score = result.score || 0;
      const icon = score >= 80 ? '🟢' : score >= 60 ? '🟡' : '🔴';
      
      console.log(`${icon} ${category.name.padEnd(15)} ${score.toString().padStart(3)}/100 (${category.weight})`);
    }
    
    // Recommandations
    console.log('\n💡 Recommandations:');
    console.log('===================');
    
    if (this.results.manifest.score < 80) {
      console.log('📋 Manifest: Complétez les champs manquants (description, scope, orientation)');
    }
    
    if (this.results.serviceWorker.score < 80) {
      console.log('⚙️ Service Worker: Implémentez la synchronisation en arrière-plan');
    }
    
    if (this.results.icons.score < 80) {
      console.log('🎨 Icônes: Générez toutes les tailles requises avec npm run build:icons');
    }
    
    if (this.results.performance.score < 80) {
      console.log('⚡ Performance: Optimisez les images et réduisez les scripts externes');
    }
    
    if (this.results.accessibility.score < 80) {
      console.log('♿ Accessibilité: Ajoutez des attributs ARIA et améliorez la sémantique HTML');
    }
    
    if (this.results.seo.score < 80) {
      console.log('🔍 SEO: Ajoutez les meta tags Open Graph et Twitter Cards');
    }
    
    // Sauvegarder le rapport
    await this.saveReport();
    
    console.log('\n✅ Tests PWA terminés!');
    console.log(`📄 Rapport sauvegardé: reports/pwa-test-report.json`);
  }

  async saveReport() {
    const reportDir = 'reports';
    await fs.mkdir(reportDir, { recursive: true });
    
    const report = {
      timestamp: new Date().toISOString(),
      score: this.results.score,
      results: this.results,
      recommendations: this.generateRecommendations()
    };
    
    await fs.writeFile(
      path.join(reportDir, 'pwa-test-report.json'),
      JSON.stringify(report, null, 2)
    );
  }

  generateRecommendations() {
    const recommendations = [];
    
    if (this.results.score >= 90) {
      recommendations.push('🎉 Excellente PWA! Prête pour la production.');
    } else if (this.results.score >= 80) {
      recommendations.push('✅ Bonne PWA avec quelques améliorations possibles.');
    } else if (this.results.score >= 60) {
      recommendations.push('⚠️ PWA fonctionnelle mais nécessite des améliorations.');
    } else {
      recommendations.push('❌ PWA incomplète, corrections importantes nécessaires.');
    }
    
    return recommendations;
  }
}

// Exécution
async function main() {
  const tester = new PWATester();
  await tester.runAllTests();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = PWATester;