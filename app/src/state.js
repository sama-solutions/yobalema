// État global de l'application avec fonctionnalités avancées
export const state = {
  search: null,
  selectedTrip: null,
  searchResults: [],
  lastBooking: null,
  user: null,
  notifications: [],
  isOnline: navigator.onLine || true,
};

// Gestion de la recherche
export function setSearch(searchParams) {
  state.search = {
    ...searchParams,
    timestamp: new Date().toISOString()
  };
  console.log('Search updated:', state.search);
}

export function getSearch() {
  return state.search;
}

// Gestion des résultats de recherche
export function setResults(results) {
  state.searchResults = results;
  console.log('Results updated:', results.length, 'trips found');
}

export function getResults() {
  return state.searchResults;
}

// Gestion du trajet sélectionné
export function selectTrip(trip) {
  state.selectedTrip = trip;
  console.log('Trip selected:', trip?.id || 'none');
}

export function getSelectedTrip() {
  return state.selectedTrip;
}

// Gestion des réservations
export function setLastBooking(booking) {
  state.lastBooking = booking;
  console.log('Booking saved:', booking?.bookingId || 'none');
}

export function getLastBooking() {
  return state.lastBooking;
}

// Gestion de l'utilisateur
export function setUser(user) {
  state.user = user;
  console.log('User updated:', user?.name || 'anonymous');
}

export function getUser() {
  return state.user;
}

// Gestion des notifications
export function addNotification(notification) {
  state.notifications.unshift({
    ...notification,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    read: false
  });
  
  // Garder seulement les 50 dernières notifications
  if (state.notifications.length > 50) {
    state.notifications = state.notifications.slice(0, 50);
  }
  
  console.log('Notification added:', notification.type);
}

export function markNotificationAsRead(notificationId) {
  const notification = state.notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
  }
}

export function getNotifications() {
  return state.notifications;
}

export function getUnreadNotificationsCount() {
  return state.notifications.filter(n => !n.read).length;
}

// Gestion du statut en ligne/hors ligne
export function setOnlineStatus(isOnline) {
  const wasOnline = state.isOnline;
  state.isOnline = isOnline;
  
  if (!wasOnline && isOnline) {
    console.log('App is back online');
    // Déclencher la synchronisation des données en attente
    triggerSync();
  } else if (wasOnline && !isOnline) {
    console.log('App is now offline');
  }
}

export function isOnline() {
  return state.isOnline;
}

// Synchronisation des données
function triggerSync() {
  // Ici on pourrait déclencher la synchronisation des données en attente
  // Par exemple, envoyer les réservations qui n'ont pas pu être envoyées
  console.log('Triggering data sync...');
}

// Réinitialisation de l'état
export function resetState() {
  state.search = null;
  state.selectedTrip = null;
  state.searchResults = [];
  state.lastBooking = null;
  state.notifications = [];
  console.log('State reset');
}

// Utilitaires pour le debugging
export function getStateSnapshot() {
  return {
    search: state.search,
    selectedTrip: state.selectedTrip ? { id: state.selectedTrip.id, from: state.selectedTrip.from, to: state.selectedTrip.to } : null,
    searchResultsCount: state.searchResults.length,
    lastBooking: state.lastBooking ? { id: state.lastBooking.bookingId, status: state.lastBooking.status } : null,
    user: state.user ? { name: state.user.name } : null,
    notificationsCount: state.notifications.length,
    unreadNotifications: getUnreadNotificationsCount(),
    isOnline: state.isOnline
  };
}

// Écouter les changements de statut en ligne/hors ligne
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => setOnlineStatus(true));
  window.addEventListener('offline', () => setOnlineStatus(false));
}