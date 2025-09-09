#!/usr/bin/env node

/**
 * Script de correction automatique des problèmes courants de Yobaléma
 * Usage: node fix_common_issues.js [--fix-all] [--check-only]
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class YobalemaFixer {
    constructor() {
        this.issues = [];
        this.fixes = [];
        this.checkOnly = process.argv.includes('--check-only');
        this.fixAll = process.argv.includes('--fix-all');
    }

    log(message, type = 'info') {
        const colors = {
            info: '\x1b[36m',    // Cyan
            success: '\x1b[32m', // Green
            warning: '\x1b[33m', // Yellow
            error: '\x1b[31m',   // Red
            reset: '\x1b[0m'     // Reset
        };
        
        const icon = {
            info: 'ℹ️',
            success: '✅',
            warning: '⚠️',
            error: '❌'
        }[type] || 'ℹ️';
        
        console.log(`${colors[type]}${icon} ${message}${colors.reset}`);
    }

    checkFileExists(filePath) {
        return fs.existsSync(filePath);
    }

    readFile(filePath) {
        try {
            return fs.readFileSync(filePath, 'utf8');
        } catch (error) {
            return null;
        }
    }

    writeFile(filePath, content) {
        if (this.checkOnly) {
            this.log(`[CHECK-ONLY] Écriture simulée: ${filePath}`, 'warning');
            return;
        }
        
        try {
            fs.writeFileSync(filePath, content, 'utf8');
            this.log(`Fichier mis à jour: ${filePath}`, 'success');
        } catch (error) {
            this.log(`Erreur écriture ${filePath}: ${error.message}`, 'error');
        }
    }

    // Vérification 1: Structure des fichiers
    checkFileStructure() {
        this.log('🔍 Vérification de la structure des fichiers...', 'info');
        
        const requiredFiles = [
            'app/index.html',
            'app/src/styles/production.css',
            'app/src/styles/neumorphic.css',
            'app/src/styles/mobile-fixes.css',
            'app/src/services/theme.js',
            'app/src/components/theme-selector.js',
            'app/src/components/mobile-theme-selector.js',
            'app/src/pages/search.js',
            'app/src/pages/search-results.js',
            'app/src/pages/trip-details.js',
            'app/src/pages/auth.js',
            'app/src/pages/profile.js',
            'app/src/pages/messages.js',
            'app/src/pages/tracking.js'
        ];

        const missingFiles = requiredFiles.filter(file => !this.checkFileExists(file));
        
        if (missingFiles.length > 0) {
            this.issues.push({
                type: 'missing_files',
                description: `Fichiers manquants: ${missingFiles.join(', ')}`,
                severity: 'error',
                files: missingFiles
            });
        } else {
            this.log('✅ Tous les fichiers requis sont présents', 'success');
        }
    }

    // Vérification 2: Imports ES6 modules
    checkES6Imports() {
        this.log('🔍 Vérification des imports ES6...', 'info');
        
        const indexContent = this.readFile('app/index.html');
        if (!indexContent) {
            this.issues.push({
                type: 'missing_index',
                description: 'Fichier index.html manquant ou illisible',
                severity: 'error'
            });
            return;
        }

        // Vérifier si Tailwind CDN est encore présent
        if (indexContent.includes('cdn.tailwindcss.com')) {
            this.issues.push({
                type: 'tailwind_cdn',
                description: 'Tailwind CDN encore présent (non recommandé en production)',
                severity: 'warning',
                fix: () => this.fixTailwindCDN()
            });
        }

        // Vérifier les imports de modules
        const importPattern = /import.*from\s+['"]([^'"]+)['"]/g;
        const imports = [...indexContent.matchAll(importPattern)];
        
        if (imports.length === 0) {
            this.issues.push({
                type: 'no_imports',
                description: 'Aucun import ES6 détecté dans index.html',
                severity: 'warning'
            });
        }
    }

    // Vérification 3: Conflits de déclaration
    checkDeclarationConflicts() {
        this.log('🔍 Vérification des conflits de déclaration...', 'info');
        
        const themeSelectorContent = this.readFile('app/src/components/theme-selector.js');
        if (themeSelectorContent) {
            // Vérifier les fonctions dupliquées
            const functionPattern = /export\s+function\s+(\w+)/g;
            const functions = [...themeSelectorContent.matchAll(functionPattern)];
            const functionNames = functions.map(match => match[1]);
            const duplicates = functionNames.filter((name, index) => functionNames.indexOf(name) !== index);
            
            if (duplicates.length > 0) {
                this.issues.push({
                    type: 'duplicate_functions',
                    description: `Fonctions dupliquées: ${duplicates.join(', ')}`,
                    severity: 'error',
                    fix: () => this.fixDuplicateFunctions()
                });
            }
        }
    }

    // Vérification 4: CSS de production
    checkProductionCSS() {
        this.log('🔍 Vérification du CSS de production...', 'info');
        
        const productionCSS = this.readFile('app/src/styles/production.css');
        if (!productionCSS) {
            this.issues.push({
                type: 'missing_production_css',
                description: 'Fichier production.css manquant',
                severity: 'error',
                fix: () => this.createProductionCSS()
            });
            return;
        }

        // Vérifier les variables CSS essentielles
        const requiredVariables = ['--primary', '--secondary', '--bg-primary', '--text-primary'];
        const missingVars = requiredVariables.filter(varName => !productionCSS.includes(varName));
        
        if (missingVars.length > 0) {
            this.issues.push({
                type: 'missing_css_variables',
                description: `Variables CSS manquantes: ${missingVars.join(', ')}`,
                severity: 'warning',
                fix: () => this.fixCSSVariables()
            });
        }
    }

    // Vérification 5: Mobile responsiveness
    checkMobileResponsiveness() {
        this.log('🔍 Vérification du responsive mobile...', 'info');
        
        const mobileCSS = this.readFile('app/src/styles/mobile-fixes.css');
        if (!mobileCSS) {
            this.issues.push({
                type: 'missing_mobile_css',
                description: 'Fichier mobile-fixes.css manquant',
                severity: 'warning',
                fix: () => this.createMobileCSS()
            });
            return;
        }

        // Vérifier les media queries
        if (!mobileCSS.includes('@media (max-width: 640px)')) {
            this.issues.push({
                type: 'missing_mobile_queries',
                description: 'Media queries mobiles manquantes',
                severity: 'warning'
            });
        }
    }

    // Corrections automatiques
    fixTailwindCDN() {
        this.log('🔧 Suppression de Tailwind CDN...', 'info');
        
        const indexPath = 'app/index.html';
        let content = this.readFile(indexPath);
        
        if (content) {
            // Supprimer les lignes Tailwind CDN
            content = content.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/g, '');
            content = content.replace(/tailwind\.config\s*=\s*{[\s\S]*?};/g, '');
            
            // Ajouter le CSS de production s'il n'est pas présent
            if (!content.includes('production.css')) {
                const cssLink = '    <link rel="stylesheet" href="/app/src/styles/production.css" />';
                content = content.replace(
                    /<link rel="stylesheet" href="\/app\/src\/styles\/neumorphic\.css" \/>/,
                    `${cssLink}\n    <link rel="stylesheet" href="/app/src/styles/neumorphic.css" />`
                );
            }
            
            this.writeFile(indexPath, content);
            this.fixes.push('Tailwind CDN supprimé et remplacé par CSS de production');
        }
    }

    fixDuplicateFunctions() {
        this.log('🔧 Correction des fonctions dupliquées...', 'info');
        
        const filePath = 'app/src/components/theme-selector.js';
        let content = this.readFile(filePath);
        
        if (content) {
            // Supprimer les fonctions dupliquées à la fin du fichier
            const lines = content.split('\n');
            const cleanLines = [];
            const seenFunctions = new Set();
            
            for (const line of lines) {
                const functionMatch = line.match(/export\s+function\s+(\w+)/);
                if (functionMatch) {
                    const functionName = functionMatch[1];
                    if (seenFunctions.has(functionName)) {
                        // Ignorer cette fonction dupliquée
                        continue;
                    }
                    seenFunctions.add(functionName);
                }
                cleanLines.push(line);
            }
            
            this.writeFile(filePath, cleanLines.join('\n'));
            this.fixes.push('Fonctions dupliquées supprimées');
        }
    }

    createProductionCSS() {
        this.log('🔧 Création du CSS de production...', 'info');
        
        const productionCSS = `/* CSS de production Yobaléma - Généré automatiquement */

