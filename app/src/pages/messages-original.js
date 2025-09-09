// Page de messagerie
export function mountMessages(root, params = {}) {
  const container = document.createElement('div');
  container.className = 'min-h-screen flex flex-col bg-gray-50';

  const chatId = params.chatId || null;

  if (chatId) {
    // Vue de chat individuel
    renderChatView(container, chatId);
  } else {
    // Vue liste des conversations
    renderConversationsList(container);
  }

  root.appendChild(container);
}

function renderConversationsList(container) {
  // Données simulées des conversations
  const conversations = [
    {
      id: '1',
      participant: {
        name: 'Moussa Diop',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        online: true
      },
      lastMessage: {
        text: 'Parfait, je serai là à 8h30 précises !',
        time: '14:32',
        unread: false,
        sender: 'other'
      },
      trip: {
        route: 'Dakar → Thiès',
        date: 'Aujourd\'hui'
      }
    },
    {
      id: '2',
      participant: {
        name: 'Awa Ndiaye',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
        online: false
      },
      lastMessage: {
        text: 'Merci pour le trajet, très agréable !',
        time: 'Hier',
        unread: false,
        sender: 'me'
      },
      trip: {
        route: 'Dakar → Thiès',
        date: 'Hier'
      }
    },
    {
      id: '3',
      participant: {
        name: 'Ibrahima Fall',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
        online: true
      },
      lastMessage: {
        text: 'Salut ! Je confirme pour demain 14h',
        time: '09:15',
        unread: true,
        sender: 'other'
      },
      trip: {
        route: 'Dakar → Saint-Louis',
        date: 'Demain'
      }
    }
  ];

  container.innerHTML = `
    <header class="bg-white shadow-sm sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center justify-between">
        <button id="back-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <h1 class="text-lg font-bold text-gray-800">Messages</h1>
        <button id="new-message" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow p-4">
      <div class="max-w-md mx-auto space-y-2">
        ${conversations.map(conv => `
          <div class="conversation-item bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow" data-chat-id="${conv.id}">
            <div class="flex items-start space-x-3">
              <div class="relative">
                <img src="${conv.participant.avatar}" alt="${conv.participant.name}" class="w-12 h-12 rounded-full">
                ${conv.participant.online ? '<div class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>' : ''}
              </div>
              
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-1">
                  <h3 class="font-semibold text-gray-900 truncate">${conv.participant.name}</h3>
                  <span class="text-xs text-gray-500">${conv.lastMessage.time}</span>
                </div>
                
                <p class="text-sm text-gray-600 mb-1 truncate">
                  ${conv.lastMessage.sender === 'me' ? 'Vous: ' : ''}${conv.lastMessage.text}
                </p>
                
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500">${conv.trip.route} • ${conv.trip.date}</span>
                  ${conv.lastMessage.unread ? '<div class="w-2 h-2 bg-primary rounded-full"></div>' : ''}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
        
        ${conversations.length === 0 ? `
          <div class="text-center py-12">
            <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"></path>
            </svg>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Aucun message</h3>
            <p class="text-gray-600">Vos conversations apparaîtront ici</p>
          </div>
        ` : ''}
      </div>
    </main>

    <!-- Notifications -->
    <div id="notifications" class="fixed top-4 right-4 z-50 space-y-2"></div>
  `;

  initializeConversationsFeatures(container);
}

function renderChatView(container, chatId) {
  // Données simulées du chat
  const chatData = {
    participant: {
      name: 'Moussa Diop',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      online: true
    },
    trip: {
      route: 'Dakar → Thiès',
      date: 'Aujourd\'hui 8h30'
    },
    messages: [
      {
        id: '1',
        text: 'Salut ! Je confirme pour le trajet de demain',
        time: '14:20',
        sender: 'other',
        status: 'read'
      },
      {
        id: '2',
        text: 'Parfait ! À quelle heure exactement ?',
        time: '14:25',
        sender: 'me',
        status: 'read'
      },
      {
        id: '3',
        text: 'Je passe te prendre à 8h30 précises',
        time: '14:30',
        sender: 'other',
        status: 'read'
      },
      {
        id: '4',
        text: 'Parfait, je serai prêt ! Merci',
        time: '14:32',
        sender: 'me',
        status: 'delivered'
      }
    ]
  };

  container.innerHTML = `
    <header class="bg-white shadow-sm sticky top-0 z-10 p-4">
      <div class="max-w-md mx-auto flex items-center space-x-3">
        <button id="back-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        
        <div class="relative">
          <img src="${chatData.participant.avatar}" alt="${chatData.participant.name}" class="w-10 h-10 rounded-full">
          ${chatData.participant.online ? '<div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>' : ''}
        </div>
        
        <div class="flex-1">
          <h2 class="font-semibold text-gray-900">${chatData.participant.name}</h2>
          <p class="text-sm text-gray-600">${chatData.trip.route} • ${chatData.trip.date}</p>
        </div>
        
        <button id="call-btn" class="p-2 text-gray-600 hover:text-primary transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main class="flex-grow flex flex-col">
      <!-- Messages -->
      <div id="messages-container" class="flex-grow p-4 overflow-y-auto">
        <div class="max-w-md mx-auto space-y-4">
          ${chatData.messages.map(message => `
            <div class="flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}">
              <div class="max-w-xs lg:max-w-md">
                <div class="px-4 py-2 rounded-2xl ${
                  message.sender === 'me' 
                    ? 'bg-primary text-white' 
                    : 'bg-white text-gray-900 shadow-sm'
                }">
                  <p class="text-sm">${message.text}</p>
                </div>
                <div class="flex items-center ${message.sender === 'me' ? 'justify-end' : 'justify-start'} mt-1 space-x-1">
                  <span class="text-xs text-gray-500">${message.time}</span>
                  ${message.sender === 'me' ? `
                    <svg class="w-3 h-3 ${message.status === 'read' ? 'text-blue-500' : 'text-gray-400'}" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                  ` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Zone de saisie -->
      <div class="bg-white border-t p-4">
        <div class="max-w-md mx-auto">
          <div class="flex items-center space-x-2">
            <button id="attach-btn" class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path>
              </svg>
            </button>
            
            <div class="flex-1 relative">
              <input 
                id="message-input" 
                type="text" 
                placeholder="Tapez votre message..."
                class="w-full border border-gray-300 rounded-full py-2 px-4 pr-10 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button id="emoji-btn" class="absolute right-3 top-2 text-gray-400 hover:text-gray-600 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </button>
            </div>
            
            <button id="send-btn" class="p-2 bg-primary text-white rounded-full hover:bg-orange-600 transition-colors disabled:opacity-50" disabled>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Notifications -->
    <div id="notifications" class="fixed top-4 right-4 z-50 space-y-2"></div>
  `;

  initializeChatFeatures(container, chatData);
}

function initializeConversationsFeatures(container) {
  const backBtn = container.querySelector('#back-btn');
  const newMessageBtn = container.querySelector('#new-message');
  const conversationItems = container.querySelectorAll('.conversation-item');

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

  // Navigation
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/search';
  });

  newMessageBtn.addEventListener('click', () => {
    showNotification('Nouveau message bientôt disponible', 'info');
  });

  // Clic sur les conversations
  conversationItems.forEach(item => {
    item.addEventListener('click', () => {
      const chatId = item.dataset.chatId;
      window.location.hash = `#/messages/${chatId}`;
    });
  });
}

