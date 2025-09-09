// Service de notifications push
class PushNotificationService {
  constructor() {
    this.isSupported = 'serviceWorker' in navigator && 'PushManager' in window;
    this.permission = Notification.permission;
    this.subscription = null;
    this.vapidPublicKey = 'BEl62iUYgUivxIkv69yViEuiBIa40HI6YUTgDbKckBjFidUiBqU1JWLdjWJSWqJoyGGg-r2ztdQx_-ZG8rYAOUE'; // Clé VAPID publique simulée
  }

  // Vérifier le support des notifications
  isNotificationSupported() {
    return this.isSupported && 'Notification' in window;
  }

  // Demander la permission pour les notifications
  async requestPermission() {
    if (!this.isNotificationSupported()) {
      throw new Error('Les notifications ne sont pas supportées');
    }

    if (this.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    this.permission = permission;
    
    return permission === 'granted';
  }

  // S'abonner aux notifications push
  async subscribe() {
    if (!this.isSupported) {
      throw new Error('Service Worker ou Push Manager non supporté');
    }

    const hasPermission = await this.requestPermission();
    if (!hasPermission) {
      throw new Error('Permission refusée pour les notifications');
    }

    try {
      const registration = await navigator.serviceWorker.ready;
      
      this.subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(this.vapidPublicKey)
      });

      // Sauvegarder l'abonnement
      localStorage.setItem('yobalema_push_subscription', JSON.stringify(this.subscription));
      
      return this.subscription;
    } catch (error) {
      console.error('Erreur lors de l\'abonnement push:', error);
      throw error;
    }
  }

  // Se désabonner des notifications push
  async unsubscribe() {
    if (this.subscription) {
      await this.subscription.unsubscribe();
      this.subscription = null;
      localStorage.removeItem('yobalema_push_subscription');
    }
  }

  // Récupérer l'abonnement existant
  async getSubscription() {
    if (this.subscription) {
      return this.subscription;
    }

    // Vérifier dans le localStorage
    const savedSubscription = localStorage.getItem('yobalema_push_subscription');
    if (savedSubscription) {
      this.subscription = JSON.parse(savedSubscription);
      return this.subscription;
    }

    // Vérifier dans le service worker
    if (this.isSupported) {
      const registration = await navigator.serviceWorker.ready;
      this.subscription = await registration.pushManager.getSubscription();
      return this.subscription;
    }

    return null;
  }

  // Afficher une notification locale
  showLocalNotification(title, options = {}) {
    if (!this.isNotificationSupported()) {
      console.warn('Notifications non supportées');
      return;
    }

    if (this.permission !== 'granted') {
      console.warn('Permission non accordée pour les notifications');
      return;
    }

    const defaultOptions = {
      icon: '/app/public/icons/icon-192.png',
      badge: '/app/public/icons/icon-192.png',
      vibrate: [200, 100, 200],
      tag: 'yobalema-notification',
      renotify: true,
      requireInteraction: false,
      ...options
    };

    return new Notification(title, defaultOptions);
  }

  // Simuler l'envoi d'une notification push
  async simulatePushNotification(data) {
    // En production, ceci serait fait par le serveur
    const notification = this.showLocalNotification(data.title, {
      body: data.body,
      icon: data.icon || '/app/public/icons/icon-192.png',
      data: data.data || {},
      actions: data.actions || []
    });

    // Gérer les clics sur la notification
    if (notification) {
      notification.onclick = (event) => {
        event.preventDefault();
        window.focus();
        
        if (data.url) {
          window.location.hash = data.url;
        }
        
        notification.close();
      };
    }

    return notification;
  }

  // Notifications prédéfinies pour Yobaléma
  async notifyTripConfirmed(tripData) {
    return this.simulatePushNotification({
      title: '🎉 Trajet confirmé !',
      body: `Votre trajet ${tripData.from} → ${tripData.to} est confirmé pour ${tripData.date}`,
      url: '#/confirm',
      actions: [
        { action: 'view', title: 'Voir les détails' },
        { action: 'track', title: 'Suivre le trajet' }
      ]
    });
  }

  async notifyDriverArriving(driverName, eta) {
    return this.simulatePushNotification({
      title: '🚗 Votre conducteur arrive !',
      body: `${driverName} sera là dans ${eta} minutes`,
      url: '#/tracking',
      vibrate: [300, 100, 300, 100, 300],
      requireInteraction: true
    });
  }

  async notifyTripStarted(tripData) {
    return this.simulatePushNotification({
      title: '🛣️ Trajet commencé',
      body: `Direction ${tripData.to} - Bon voyage !`,
      url: '#/tracking'
    });
  }

  async notifyMessageReceived(senderName, message) {
    return this.simulatePushNotification({
      title: `💬 Message de ${senderName}`,
      body: message.length > 50 ? message.substring(0, 50) + '...' : message,
      url: '#/messages',
      tag: 'message-notification'
    });
  }

  async notifyTripCancelled(tripData, reason) {
    return this.simulatePushNotification({
      title: '❌ Trajet annulé',
      body: `Votre trajet ${tripData.from} → ${tripData.to} a été annulé. ${reason}`,
      url: '#/search',
      requireInteraction: true
    });
  }

  async notifyPaymentRequired(amount) {
    return this.simulatePushNotification({
      title: '💳 Paiement requis',
      body: `Veuillez régler ${amount} F CFA pour votre trajet`,
      url: '#/payment',
      requireInteraction: true
    });
  }

  // Programmer une notification
  scheduleNotification(delay, notificationData) {
    return setTimeout(() => {
      this.simulatePushNotification(notificationData);
    }, delay);
  }

  // Notifications de rappel
  scheduleReminderNotifications(tripData) {
    const tripTime = new Date(`${tripData.date}T${tripData.time}`);
    const now = new Date();

    // Rappel 1 heure avant
    const oneHourBefore = tripTime.getTime() - now.getTime() - (60 * 60 * 1000);
    if (oneHourBefore > 0) {
      this.scheduleNotification(oneHourBefore, {
        title: '⏰ Rappel de trajet',
        body: `Votre trajet ${tripData.from} → ${tripData.to} commence dans 1 heure`,
        url: '#/tracking'
      });
    }

    // Rappel 15 minutes avant
    const fifteenMinBefore = tripTime.getTime() - now.getTime() - (15 * 60 * 1000);
    if (fifteenMinBefore > 0) {
      this.scheduleNotification(fifteenMinBefore, {
        title: '🚨 Départ imminent !',
        body: `Votre trajet commence dans 15 minutes. Préparez-vous !`,
        url: '#/tracking',
        requireInteraction: true
      });
    }
  }

  // Utilitaire pour convertir la clé VAPID
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  // Obtenir le statut des notifications
  getStatus() {
    return {
      isSupported: this.isSupported,
      permission: this.permission,
      hasSubscription: !!this.subscription,
      isEnabled: this.permission === 'granted' && !!this.subscription
    };
  }
}

// Instance singleton
export const pushNotificationService = new PushNotificationService();

// Gestionnaire d'événements pour les notifications
export class NotificationEventHandler {
  constructor() {
    this.handlers = new Map();
  }

  // Enregistrer un gestionnaire d'événement
  on(event, handler) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event).add(handler);
  }

  // Supprimer un gestionnaire d'événement
  off(event, handler) {
    if (this.handlers.has(event)) {
      this.handlers.get(event).delete(handler);
    }
  }

  // Déclencher un événement
  emit(event, data) {
    if (this.handlers.has(event)) {
      this.handlers.get(event).forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Erreur dans le gestionnaire d'événement ${event}:`, error);
        }
      });
    }
  }
}

// Instance globale du gestionnaire d'événements
export const notificationEvents = new NotificationEventHandler();

// Initialisation automatique
if (typeof window !== 'undefined') {
  // Écouter les clics sur les notifications
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'notification-click') {
        notificationEvents.emit('notification-click', event.data);
      }
    });
  }
}