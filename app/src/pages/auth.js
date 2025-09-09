// Page d'authentification avec design neumorphique
import { themeUtils } from '../services/theme.js';

export function mountAuth(root, params = {}) {
  const mode = params.mode || 'login'; // 'login' ou 'register'
  
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col neu-container';

  container.innerHTML = `
    <header class="p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="${themeUtils.getClasses('button')} p-2">
          <svg class="w-5 h-5 neu-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <div class="flex items-center space-x-2">
          <div class="${themeUtils.getClasses('icon')} w-8 h-8 bg-gradient-to-br from-primary to-secondary">
            <span class="text-white font-bold text-sm">Y</span>
          </div>
          <h1 class="text-lg font-bold neu-text-primary">Yobaléma</h1>
        </div>
        <div class="w-9"></div>
      </div>
    </header>

    <main class="flex-grow flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <!-- Logo et titre -->
        <div class="text-center mb-8">
          <div class="${themeUtils.getClasses('raised')} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-gradient-to-br from-primary to-secondary">
            <span class="text-white font-bold text-2xl">Y</span>
          </div>
          <h2 class="text-2xl font-bold neu-text-primary mb-2">
            ${mode === 'login' ? 'Bon retour !' : 'Rejoignez-nous'}
          </h2>
          <p class="neu-text-secondary">
            ${mode === 'login' ? 'Connectez-vous pour continuer' : 'Créez votre compte Yobaléma'}
          </p>
        </div>

        <!-- Formulaire -->
        <div class="${themeUtils.getClasses('card')}">
          <form id="auth-form" class="space-y-4">
            ${mode === 'register' ? `
              <!-- Nom complet (inscription seulement) -->
              <div>
                <label class="neu-label">Nom complet</label>
                <input id="fullname" type="text" required 
                       class="${themeUtils.getClasses('input')} w-full" 
                       placeholder="Votre nom complet" />
              </div>
            ` : ''}

            <!-- Email/Téléphone -->
            <div>
              <label class="neu-label">Email ou téléphone</label>
              <input id="email" type="text" required 
                     class="${themeUtils.getClasses('input')} w-full" 
                     placeholder="exemple@email.com ou +221 XX XXX XX XX" />
            </div>

            <!-- Mot de passe -->
            <div>
              <label class="neu-label">Mot de passe</label>
              <div class="relative">
                <input id="password" type="password" required 
                       class="${themeUtils.getClasses('input')} has-icon-right w-full" 
                       placeholder="••••••••" />
                <button type="button" id="toggle-password" class="${themeUtils.getClasses('button')} absolute right-3 top-3 w-8 h-8 p-1">
                  <svg class="w-4 h-4 neu-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </button>
              </div>
            </div>

            ${mode === 'register' ? `
              <!-- Confirmation mot de passe (inscription seulement) -->
              <div>
                <label class="neu-label">Confirmer le mot de passe</label>
                <input id="confirm-password" type="password" required 
                       class="${themeUtils.getClasses('input')} w-full" 
                       placeholder="••••••••" />
              </div>

              <!-- Conditions d'utilisation -->
              <div class="flex items-start space-x-3">
                <div class="${themeUtils.getClasses('inset')} w-5 h-5 rounded flex items-center justify-center mt-1">
                  <input id="terms" type="checkbox" required class="w-3 h-3 rounded border-0 text-primary focus:ring-0" />
                </div>
                <label for="terms" class="text-sm neu-text-secondary">
                  J'accepte les <a href="#" class="neu-text-primary-brand hover:underline">conditions d'utilisation</a> 
                  et la <a href="#" class="neu-text-primary-brand hover:underline">politique de confidentialité</a>
                </label>
              </div>
            ` : ''}

            ${mode === 'login' ? `
              <!-- Se souvenir de moi -->
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div class="${themeUtils.getClasses('inset')} w-5 h-5 rounded flex items-center justify-center">
                    <input id="remember" type="checkbox" class="w-3 h-3 rounded border-0 text-primary focus:ring-0" />
                  </div>
                  <label for="remember" class="text-sm neu-text-secondary">Se souvenir de moi</label>
                </div>
                <a href="#" id="forgot-password" class="text-sm neu-text-primary-brand hover:underline">Mot de passe oublié ?</a>
              </div>
            ` : ''}

            <!-- Bouton de soumission -->
            <button type="submit" id="submit-btn" 
                    class="neu-button-primary w-full py-3 rounded-lg font-semibold text-white">
              <span id="submit-text">${mode === 'login' ? 'Se connecter' : 'Créer mon compte'}</span>
              <div id="submit-loading" class="hidden flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                ${mode === 'login' ? 'Connexion...' : 'Création...'}
              </div>
            </button>
          </form>

          <!-- Séparateur -->
          <div class="my-6 flex items-center">
            <div class="flex-1 h-px bg-gray-300"></div>
            <span class="px-4 text-sm neu-text-tertiary">ou</span>
            <div class="flex-1 h-px bg-gray-300"></div>
          </div>

          <!-- Connexion sociale -->
          <div class="space-y-3">
            <button id="google-auth" class="${themeUtils.getClasses('button')} w-full flex items-center justify-center space-x-2 py-3">
              <svg class="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span class="neu-text-primary">Continuer avec Google</span>
            </button>

            <button id="facebook-auth" class="neu-button-secondary w-full flex items-center justify-center space-x-2 py-3">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Continuer avec Facebook</span>
            </button>
          </div>

          <!-- Lien vers l'autre mode -->
          <div class="mt-6 text-center">
            <p class="text-sm neu-text-secondary">
              ${mode === 'login' ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
              <button id="switch-mode" class="neu-text-primary-brand hover:underline font-medium">
                ${mode === 'login' ? 'Créer un compte' : 'Se connecter'}
              </button>
            </p>
          </div>
        </div>

        <!-- Aide -->
        <div class="mt-6 text-center">
          <p class="text-sm neu-text-tertiary">
            Besoin d'aide ? 
            <a href="#" class="neu-text-primary-brand hover:underline">Contactez-nous</a>
          </p>
        </div>
      </div>
    </main>

    <!-- Notifications -->
    <div id="notifications" class="fixed top-4 right-4 z-50 space-y-2"></div>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeAuthFeatures(container, mode);
}

function initializeAuthFeatures(container, mode) {
  const backBtn = container.querySelector('#back-btn');
  const authForm = container.querySelector('#auth-form');
  const submitBtn = container.querySelector('#submit-btn');
  const submitText = container.querySelector('#submit-text');
  const submitLoading = container.querySelector('#submit-loading');
  const togglePassword = container.querySelector('#toggle-password');
  const passwordInput = container.querySelector('#password');
  const switchModeBtn = container.querySelector('#switch-mode');
  const googleAuthBtn = container.querySelector('#google-auth');
  const facebookAuthBtn = container.querySelector('#facebook-auth');
  const forgotPasswordBtn = container.querySelector('#forgot-password');

  // Fonction pour afficher les notifications
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className = `${bgColor} text-white px-4 py-2 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
    notification.textContent = message;

    const notificationsContainer = container.querySelector('#notifications');
    notificationsContainer.appendChild(notification);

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

  // Bouton retour
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/search';
  });

  // Basculer la visibilité du mot de passe
  if (togglePassword) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;
      
      const icon = type === 'password' ? 
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>' :
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>';
      
      togglePassword.querySelector('svg').innerHTML = icon;
    });
  }

  // Changer de mode (connexion/inscription)
  switchModeBtn.addEventListener('click', () => {
    const newMode = mode === 'login' ? 'register' : 'login';
    window.location.hash = `#/auth/${newMode}`;
  });

  // Soumission du formulaire
  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(authForm);
    const email = container.querySelector('#email').value.trim();
    const password = container.querySelector('#password').value;
    
    // Validation basique
    if (!email || !password) {
      showNotification('Veuillez remplir tous les champs', 'warning');
      return;
    }

    if (mode === 'register') {
      const fullname = container.querySelector('#fullname').value.trim();
      const confirmPassword = container.querySelector('#confirm-password').value;
      const termsAccepted = container.querySelector('#terms').checked;

      if (!fullname) {
        showNotification('Veuillez saisir votre nom complet', 'warning');
        return;
      }

      if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'warning');
        return;
      }

      if (password.length < 6) {
        showNotification('Le mot de passe doit contenir au moins 6 caractères', 'warning');
        return;
      }

      if (!termsAccepted) {
        showNotification('Veuillez accepter les conditions d\'utilisation', 'warning');
        return;
      }
    }

    // Animation de chargement
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    submitLoading.classList.remove('hidden');

    try {
      // Simuler l'authentification
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Créer un utilisateur fictif
      const user = {
        id: Date.now(),
        name: mode === 'register' ? container.querySelector('#fullname').value : 'Utilisateur',
        email: email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(mode === 'register' ? container.querySelector('#fullname').value : 'User')}&background=FF7A00&color=fff`,
        joinDate: new Date().toISOString(),
        verified: true,
        phone: email.startsWith('+221') ? email : null
      };

      // Sauvegarder l'utilisateur connecté
      if (window.yobalemasState) {
        window.yobalemasState.user = user;
        window.yobalemasState.isAuthenticated = true;
      } else {
        window.yobalemasState = { 
          user: user, 
          isAuthenticated: true 
        };
      }

      // Sauvegarder dans le localStorage
      localStorage.setItem('yobalema_user', JSON.stringify(user));
      localStorage.setItem('yobalema_auth', 'true');

      showNotification(
        mode === 'login' ? 'Connexion réussie !' : 'Compte créé avec succès !', 
        'success'
      );

      // Rediriger vers la recherche
      setTimeout(() => {
        window.location.hash = '#/search';
      }, 1000);

    } catch (error) {
      showNotification('Erreur lors de l\'authentification', 'error');
    } finally {
      submitBtn.disabled = false;
      submitText.classList.remove('hidden');
      submitLoading.classList.add('hidden');
    }
  });

  // Authentification Google
  googleAuthBtn.addEventListener('click', () => {
    showNotification('Authentification Google bientôt disponible', 'info');
  });

  // Authentification Facebook
  facebookAuthBtn.addEventListener('click', () => {
    showNotification('Authentification Facebook bientôt disponible', 'info');
  });

  // Mot de passe oublié
  if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showNotification('Fonctionnalité de récupération bientôt disponible', 'info');
    });
  }

  // Validation en temps réel
  const inputs = container.querySelectorAll('input[required]');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      // Validation visuelle avec les styles neumorphiques
      if (input.value.trim()) {
        input.style.boxShadow = 'var(--neu-inset-dark), var(--neu-inset-light), 0 0 0 2px rgba(16, 185, 129, 0.2)';
      } else {
        input.style.boxShadow = 'var(--neu-inset-dark), var(--neu-inset-light), 0 0 0 2px rgba(239, 68, 68, 0.2)';
      }
    });
  });

  // Animation d'entrée
  const elements = container.querySelectorAll('[class*="neu-"]');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 50);
  });
}