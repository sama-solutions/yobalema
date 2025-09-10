#!/usr/bin/env node

// Script de génération automatique d'icônes pour Yobaléma PWA
// Génère toutes les tailles d'icônes nécessaires pour PWA, Android et iOS

const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

// Configuration des icônes
const ICON_SIZES = {
  // PWA Standard
  pwa: [
    { size: 72, name: 'icon-72.png' },
    { size: 96, name: 'icon-96.png' },
    { size: 128, name: 'icon-128.png' },
    { size: 144, name: 'icon-144.png' },
    { size: 152, name: 'icon-152.png' },
    { size: 192, name: 'icon-192.png' },
    { size: 384, name: 'icon-384.png' },
    { size: 512, name: 'icon-512.png' }
  ],
  
  // Icônes maskables (Android)
  maskable: [
    { size: 192, name: 'icon-192-maskable.png' },
    { size: 512, name: 'icon-512-maskable.png' }
  ],
  
  // Icônes monochromes
  monochrome: [
    { size: 512, name: 'icon-512-mono.png' }
  ],
  
  // Raccourcis
  shortcuts: [
    { size: 192, name: 'shortcut-search.png' },
    { size: 192, name: 'shortcut-profile.png' },
    { size: 192, name: 'shortcut-messages.png' }
  ],
  
  // Favicon
  favicon: [
    { size: 16, name: 'favicon-16x16.png' },
    { size: 32, name: 'favicon-32x32.png' },
    { size: 48, name: 'favicon-48x48.png' }
  ]
};

// Couleurs du thème Yobaléma
const COLORS = {
  primary: '#FF7A00',
  secondary: '#005B7F',
  background: '#F8F9FA',
  white: '#FFFFFF'
};

class IconGenerator {
  constructor() {
    this.sourceIcon = 'app/public/icons/icon-source.png'; // Icône source 1024x1024
    this.outputDir = 'app/public/icons';
  }

  async init() {
    console.log('🎨 Générateur d\'icônes Yobaléma PWA');
    console.log('=====================================');
    
    // Vérifier si l'icône source existe
    try {
      await fs.access(this.sourceIcon);
      console.log('✅ Icône source trouvée:', this.sourceIcon);
    } catch (error) {
      console.log('⚠️  Icône source non trouvée, création d\'une icône par défaut...');
      await this.createDefaultIcon();
    }
    
    // Créer le dossier de sortie
    await fs.mkdir(this.outputDir, { recursive: true });
    
    // Générer toutes les icônes
    await this.generateAllIcons();
    
    console.log('🎉 Génération d\'icônes terminée!');
  }

  async createDefaultIcon() {
    console.log('🎨 Création de l\'icône par défaut...');
    
    // Créer une icône SVG simple
    const svg = `
      <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${COLORS.primary};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${COLORS.secondary};stop-opacity:1" />
          </linearGradient>
        </defs>
        
        <!-- Fond -->
        <rect width="1024" height="1024" fill="url(#grad)" rx="180"/>
        
        <!-- Icône voiture stylisée -->
        <g transform="translate(512,512)">
          <!-- Corps de la voiture -->
          <rect x="-200" y="-80" width="400" height="120" fill="${COLORS.white}" rx="20"/>
          <rect x="-180" y="-120" width="360" height="80" fill="${COLORS.white}" rx="15"/>
          
          <!-- Roues -->
          <circle cx="-120" cy="60" r="40" fill="${COLORS.secondary}"/>
          <circle cx="120" cy="60" r="40" fill="${COLORS.secondary}"/>
          <circle cx="-120" cy="60" r="25" fill="${COLORS.white}"/>
          <circle cx="120" cy="60" r="25" fill="${COLORS.white}"/>
          
          <!-- Fenêtres -->
          <rect x="-160" y="-100" width="100" height="60" fill="${COLORS.secondary}" rx="8"/>
          <rect x="-40" y="-100" width="100" height="60" fill="${COLORS.secondary}" rx="8"/>
          <rect x="60" y="-100" width="100" height="60" fill="${COLORS.secondary}" rx="8"/>
          
          <!-- Logo Y -->
          <text x="0" y="20" font-family="Arial, sans-serif" font-size="120" font-weight="bold" 
                text-anchor="middle" fill="${COLORS.primary}">Y</text>
        </g>
        
        <!-- Texte Yobaléma -->
        <text x="512" y="900" font-family="Arial, sans-serif" font-size="80" font-weight="bold" 
              text-anchor="middle" fill="${COLORS.white}">Yobaléma</text>
      </svg>
    `;
    
    // Créer le dossier source
    await fs.mkdir(path.dirname(this.sourceIcon), { recursive: true });
    
    // Convertir SVG en PNG
    await sharp(Buffer.from(svg))
      .png()
      .toFile(this.sourceIcon);
    
    console.log('✅ Icône par défaut créée');
  }

  async generateAllIcons() {
    console.log('🔄 Génération des icônes...');
    
    const sourceBuffer = await fs.readFile(this.sourceIcon);
    
    // Générer les icônes PWA standard
    for (const icon of ICON_SIZES.pwa) {
      await this.generateIcon(sourceBuffer, icon.size, icon.name);
    }
    
    // Générer les icônes maskables (avec padding)
    for (const icon of ICON_SIZES.maskable) {
      await this.generateMaskableIcon(sourceBuffer, icon.size, icon.name);
    }
    
    // Générer l'icône monochrome
    for (const icon of ICON_SIZES.monochrome) {
      await this.generateMonochromeIcon(sourceBuffer, icon.size, icon.name);
    }
    
    // Générer les icônes de raccourcis
    await this.generateShortcutIcons();
    
    // Générer les favicons
    for (const icon of ICON_SIZES.favicon) {
      await this.generateIcon(sourceBuffer, icon.size, icon.name);
    }
    
    // Générer le favicon.ico
    await this.generateFavicon(sourceBuffer);
    
    console.log('✅ Toutes les icônes générées');
  }

