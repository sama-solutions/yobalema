// Page de confirmation de réservation fonctionnelle
export function mountConfirm(root) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col bg-gray-50';

  // Récupérer les détails de la réservation
  const booking = window.yobalemasState?.booking || {
    tripId: '1',
    driver: 'Moussa Diop',
    from: 'Dakar',
    to: 'Thiès',
    date: new Date().toISOString().split('T')[0],
    time: '08:30',
    seats: 1,
    totalPrice: 2500,
    bookingId: `BK${Date.now()}`,
    status: 'confirmed'
  };

  container.innerHTML = `
    <header class="bg-white shadow-sm sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto text-center">
        <h1 class="text-lg font-bold text-gray-800">Réservation confirmée</h1>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-6">
        <!-- Animation de succès -->
        <div class="text-center py-8">
          <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Félicitations !</h2>
          <p class="text-gray-600">Votre réservation a été confirmée avec succès</p>
        </div>

        <!-- Détails de la réservation -->
        <div class="bg-white p-6 rounded-xl shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Détails de votre trajet</h3>
            <span class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Confirmé
            </span>
          </div>

          <div class="space-y-4">
            <!-- Référence -->
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span class="text-sm text-gray-600">Référence</span>
              <div class="flex items-center space-x-2">
                <span class="font-mono text-sm font-semibold">${booking.bookingId}</span>
                <button id="copy-ref" class="text-primary hover:text-orange-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Itinéraire -->
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="text-center">
                  <p class="text-lg font-semibold">${booking.time}</p>
                  <p class="text-sm text-gray-600">${booking.from}</p>
                </div>
                <div class="flex-1 flex items-center">
                  <div class="w-2 h-2 bg-primary rounded-full"></div>
                  <div class="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                  <div class="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div class="text-center">
                  <p class="text-lg font-semibold">--:--</p>
                  <p class="text-sm text-gray-600">${booking.to}</p>
                </div>
              </div>
            </div>

            <!-- Date et passagers -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-600">Date</p>
                <p class="font-semibold">${formatDate(booking.date)}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Passagers</p>
                <p class="font-semibold">${booking.seats} personne${booking.seats > 1 ? 's' : ''}</p>
              </div>
            </div>

            <!-- Conducteur -->
            <div>
              <p class="text-sm text-gray-600 mb-2">Conducteur</p>
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span class="text-sm font-semibold">${booking.driver.charAt(0)}</span>
                </div>
                <span class="font-semibold">${booking.driver}</span>
              </div>
            </div>

            <!-- Prix total -->
            <div class="border-t pt-4">
              <div class="flex items-center justify-between">
                <span class="text-lg font-semibold text-gray-900">Total payé</span>
                <span class="text-2xl font-bold text-primary">${booking.totalPrice.toLocaleString()} F CFA</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Instructions -->
        <div class="bg-blue-50 p-4 rounded-xl">
          <h4 class="font-semibold text-blue-900 mb-2">Instructions importantes</h4>
          <ul class="text-sm text-blue-800 space-y-1">
            <li>• Soyez à l'heure au point de rendez-vous</li>
            <li>• Contactez le conducteur en cas de retard</li>
            <li>• Gardez votre référence de réservation</li>
            <li>• Respectez les règles de courtoisie</li>
          </ul>
        </div>

        <!-- Actions rapides -->
        <div class="grid grid-cols-2 gap-4">
          <button id="contact-driver" class="flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"></path>
            </svg>
            <span>Contacter</span>
          </button>
          
          <button id="add-calendar" class="flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <span>Calendrier</span>
          </button>
        </div>

        <!-- Partage -->
        <div class="bg-white p-4 rounded-xl shadow-sm">
          <h4 class="font-semibold text-gray-900 mb-3">Partager votre trajet</h4>
          <div class="flex space-x-3">
            <button id="share-whatsapp" class="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
              <svg class="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
              </svg>
            </button>
            
            <button id="share-sms" class="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
              <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"></path>
              </svg>
            </button>
            
            <button id="share-email" class="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">
              <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="space-y-3">
          <button id="track-trip" class="w-full bg-green-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-green-600 transition-colors">
            <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Suivre mon trajet en temps réel
          </button>
          
          <button id="new-search" class="w-full bg-primary text-white py-4 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
            Rechercher un autre trajet
          </button>
          
          <button id="view-bookings" class="w-full bg-white border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Voir mes réservations
          </button>
        </div>

        <!-- Notifications -->
        <div id="notifications" class="fixed top-20 right-4 z-50 space-y-2"></div>
      </div>
    </main>
  `;

  root.appendChild(container);

  // Initialiser les fonctionnalités
  initializeConfirmFeatures(container, booking);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function initializeConfirmFeatures(container, booking) {
  const copyRefBtn = container.querySelector('#copy-ref');
  const contactDriverBtn = container.querySelector('#contact-driver');
  const addCalendarBtn = container.querySelector('#add-calendar');
  const shareWhatsappBtn = container.querySelector('#share-whatsapp');
  const shareSmsBtn = container.querySelector('#share-sms');
  const shareEmailBtn = container.querySelector('#share-email');
  const trackTripBtn = container.querySelector('#track-trip');
  const newSearchBtn = container.querySelector('#new-search');
  const viewBookingsBtn = container.querySelector('#view-bookings');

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

  // Copier la référence
  copyRefBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(booking.bookingId).then(() => {
      showNotification('Référence copiée !', 'success');
    }).catch(() => {
      showNotification('Impossible de copier', 'error');
    });
  });

  // Contacter le conducteur
  contactDriverBtn.addEventListener('click', () => {
    showNotification(`Message envoyé à ${booking.driver}`, 'success');
  });

  // Ajouter au calendrier
  addCalendarBtn.addEventListener('click', () => {
    const startDate = new Date(`${booking.date}T${booking.time}:00`);
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // +2h
    
    const event = {
      title: `Trajet ${booking.from} → ${booking.to}`,
      start: startDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      end: endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      description: `Trajet avec ${booking.driver}. Référence: ${booking.bookingId}`
    };

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.start}/${event.end}&details=${encodeURIComponent(event.description)}`;
    
    window.open(googleCalendarUrl, '_blank');
    showNotification('Événement ajouté au calendrier', 'success');
  });

  // Partage WhatsApp
  shareWhatsappBtn.addEventListener('click', () => {
    const message = `🚗 Mon trajet Yobaléma:\n${booking.from} → ${booking.to}\n📅 ${formatDate(booking.date)} à ${booking.time}\n👤 Avec ${booking.driver}\n🎫 Réf: ${booking.bookingId}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  });

  // Partage SMS
  shareSmsBtn.addEventListener('click', () => {
    const message = `Mon trajet Yobaléma: ${booking.from} → ${booking.to} le ${formatDate(booking.date)} à ${booking.time}. Réf: ${booking.bookingId}`;
    const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
    window.open(smsUrl);
  });

  // Partage Email
  shareEmailBtn.addEventListener('click', () => {
    const subject = `Trajet Yobaléma - ${booking.from} → ${booking.to}`;
    const body = `Bonjour,\n\nJe vous partage les détails de mon trajet Yobaléma:\n\n🚗 Trajet: ${booking.from} → ${booking.to}\n📅 Date: ${formatDate(booking.date)}\n🕐 Heure: ${booking.time}\n👤 Conducteur: ${booking.driver}\n🎫 Référence: ${booking.bookingId}\n💰 Prix: ${booking.totalPrice.toLocaleString()} F CFA\n\nÀ bientôt !`;
    
    const emailUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(emailUrl);
  });

  // Suivi du trajet
  trackTripBtn.addEventListener('click', () => {
    window.location.hash = `#/tracking/${booking.tripId}`;
  });

  // Nouvelle recherche
  newSearchBtn.addEventListener('click', () => {
    window.location.hash = '#/search';
  });

  // Voir les réservations
  viewBookingsBtn.addEventListener('click', () => {
    showNotification('Fonctionnalité bientôt disponible', 'info');
  });

  // Animation d'entrée pour les éléments
  const elements = container.querySelectorAll('.bg-white, .bg-blue-50');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });
}