// Service API simulé pour Yobaléma
// Simule les appels à un backend réel avec des données réalistes

// Base de données simulée
const MOCK_USERS = [
  {
    id: 1,
    name: 'Moussa Diop',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    rating: 4.9,
    reviews: 112,
    verified: true,
    joinDate: '2022-03-15',
    bio: 'Professionnel du marketing, je fais le trajet Dakar-Thiès tous les jours pour le travail.',
    vehicle: {
      make: 'Peugeot',
      model: '308',
      color: 'Grise',
      year: 2019,
      photo: 'https://images.unsplash.com/photo-1549399736-8e3c8b8b8b8b?w=300&h=200&fit=crop'
    }
  },
  {
    id: 2,
    name: 'Awa Ndiaye',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    rating: 4.8,
    reviews: 98,
    verified: true,
    joinDate: '2021-11-20',
    bio: 'Enseignante passionnée, je partage mes trajets pour réduire les coûts et protéger l\'environnement.',
    vehicle: {
      make: 'Toyota',
      model: 'Corolla',
      color: 'Blanche',
      year: 2020,
      photo: 'https://images.unsplash.com/photo-1549399736-8e3c8b8b8b8b?w=300&h=200&fit=crop'
    }
  },
  {
    id: 3,
    name: 'Ibrahima Fall',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    rating: 4.7,
    reviews: 156,
    verified: true,
    joinDate: '2020-08-10',
    bio: 'Entrepreneur dans le digital, toujours en déplacement entre Dakar et les régions.',
    vehicle: {
      make: 'Hyundai',
      model: 'Accent',
      color: 'Noire',
      year: 2021,
      photo: 'https://images.unsplash.com/photo-1549399736-8e3c8b8b8b8b?w=300&h=200&fit=crop'
    }
  }
];

const MOCK_CITIES = [
  { name: 'Dakar', coords: [14.6937, -17.4441], region: 'Dakar' },
  { name: 'Thiès', coords: [14.7911, -16.9260], region: 'Thiès' },
  { name: 'Saint-Louis', coords: [16.0200, -16.4889], region: 'Saint-Louis' },
  { name: 'Kaolack', coords: [14.1500, -16.0833], region: 'Kaolack' },
  { name: 'Ziguinchor', coords: [12.5833, -16.2667], region: 'Ziguinchor' },
  { name: 'Mbour', coords: [14.4167, -16.9667], region: 'Thiès' },
  { name: 'Touba', coords: [14.8500, -15.8833], region: 'Diourbel' },
  { name: 'Rufisque', coords: [14.7167, -17.2667], region: 'Dakar' }
];

const MOCK_TRIPS = [
  {
    id: 1,
    driverId: 1,
    from: 'Dakar',
    to: 'Thiès',
    fromCoords: [14.6937, -17.4441],
    toCoords: [14.7911, -16.9260],
    date: '2025-01-10',
    startTime: '08:30',
    endTime: '09:45',
    duration: '1h 15min',
    price: 2500,
    totalSeats: 4,
    availableSeats: 2,
    status: 'active',
    amenities: ['wifi', 'music', 'ac'],
    pickupPoints: [
      { name: 'Place de l\'Indépendance', coords: [14.6928, -17.4467] },
      { name: 'Université Cheikh Anta Diop', coords: [14.6896, -17.4735] }
    ]
  },
  {
    id: 2,
    driverId: 2,
    from: 'Dakar',
    to: 'Thiès',
    fromCoords: [14.6937, -17.4441],
    toCoords: [14.7911, -16.9260],
    date: '2025-01-10',
    startTime: '10:10',
    endTime: '11:25',
    duration: '1h 15min',
    price: 3000,
    totalSeats: 4,
    availableSeats: 1,
    status: 'active',
    amenities: ['music', 'ac'],
    pickupPoints: [
      { name: 'Gare Routière Pompiers', coords: [14.6892, -17.4656] }
    ]
  },
  {
    id: 3,
    driverId: 3,
    from: 'Dakar',
    to: 'Saint-Louis',
    fromCoords: [14.6937, -17.4441],
    toCoords: [16.0200, -16.4889],
    date: '2025-01-10',
    startTime: '14:00',
    endTime: '17:30',
    duration: '3h 30min',
    price: 8000,
    totalSeats: 4,
    availableSeats: 3,
    status: 'active',
    amenities: ['wifi', 'music', 'ac', 'phone_charger'],
    pickupPoints: [
      { name: 'Terminus Liberté 6', coords: [14.7167, -17.4677] }
    ]
  }
];