  async generateIcon(sourceBuffer, size, filename) {
    const outputPath = path.join(this.outputDir, filename);
    
    await sharp(sourceBuffer)
      .resize(size, size, {
        kernel: sharp.kernel.lanczos3,
        fit: 'cover',
        position: 'center'
      })
      .png({ quality: 90 })
      .toFile(outputPath);
    
    console.log(`  ✓ ${filename} (${size}x${size})`);
  }

  async generateMaskableIcon(sourceBuffer, size, filename) {
    const outputPath = path.join(this.outputDir, filename);
    
    // Ajouter un padding de 20% pour les icônes maskables
    const paddedSize = Math.round(size * 0.8);
    const padding = Math.round((size - paddedSize) / 2);
    
    await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 248, g: 249, b: 250, alpha: 1 } // Background color
      }
    })
    .composite([{
      input: await sharp(sourceBuffer)
        .resize(paddedSize, paddedSize)
        .png()
        .toBuffer(),
      top: padding,
      left: padding
    }])
    .png({ quality: 90 })
    .toFile(outputPath);
    
    console.log(`  ✓ ${filename} (${size}x${size}, maskable)`);
  }

  async generateMonochromeIcon(sourceBuffer, size, filename) {
    const outputPath = path.join(this.outputDir, filename);
    
    await sharp(sourceBuffer)
      .resize(size, size)
      .greyscale()
      .threshold(128) // Convertir en noir et blanc
      .png({ quality: 90 })
      .toFile(outputPath);
    
    console.log(`  ✓ ${filename} (${size}x${size}, monochrome)`);
  }

  async generateShortcutIcons() {
    const shortcuts = [
      { name: 'shortcut-search.png', icon: '🔍', color: COLORS.primary },
      { name: 'shortcut-profile.png', icon: '👤', color: COLORS.secondary },
      { name: 'shortcut-messages.png', icon: '💬', color: COLORS.primary }
    ];
    
    for (const shortcut of shortcuts) {
      const svg = `
        <svg width="192" height="192" xmlns="http://www.w3.org/2000/svg">
          <rect width="192" height="192" fill="${shortcut.color}" rx="32"/>
          <text x="96" y="120" font-size="80" text-anchor="middle" fill="white">${shortcut.icon}</text>
        </svg>
      `;
      
      const outputPath = path.join(this.outputDir, shortcut.name);
      
      await sharp(Buffer.from(svg))
        .png({ quality: 90 })
        .toFile(outputPath);
      
      console.log(`  ✓ ${shortcut.name} (192x192, shortcut)`);
    }
  }

  async generateFavicon(sourceBuffer) {
    // Générer favicon.ico avec plusieurs tailles
    const sizes = [16, 32, 48];
    const buffers = [];
    
    for (const size of sizes) {
      const buffer = await sharp(sourceBuffer)
        .resize(size, size)
        .png()
        .toBuffer();
      buffers.push(buffer);
    }
    
    // Note: Pour un vrai favicon.ico, utilisez une bibliothèque comme 'to-ico'
    // Ici on génère juste un PNG 32x32 comme fallback
    await sharp(sourceBuffer)
      .resize(32, 32)
      .png()
      .toFile(path.join(this.outputDir, '../favicon.png'));
    
    console.log('  ✓ favicon.png (32x32)');
  }

  async generateReport() {
    console.log('\n📊 Rapport de génération:');
    console.log('========================');
    
    const files = await fs.readdir(this.outputDir);
    const iconFiles = files.filter(f => f.endsWith('.png'));
    
    let totalSize = 0;
    
    for (const file of iconFiles) {
      const filePath = path.join(this.outputDir, file);
      const stats = await fs.stat(filePath);
      totalSize += stats.size;
      
      console.log(`📱 ${file.padEnd(25)} ${(stats.size / 1024).toFixed(1)} KB`);
    }
    
    console.log('------------------------');
    console.log(`📦 Total: ${iconFiles.length} icônes, ${(totalSize / 1024).toFixed(1)} KB`);
    
    // Vérifier les icônes manquantes
    const requiredIcons = [
      ...ICON_SIZES.pwa.map(i => i.name),
      ...ICON_SIZES.maskable.map(i => i.name),
      ...ICON_SIZES.monochrome.map(i => i.name),
      ...ICON_SIZES.shortcuts.map(i => i.name)
    ];
    
    const missingIcons = requiredIcons.filter(icon => !iconFiles.includes(icon));
    
    if (missingIcons.length > 0) {
      console.log('\n⚠️  Icônes manquantes:');
      missingIcons.forEach(icon => console.log(`  - ${icon}`));
    } else {
      console.log('\n✅ Toutes les icônes requises sont présentes');
    }
  }
}

// Exécution
async function main() {
  try {
    const generator = new IconGenerator();
    await generator.init();
    await generator.generateReport();
  } catch (error) {
    console.error('❌ Erreur lors de la génération:', error.message);
    process.exit(1);
  }
}

// Exécuter si appelé directement
if (require.main === module) {
  main();
}

module.exports = IconGenerator;