function initializeChatFeatures(container, chatData) {
  const backBtn = container.querySelector('#back-btn');
  const callBtn = container.querySelector('#call-btn');
  const attachBtn = container.querySelector('#attach-btn');
  const emojiBtn = container.querySelector('#emoji-btn');
  const messageInput = container.querySelector('#message-input');
  const sendBtn = container.querySelector('#send-btn');
  const messagesContainer = container.querySelector('#messages-container');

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

  // Navigation
  backBtn.addEventListener('click', () => {
    window.location.hash = '#/messages';
  });

  callBtn.addEventListener('click', () => {
    showNotification(`Appel vers ${chatData.participant.name}`, 'info');
  });

  // Gestion de la saisie
  messageInput.addEventListener('input', () => {
    const hasText = messageInput.value.trim().length > 0;
    sendBtn.disabled = !hasText;
  });

  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !sendBtn.disabled) {
      sendMessage();
    }
  });

  sendBtn.addEventListener('click', sendMessage);

  function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;

    // Ajouter le message à l'interface
    const messageElement = document.createElement('div');
    messageElement.className = 'flex justify-end';
    messageElement.innerHTML = `
      <div class="max-w-xs lg:max-w-md">
        <div class="px-4 py-2 rounded-2xl bg-primary text-white">
          <p class="text-sm">${text}</p>
        </div>
        <div class="flex items-center justify-end mt-1 space-x-1">
          <span class="text-xs text-gray-500">${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
          <svg class="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>
    `;

    const messagesArea = messagesContainer.querySelector('.space-y-4');
    messagesArea.appendChild(messageElement);

    // Vider le champ de saisie
    messageInput.value = '';
    sendBtn.disabled = true;

    // Faire défiler vers le bas
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simuler une réponse automatique
    setTimeout(() => {
      const responseElement = document.createElement('div');
      responseElement.className = 'flex justify-start';
      responseElement.innerHTML = `
        <div class="max-w-xs lg:max-w-md">
          <div class="px-4 py-2 rounded-2xl bg-white text-gray-900 shadow-sm">
            <p class="text-sm">Message reçu ! 👍</p>
          </div>
          <div class="flex items-center justify-start mt-1 space-x-1">
            <span class="text-xs text-gray-500">${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      `;
      
      messagesArea.appendChild(responseElement);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
  }

  // Autres boutons
  attachBtn.addEventListener('click', () => {
    showNotification('Pièces jointes bientôt disponibles', 'info');
  });

  emojiBtn.addEventListener('click', () => {
    showNotification('Émojis bientôt disponibles', 'info');
  });

  // Auto-scroll vers le bas
  setTimeout(() => {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 100);
}