const MOCK_REVIEWS = [
  {
    id: 1,
    tripId: 1,
    reviewerId: 4,
    reviewerName: 'Fatou Sall',
    rating: 5,
    comment: 'Excellent conducteur, très ponctuel et voiture très propre. Je recommande !',
    date: '2024-12-15'
  },
  {
    id: 2,
    tripId: 1,
    reviewerId: 5,
    reviewerName: 'Mamadou Ba',
    rating: 5,
    comment: 'Trajet très agréable, Moussa est très sympa et conduit prudemment.',
    date: '2024-12-10'
  },
  {
    id: 3,
    tripId: 2,
    reviewerId: 6,
    reviewerName: 'Aminata Diallo',
    rating: 4,
    comment: 'Bonne expérience, Awa est très accueillante. Petit retard au départ mais rien de grave.',
    date: '2024-12-08'
  }
];

// Simulation de délais réseau
function delay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// API simulée
export const api = {
  // Recherche de trajets
  async searchTrips({ from, to, date, passengers = 1 }) {
    await delay(800); // Simule le temps de recherche
    
    let results = MOCK_TRIPS.filter(trip => {
      const matchFrom = !from || trip.from.toLowerCase().includes(from.toLowerCase());
      const matchTo = !to || trip.to.toLowerCase().includes(to.toLowerCase());
      const matchDate = !date || trip.date === date;
      const hasSeats = trip.availableSeats >= passengers;
      
      return matchFrom && matchTo && matchDate && hasSeats;
    });

    // Enrichir avec les données du conducteur
    results = results.map(trip => ({
      ...trip,
      driver: MOCK_USERS.find(user => user.id === trip.driverId)
    }));

    return {
      success: true,
      data: results,
      total: results.length
    };
  },

  // Détails d'un trajet
  async getTripDetails(tripId) {
    await delay(300);
    
    const trip = MOCK_TRIPS.find(t => t.id === parseInt(tripId));
    if (!trip) {
      return { success: false, error: 'Trajet non trouvé' };
    }

    const driver = MOCK_USERS.find(user => user.id === trip.driverId);
    const reviews = MOCK_REVIEWS.filter(r => r.tripId === trip.id);

    return {
      success: true,
      data: {
        ...trip,
        driver,
        reviews
      }
    };
  },

  // Réservation d'un trajet
  async bookTrip(tripId, passengerInfo) {
    await delay(1200); // Simule le traitement du paiement
    
    const trip = MOCK_TRIPS.find(t => t.id === parseInt(tripId));
    if (!trip) {
      return { success: false, error: 'Trajet non trouvé' };
    }

    if (trip.availableSeats < passengerInfo.passengers) {
      return { success: false, error: 'Pas assez de places disponibles' };
    }

    // Simule la réduction des places disponibles
    trip.availableSeats -= passengerInfo.passengers;

    return {
      success: true,
      data: {
        bookingId: `BK${Date.now()}`,
        trip,
        passenger: passengerInfo,
        totalPrice: trip.price * passengerInfo.passengers,
        status: 'confirmed'
      }
    };
  },

  // Autocomplétion des villes
  async searchCities(query) {
    await delay(200);
    
    if (!query || query.length < 2) {
      return { success: true, data: MOCK_CITIES.slice(0, 5) };
    }

    const results = MOCK_CITIES.filter(city => 
      city.name.toLowerCase().includes(query.toLowerCase())
    );

    return { success: true, data: results };
  },

  // Trajets populaires
  async getPopularRoutes() {
    await delay(300);
    
    return {
      success: true,
      data: [
        { from: 'Dakar', to: 'Thiès', frequency: 45, avgPrice: 2750 },
        { from: 'Dakar', to: 'Saint-Louis', frequency: 23, avgPrice: 8500 },
        { from: 'Dakar', to: 'Kaolack', frequency: 18, avgPrice: 5000 },
        { from: 'Thiès', to: 'Mbour', frequency: 12, avgPrice: 1500 }
      ]
    };
  },

  // Notifications utilisateur
  async getNotifications() {
    await delay(200);
    
    return {
      success: true,
      data: [
        {
          id: 1,
          type: 'booking_confirmed',
          title: 'Réservation confirmée',
          message: 'Votre réservation pour Dakar → Thiès est confirmée',
          date: new Date().toISOString(),
          read: false
        },
        {
          id: 2,
          type: 'trip_reminder',
          title: 'Rappel de trajet',
          message: 'Votre trajet commence dans 2 heures',
          date: new Date(Date.now() - 3600000).toISOString(),
          read: true
        }
      ]
    };
  }
};

// Utilitaires
export const utils = {
  // Calcul de distance approximative
  calculateDistance(coords1, coords2) {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (coords2[0] - coords1[0]) * Math.PI / 180;
    const dLon = (coords2[1] - coords1[1]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(coords1[0] * Math.PI / 180) * Math.cos(coords2[0] * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c);
  },

  // Formatage des prix
  formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' F CFA';
  },

  // Formatage des dates
  formatDate(dateString) {
    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(dateString));
  }
};