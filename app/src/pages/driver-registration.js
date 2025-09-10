// Page d'enregistrement chauffeur et véhicule avec design neumorphique
import { themeUtils } from '../services/theme.js';

export function mountDriverRegistration(root, params = {}) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  // État du formulaire
  let currentStep = params.step || 1;
  const maxSteps = 4;
  
  // Données du formulaire
  let formData = {
    driver: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      dateOfBirth: '',
      address: '',
      licenseNumber: '',
      licenseExpiry: '',
      experience: '',
      photo: null,
      licensePhoto: null
    },
    vehicle: {
      make: '',
      model: '',
      year: '',
      color: '',
      plateNumber: '',
      seats: '',
      type: 'sedan',
      insurance: '',
      registration: '',
      photos: []
    },
    documents: {
      insurance: null,
      registration: null,
      inspection: null
    },
    preferences: {
      workingHours: {
        start: '06:00',
        end: '22:00'
      },
      workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
      smokingAllowed: false,
      petsAllowed: false,
      musicAllowed: true,
      acAllowed: true
    }
  };

  function renderStep() {
    container.innerHTML = `
      <header class="neu-header sticky top-0 z-10 p-4">
        <div class="max-w-md mx-auto flex items-center justify-between">
          <button id="back-btn" class="${themeUtils.getClasses('button')} p-2">
            <svg class="w-5 h-5 ${themeUtils.getTextColor()}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <h1 class="text-xl font-bold ${themeUtils.getTextColor()}">Devenir Chauffeur</h1>
          <div class="w-10"></div>
        </div>
        
        <!-- Indicateur de progression -->
        <div class="max-w-md mx-auto mt-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm ${themeUtils.getTextColor('secondary')}">Étape ${currentStep} sur ${maxSteps}</span>
            <span class="text-sm ${themeUtils.getTextColor('secondary')}">${Math.round((currentStep / maxSteps) * 100)}%</span>
          </div>
          <div class="${themeUtils.getClasses('inset')} h-2 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" 
                 style="width: ${(currentStep / maxSteps) * 100}%"></div>
          </div>
        </div>
      </header>

      <main class="flex-grow p-4">
        <div class="max-w-md mx-auto">
          ${getStepContent()}
        </div>
      </main>

      <footer class="p-4">
        <div class="max-w-md mx-auto flex space-x-4">
          ${currentStep > 1 ? `
            <button id="prev-btn" class="neu-button-secondary flex-1 py-3 rounded-xl font-medium">
              Précédent
            </button>
          ` : ''}
          
          <button id="next-btn" class="neu-button-primary flex-1 py-3 rounded-xl font-medium text-white">
            ${currentStep === maxSteps ? 'Terminer' : 'Suivant'}
          </button>
        </div>
      </footer>
    `;

    initializeStepEvents();
  }

  function getStepContent() {
    switch (currentStep) {
      case 1:
        return getDriverInfoStep();
      case 2:
        return getVehicleInfoStep();
      case 3:
        return getDocumentsStep();
      case 4:
        return getPreferencesStep();
      default:
        return getDriverInfoStep();
    }
  }

  function getDriverInfoStep() {
    return `
      <div class="${themeUtils.getClasses('card')} mb-6">
        <div class="text-center mb-6">
          <div class="${themeUtils.getClasses('icon')} w-16 h-16 bg-primary/10 mx-auto mb-4">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <h2 class="text-xl font-bold ${themeUtils.getTextColor()} mb-2">Informations Personnelles</h2>
          <p class="${themeUtils.getTextColor('secondary')}">Renseignez vos informations de chauffeur</p>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Prénom *</label>
              <input type="text" id="firstName" value="${formData.driver.firstName}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Votre prénom">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Nom *</label>
              <input type="text" id="lastName" value="${formData.driver.lastName}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Votre nom">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Téléphone *</label>
            <input type="tel" id="phone" value="${formData.driver.phone}" 
                   class="${themeUtils.getClasses('input')} w-full" placeholder="+221 XX XXX XX XX">
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Email *</label>
            <input type="email" id="email" value="${formData.driver.email}" 
                   class="${themeUtils.getClasses('input')} w-full" placeholder="votre@email.com">
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Date de naissance *</label>
            <input type="date" id="dateOfBirth" value="${formData.driver.dateOfBirth}" 
                   class="${themeUtils.getClasses('input')} w-full">
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Adresse *</label>
            <textarea id="address" rows="3" class="${themeUtils.getClasses('input')} w-full" 
                      placeholder="Votre adresse complète">${formData.driver.address}</textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">N° Permis *</label>
              <input type="text" id="licenseNumber" value="${formData.driver.licenseNumber}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="ABC123456">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Expiration *</label>
              <input type="date" id="licenseExpiry" value="${formData.driver.licenseExpiry}" 
                     class="${themeUtils.getClasses('input')} w-full">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Expérience de conduite *</label>
            <select id="experience" class="${themeUtils.getClasses('input')} w-full">
              <option value="">Sélectionnez...</option>
              <option value="1-2" ${formData.driver.experience === '1-2' ? 'selected' : ''}>1-2 ans</option>
              <option value="3-5" ${formData.driver.experience === '3-5' ? 'selected' : ''}>3-5 ans</option>
              <option value="6-10" ${formData.driver.experience === '6-10' ? 'selected' : ''}>6-10 ans</option>
              <option value="10+" ${formData.driver.experience === '10+' ? 'selected' : ''}>Plus de 10 ans</option>
            </select>
          </div>

          <!-- Upload photo -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Photo de profil *</label>
            <div class="${themeUtils.getClasses('inset')} p-6 text-center rounded-xl border-2 border-dashed border-gray-300">
              <div id="photo-preview" class="hidden">
                <img id="photo-img" class="w-24 h-24 rounded-full mx-auto mb-4 object-cover">
              </div>
              <div id="photo-placeholder" class="${formData.driver.photo ? 'hidden' : ''}">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Cliquez pour ajouter une photo</p>
              </div>
              <input type="file" id="photo-input" class="hidden" accept="image/*">
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getVehicleInfoStep() {
    return `
      <div class="${themeUtils.getClasses('card')} mb-6">
        <div class="text-center mb-6">
          <div class="${themeUtils.getClasses('icon')} w-16 h-16 bg-blue-100 mx-auto mb-4">
            <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
            </svg>
          </div>
          <h2 class="text-xl font-bold ${themeUtils.getTextColor()} mb-2">Informations du Véhicule</h2>
          <p class="${themeUtils.getTextColor('secondary')}">Détails de votre véhicule</p>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Type de véhicule *</label>
            <div class="grid grid-cols-2 gap-3">
              ${['sedan', 'suv', 'hatchback', 'minivan'].map(type => `
                <label class="cursor-pointer">
                  <input type="radio" name="vehicleType" value="${type}" 
                         ${formData.vehicle.type === type ? 'checked' : ''} class="hidden">
                  <div class="vehicle-type-option ${themeUtils.getClasses('card')} p-4 text-center transition-all hover:scale-105 ${formData.vehicle.type === type ? 'ring-2 ring-primary' : ''}">
                    <div class="text-2xl mb-2">
                      ${type === 'sedan' ? '🚗' : type === 'suv' ? '🚙' : type === 'hatchback' ? '🚗' : '🚐'}
                    </div>
                    <p class="text-sm font-medium ${themeUtils.getTextColor()}">${type.charAt(0).toUpperCase() + type.slice(1)}</p>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Marque *</label>
              <input type="text" id="make" value="${formData.vehicle.make}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Toyota, Peugeot...">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Modèle *</label>
              <input type="text" id="model" value="${formData.vehicle.model}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Corolla, 308...">
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Année *</label>
              <input type="number" id="year" value="${formData.vehicle.year}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="2020" min="2000" max="2024">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Couleur *</label>
              <input type="text" id="color" value="${formData.vehicle.color}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Blanc">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Places *</label>
              <select id="seats" class="${themeUtils.getClasses('input')} w-full">
                <option value="">Places</option>
                ${[2, 3, 4, 5, 6, 7, 8].map(num => `
                  <option value="${num}" ${formData.vehicle.seats == num ? 'selected' : ''}>${num}</option>
                `).join('')}
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Numéro d'immatriculation *</label>
            <input type="text" id="plateNumber" value="${formData.vehicle.plateNumber}" 
                   class="${themeUtils.getClasses('input')} w-full" placeholder="DK-1234-AB" style="text-transform: uppercase;">
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Assurance *</label>
              <input type="text" id="insurance" value="${formData.vehicle.insurance}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="Compagnie d'assurance">
            </div>
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Carte grise *</label>
              <input type="text" id="registration" value="${formData.vehicle.registration}" 
                     class="${themeUtils.getClasses('input')} w-full" placeholder="N° carte grise">
            </div>
          </div>

          <!-- Photos du véhicule -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Photos du véhicule *</label>
            <div class="grid grid-cols-2 gap-4">
              ${['Avant', 'Arrière', 'Côté gauche', 'Intérieur'].map((angle, index) => `
                <div class="${themeUtils.getClasses('inset')} p-4 text-center rounded-xl border-2 border-dashed border-gray-300">
                  <div id="vehicle-photo-preview-${index}" class="hidden">
                    <img id="vehicle-photo-img-${index}" class="w-full h-24 rounded-lg mx-auto mb-2 object-cover">
                  </div>
                  <div id="vehicle-photo-placeholder-${index}">
                    <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                    </svg>
                    <p class="text-xs ${themeUtils.getTextColor('secondary')}">${angle}</p>
                  </div>
                  <input type="file" id="vehicle-photo-input-${index}" class="hidden" accept="image/*">
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getDocumentsStep() {
    return `
      <div class="${themeUtils.getClasses('card')} mb-6">
        <div class="text-center mb-6">
          <div class="${themeUtils.getClasses('icon')} w-16 h-16 bg-green-100 mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h2 class="text-xl font-bold ${themeUtils.getTextColor()} mb-2">Documents Requis</h2>
          <p class="${themeUtils.getTextColor('secondary')}">Téléchargez vos documents officiels</p>
        </div>

        <div class="space-y-6">
          <!-- Permis de conduire -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">
              Permis de conduire * 
              <span class="text-xs ${themeUtils.getTextColor('secondary')}">- Recto et verso</span>
            </label>
            <div class="${themeUtils.getClasses('inset')} p-6 text-center rounded-xl border-2 border-dashed border-gray-300">
              <div id="license-preview" class="hidden">
                <img id="license-img" class="w-full h-32 rounded-lg mx-auto mb-4 object-cover">
              </div>
              <div id="license-placeholder">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Cliquez pour télécharger</p>
              </div>
              <input type="file" id="license-input" class="hidden" accept="image/*">
            </div>
          </div>

          <!-- Assurance -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Attestation d'assurance *</label>
            <div class="${themeUtils.getClasses('inset')} p-6 text-center rounded-xl border-2 border-dashed border-gray-300">
              <div id="insurance-preview" class="hidden">
                <img id="insurance-img" class="w-full h-32 rounded-lg mx-auto mb-4 object-cover">
              </div>
              <div id="insurance-placeholder">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Cliquez pour télécharger</p>
              </div>
              <input type="file" id="insurance-doc-input" class="hidden" accept="image/*,application/pdf">
            </div>
          </div>

          <!-- Carte grise -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Carte grise *</label>
            <div class="${themeUtils.getClasses('inset')} p-6 text-center rounded-xl border-2 border-dashed border-gray-300">
              <div id="registration-preview" class="hidden">
                <img id="registration-img" class="w-full h-32 rounded-lg mx-auto mb-4 object-cover">
              </div>
              <div id="registration-placeholder">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Cliquez pour télécharger</p>
              </div>
              <input type="file" id="registration-doc-input" class="hidden" accept="image/*,application/pdf">
            </div>
          </div>

          <!-- Contrôle technique -->
          <div>
            <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">
              Contrôle technique 
              <span class="text-xs ${themeUtils.getTextColor('secondary')}">- Optionnel mais recommandé</span>
            </label>
            <div class="${themeUtils.getClasses('inset')} p-6 text-center rounded-xl border-2 border-dashed border-gray-300">
              <div id="inspection-preview" class="hidden">
                <img id="inspection-img" class="w-full h-32 rounded-lg mx-auto mb-4 object-cover">
              </div>
              <div id="inspection-placeholder">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <p class="text-sm ${themeUtils.getTextColor('secondary')}">Cliquez pour télécharger</p>
              </div>
              <input type="file" id="inspection-input" class="hidden" accept="image/*,application/pdf">
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getPreferencesStep() {
    return `
      <div class="${themeUtils.getClasses('card')} mb-6">
        <div class="text-center mb-6">
          <div class="${themeUtils.getClasses('icon')} w-16 h-16 bg-purple-100 mx-auto mb-4">
            <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6V4"></path>
            </svg>
          </div>
          <h2 class="text-xl font-bold ${themeUtils.getTextColor()} mb-2">Préférences de Service</h2>
          <p class="${themeUtils.getTextColor('secondary')}">Configurez vos préférences de travail</p>
        </div>

        <div class="space-y-6">
          <!-- Horaires de travail -->
          <div>
            <h3 class="text-lg font-semibold ${themeUtils.getTextColor()} mb-4">Horaires de travail</h3>
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Début</label>
                <input type="time" id="workStart" value="${formData.preferences.workingHours.start}" 
                       class="${themeUtils.getClasses('input')} w-full">
              </div>
              <div>
                <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-2">Fin</label>
                <input type="time" id="workEnd" value="${formData.preferences.workingHours.end}" 
                       class="${themeUtils.getClasses('input')} w-full">
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium ${themeUtils.getTextColor()} mb-3">Jours de travail</label>
              <div class="grid grid-cols-2 gap-2">
                ${[
                  { id: 'monday', label: 'Lundi' },
                  { id: 'tuesday', label: 'Mardi' },
                  { id: 'wednesday', label: 'Mercredi' },
                  { id: 'thursday', label: 'Jeudi' },
                  { id: 'friday', label: 'Vendredi' },
                  { id: 'saturday', label: 'Samedi' },
                  { id: 'sunday', label: 'Dimanche' }
                ].map(day => `
                  <label class="flex items-center space-x-3 p-3 ${themeUtils.getClasses('inset')} rounded-lg cursor-pointer">
                    <input type="checkbox" id="${day.id}" value="${day.id}" 
                           ${formData.preferences.workingDays.includes(day.id) ? 'checked' : ''}
                           class="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary">
                    <span class="text-sm ${themeUtils.getTextColor()}">${day.label}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Préférences de service -->
          <div>
            <h3 class="text-lg font-semibold ${themeUtils.getTextColor()} mb-4">Préférences de service</h3>
            <div class="space-y-4">
              ${[
                { id: 'smokingAllowed', label: 'Autoriser les fumeurs', icon: '🚭', key: 'smokingAllowed' },
                { id: 'petsAllowed', label: 'Autoriser les animaux', icon: '🐕', key: 'petsAllowed' },
                { id: 'musicAllowed', label: 'Musique autorisée', icon: '🎵', key: 'musicAllowed' },
                { id: 'acAllowed', label: 'Climatisation disponible', icon: '❄️', key: 'acAllowed' }
              ].map(pref => `
                <label class="flex items-center justify-between p-4 ${themeUtils.getClasses('inset')} rounded-lg cursor-pointer">
                  <div class="flex items-center space-x-3">
                    <span class="text-2xl">${pref.icon}</span>
                    <span class="text-sm font-medium ${themeUtils.getTextColor()}">${pref.label}</span>
                  </div>
                  <div class="relative">
                    <input type="checkbox" id="${pref.id}" ${formData.preferences[pref.key] ? 'checked' : ''}
                           class="sr-only">
                    <div class="toggle-bg w-10 h-6 bg-gray-200 rounded-full shadow-inner transition-colors duration-200"></div>
                    <div class="toggle-dot absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform duration-200"></div>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <!-- Résumé -->
          <div class="${themeUtils.getClasses('inset')} p-4 rounded-xl">
            <h4 class="font-semibold ${themeUtils.getTextColor()} mb-3">📋 Résumé de votre inscription</h4>
            <div class="space-y-2 text-sm ${themeUtils.getTextColor('secondary')}">
              <p><strong>Chauffeur:</strong> <span id="summary-driver">-</span></p>
              <p><strong>Véhicule:</strong> <span id="summary-vehicle">-</span></p>
              <p><strong>Documents:</strong> <span id="summary-docs">-</span></p>
              <p><strong>Disponibilité:</strong> <span id="summary-schedule">-</span></p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initializeStepEvents() {
    const backBtn = container.querySelector('#back-btn');
    const prevBtn = container.querySelector('#prev-btn');
    const nextBtn = container.querySelector('#next-btn');

    // Navigation
    backBtn?.addEventListener('click', () => {
      if (currentStep === 1) {
        window.location.hash = '#/profile';
      } else {
        currentStep--;
        renderStep();
      }
    });

    prevBtn?.addEventListener('click', () => {
      currentStep--;
      renderStep();
    });

    nextBtn?.addEventListener('click', () => {
      if (validateCurrentStep()) {
        saveCurrentStepData();
        if (currentStep === maxSteps) {
          submitRegistration();
        } else {
          currentStep++;
          renderStep();
        }
      }
    });

    // Initialiser les événements spécifiques à chaque étape
    initializeCurrentStepEvents();
  }

  function initializeCurrentStepEvents() {
    switch (currentStep) {
      case 1:
        initializeDriverInfoEvents();
        break;
      case 2:
        initializeVehicleInfoEvents();
        break;
      case 3:
        initializeDocumentsEvents();
        break;
      case 4:
        initializePreferencesEvents();
        updateSummary();
        break;
    }
  }

  function initializeDriverInfoEvents() {
    // Upload photo
    const photoInput = container.querySelector('#photo-input');
    const photoPlaceholder = container.querySelector('#photo-placeholder');
    
    photoPlaceholder?.addEventListener('click', () => {
      photoInput?.click();
    });

    photoInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const preview = container.querySelector('#photo-preview');
          const img = container.querySelector('#photo-img');
          const placeholder = container.querySelector('#photo-placeholder');
          
          img.src = e.target.result;
          preview.classList.remove('hidden');
          placeholder.classList.add('hidden');
          
          formData.driver.photo = file;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  function initializeVehicleInfoEvents() {
    // Type de véhicule
    const typeOptions = container.querySelectorAll('input[name="vehicleType"]');
    typeOptions.forEach(option => {
      option.addEventListener('change', (e) => {
        // Mettre à jour l'apparence
        container.querySelectorAll('.vehicle-type-option').forEach(opt => {
          opt.classList.remove('ring-2', 'ring-primary');
        });
        e.target.closest('.vehicle-type-option').classList.add('ring-2', 'ring-primary');
        
        formData.vehicle.type = e.target.value;
      });
    });

    // Photos du véhicule
    for (let i = 0; i < 4; i++) {
      const input = container.querySelector(`#vehicle-photo-input-${i}`);
      const placeholder = container.querySelector(`#vehicle-photo-placeholder-${i}`);
      
      placeholder?.addEventListener('click', () => {
        input?.click();
      });

      input?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const preview = container.querySelector(`#vehicle-photo-preview-${i}`);
            const img = container.querySelector(`#vehicle-photo-img-${i}`);
            const placeholder = container.querySelector(`#vehicle-photo-placeholder-${i}`);
            
            img.src = e.target.result;
            preview.classList.remove('hidden');
            placeholder.classList.add('hidden');
            
            if (!formData.vehicle.photos) formData.vehicle.photos = [];
            formData.vehicle.photos[i] = file;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  function initializeDocumentsEvents() {
    // Documents upload
    const documents = ['license', 'insurance-doc', 'registration-doc', 'inspection'];
    
    documents.forEach(docType => {
      const input = container.querySelector(`#${docType}-input`);
      const placeholder = container.querySelector(`#${docType}-placeholder`);
      
      placeholder?.addEventListener('click', () => {
        input?.click();
      });

      input?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const preview = container.querySelector(`#${docType}-preview`);
            const img = container.querySelector(`#${docType}-img`);
            const placeholder = container.querySelector(`#${docType}-placeholder`);
            
            img.src = e.target.result;
            preview.classList.remove('hidden');
            placeholder.classList.add('hidden');
            
            // Sauvegarder le fichier
            const key = docType.replace('-doc', '');
            if (key === 'license') {
              formData.driver.licensePhoto = file;
            } else {
              formData.documents[key] = file;
            }
          };
          reader.readAsDataURL(file);
        }
      });
    });
  }

  function initializePreferencesEvents() {
    // Toggles
    const toggles = container.querySelectorAll('input[type="checkbox"]');
    toggles.forEach(toggle => {
      toggle.addEventListener('change', (e) => {
        const toggleBg = e.target.parentNode.querySelector('.toggle-bg');
        const toggleDot = e.target.parentNode.querySelector('.toggle-dot');
        
        if (e.target.checked) {
          toggleBg.classList.add('bg-primary');
          toggleBg.classList.remove('bg-gray-200');
          toggleDot.style.transform = 'translateX(1rem)';
        } else {
          toggleBg.classList.remove('bg-primary');
          toggleBg.classList.add('bg-gray-200');
          toggleDot.style.transform = 'translateX(0)';
        }
      });
    });
  }

  function validateCurrentStep() {
    switch (currentStep) {
      case 1:
        return validateDriverInfo();
      case 2:
        return validateVehicleInfo();
      case 3:
        return validateDocuments();
      case 4:
        return validatePreferences();
      default:
        return true;
    }
  }

  function validateDriverInfo() {
    const required = ['firstName', 'lastName', 'phone', 'email', 'dateOfBirth', 'address', 'licenseNumber', 'licenseExpiry', 'experience'];
    
    for (const field of required) {
      const input = container.querySelector(`#${field}`);
      if (!input?.value.trim()) {
        showNotification(`Le champ ${field} est requis`, 'error');
        input?.focus();
        return false;
      }
    }

    if (!formData.driver.photo) {
      showNotification('Une photo de profil est requise', 'error');
      return false;
    }

    return true;
  }

  function validateVehicleInfo() {
    const required = ['make', 'model', 'year', 'color', 'plateNumber', 'seats', 'insurance', 'registration'];
    
    for (const field of required) {
      const input = container.querySelector(`#${field}`);
      if (!input?.value.trim()) {
        showNotification(`Le champ ${field} est requis`, 'error');
        input?.focus();
        return false;
      }
    }

    if (!formData.vehicle.type) {
      showNotification('Veuillez sélectionner un type de véhicule', 'error');
      return false;
    }

    const photoCount = formData.vehicle.photos?.filter(p => p).length || 0;
    if (photoCount < 3) {
      showNotification('Au moins 3 photos du véhicule sont requises', 'error');
      return false;
    }

    return true;
  }

  function validateDocuments() {
    if (!formData.driver.licensePhoto) {
      showNotification('La photo du permis de conduire est requise', 'error');
      return false;
    }

    if (!formData.documents.insurance) {
      showNotification('L\'attestation d\'assurance est requise', 'error');
      return false;
    }

    if (!formData.documents.registration) {
      showNotification('La carte grise est requise', 'error');
      return false;
    }

    return true;
  }

  function validatePreferences() {
    return true; // Les préférences sont optionnelles
  }

  function saveCurrentStepData() {
    switch (currentStep) {
      case 1:
        saveDriverInfo();
        break;
      case 2:
        saveVehicleInfo();
        break;
      case 3:
        saveDocuments();
        break;
      case 4:
        savePreferences();
        break;
    }
  }

  function saveDriverInfo() {
    const fields = ['firstName', 'lastName', 'phone', 'email', 'dateOfBirth', 'address', 'licenseNumber', 'licenseExpiry', 'experience'];
    
    fields.forEach(field => {
      const input = container.querySelector(`#${field}`);
      if (input) {
        formData.driver[field] = input.value.trim();
      }
    });
  }

  function saveVehicleInfo() {
    const fields = ['make', 'model', 'year', 'color', 'plateNumber', 'seats', 'insurance', 'registration'];
    
    fields.forEach(field => {
      const input = container.querySelector(`#${field}`);
      if (input) {
        formData.vehicle[field] = input.value.trim();
      }
    });
  }

  function saveDocuments() {
    // Les documents sont déjà sauvegardés lors de l'upload
  }

  function savePreferences() {
    // Horaires
    const workStart = container.querySelector('#workStart');
    const workEnd = container.querySelector('#workEnd');
    
    if (workStart) formData.preferences.workingHours.start = workStart.value;
    if (workEnd) formData.preferences.workingHours.end = workEnd.value;

    // Jours de travail
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    formData.preferences.workingDays = days.filter(day => {
      const checkbox = container.querySelector(`#${day}`);
      return checkbox?.checked;
    });

    // Préférences de service
    const prefs = ['smokingAllowed', 'petsAllowed', 'musicAllowed', 'acAllowed'];
    prefs.forEach(pref => {
      const checkbox = container.querySelector(`#${pref}`);
      if (checkbox) {
        formData.preferences[pref] = checkbox.checked;
      }
    });
  }

  function updateSummary() {
    setTimeout(() => {
      const summaryDriver = container.querySelector('#summary-driver');
      const summaryVehicle = container.querySelector('#summary-vehicle');
      const summaryDocs = container.querySelector('#summary-docs');
      const summarySchedule = container.querySelector('#summary-schedule');

      if (summaryDriver) {
        summaryDriver.textContent = `${formData.driver.firstName} ${formData.driver.lastName}`;
      }

      if (summaryVehicle) {
        summaryVehicle.textContent = `${formData.vehicle.make} ${formData.vehicle.model} (${formData.vehicle.year})`;
      }

      if (summaryDocs) {
        const docCount = [
          formData.driver.licensePhoto,
          formData.documents.insurance,
          formData.documents.registration
        ].filter(Boolean).length;
        summaryDocs.textContent = `${docCount}/3 documents requis`;
      }

      if (summarySchedule) {
        summarySchedule.textContent = `${formData.preferences.workingHours.start} - ${formData.preferences.workingHours.end}`;
      }
    }, 100);
  }

  function submitRegistration() {
    showNotification('Envoi de votre demande...', 'info');
    
    // Simuler l'envoi
    setTimeout(() => {
      showNotification('Demande envoyée avec succès !', 'success');
      
      // Sauvegarder dans le localStorage pour simulation
      const registrationData = {
        ...formData,
        submittedAt: new Date().toISOString(),
        status: 'pending'
      };
      
      localStorage.setItem('yobalema_driver_registration', JSON.stringify(registrationData));
      
      setTimeout(() => {
        window.location.hash = '#/profile';
      }, 2000);
    }, 2000);
  }

  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className = `fixed top-4 right-4 z-50 ${bgColor} text-white px-4 py-3 rounded-xl shadow-lg transform transition-all duration-300 translate-x-full`;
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

  // Initialiser
  renderStep();
  root.appendChild(container);
}