:root {
  --primary: #FF7A00;
  --secondary: #005B7F;
  --bg-primary: #f0f0f3;
  --bg-secondary: #ffffff;
  --text-primary: #2d3748;
  --text-secondary: #4a5568;
}

/* Classes utilitaires de base */
.flex { display: flex; }
.grid { display: grid; }
.hidden { display: none; }
.block { display: block; }

.w-full { width: 100%; }
.h-full { height: 100%; }
.min-h-screen { min-height: 100vh; }

.p-2 { padding: 0.5rem; }
.p-3 { padding: 0.75rem; }
.p-4 { padding: 1rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }

.m-0 { margin: 0; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mt-4 { margin-top: 1rem; }

.text-sm { font-size: 0.875rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.text-3xl { font-size: 1.875rem; }

.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }

.text-center { text-align: center; }
.text-white { color: #ffffff; }
.text-primary { color: var(--primary); }
.text-secondary { color: var(--secondary); }

.bg-primary { background-color: var(--primary); }
.bg-secondary { background-color: var(--secondary); }

.rounded { border-radius: 0.25rem; }
.rounded-lg { border-radius: 0.5rem; }

.space-y-2 > * + * { margin-top: 0.5rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.space-x-2 > * + * { margin-left: 0.5rem; }

.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }

.fixed { position: fixed; }
.relative { position: relative; }
.absolute { position: absolute; }
.sticky { position: sticky; }

.top-0 { top: 0; }
.top-4 { top: 1rem; }
.right-4 { right: 1rem; }
.z-10 { z-index: 10; }
.z-50 { z-index: 50; }

.cursor-pointer { cursor: pointer; }
.transition-all { transition: all 0.15s ease; }

/* Responsive */
@media (min-width: 640px) {
  .sm\\:p-4 { padding: 1rem; }
  .sm\\:text-lg { font-size: 1.125rem; }
}
`;
        
        this.writeFile('app/src/styles/production.css', productionCSS);
        this.fixes.push('CSS de production créé');
    }

    createMobileCSS() {
        this.log('🔧 Création du CSS mobile...', 'info');
        
        const mobileCSS = `/* Corrections mobiles Yobaléma - Généré automatiquement */

@media (max-width: 640px) {
  .neu-header {
    width: 100%;
    max-width: 100vw;
    padding: 0.75rem 1rem;
    box-sizing: border-box;
  }
  
  .neu-input {
    font-size: 16px !important;
    padding: 1rem;
    width: 100%;
    box-sizing: border-box;
  }
  
  .neu-button {
    min-height: 44px;
    padding: 0.875rem 1.5rem;
  }
  
  .neu-card {
    margin: 0.5rem;
    width: calc(100% - 1rem);
    box-sizing: border-box;
  }
}
`;
        
        this.writeFile('app/src/styles/mobile-fixes.css', mobileCSS);
        this.fixes.push('CSS mobile créé');
    }

    // Exécution principale
    async run() {
        this.log('🚀 Démarrage du diagnostic Yobaléma...', 'info');
        
        // Vérifications
        this.checkFileStructure();
        this.checkES6Imports();
        this.checkDeclarationConflicts();
        this.checkProductionCSS();
        this.checkMobileResponsiveness();
        
        // Rapport
        this.log(`\n📊 Résumé du diagnostic:`, 'info');
        this.log(`   - ${this.issues.length} problème(s) détecté(s)`, this.issues.length > 0 ? 'warning' : 'success');
        
        if (this.issues.length === 0) {
            this.log('🎉 Aucun problème détecté ! L\'application est prête.', 'success');
            return;
        }
        
        // Afficher les problèmes
        this.issues.forEach((issue, index) => {
            this.log(`\n${index + 1}. ${issue.description}`, issue.severity);
            if (issue.fix && (this.fixAll || !this.checkOnly)) {
                this.log(`   🔧 Application de la correction...`, 'info');
                issue.fix();
            }
        });
        
        // Résumé des corrections
        if (this.fixes.length > 0) {
            this.log(`\n✅ Corrections appliquées:`, 'success');
            this.fixes.forEach(fix => this.log(`   - ${fix}`, 'success'));
        }
        
        if (this.checkOnly) {
            this.log('\n💡 Utilisez --fix-all pour appliquer les corrections automatiquement', 'info');
        }
    }
}

// Exécution
if (require.main === module) {
    const fixer = new YobalemaFixer();
    fixer.run().catch(error => {
        console.error('❌ Erreur:', error.message);
        process.exit(1);
    });
}

module.exports = YobalemaFixer;