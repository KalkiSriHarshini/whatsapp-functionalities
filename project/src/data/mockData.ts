import { Chat, Contact, Message, User } from '../types';

export const currentUser: User = {
  wa_id: 'current_user',
  name: 'You',
  avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
  status: 'Hey there! I am using WhatsApp.',
  isOnline: true
};

export const mockContacts: Contact[] = [
  {
    wa_id: '919876543210',
    name: 'John Doe',
    phone: '+91 98765 43210',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: true,
    status: 'Available',
    isTyping: false
  },
  {
    wa_id: '919876543211',
    name: 'Jane Smith',
    phone: '+91 98765 43211',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: false,
    lastSeen: '2025-01-27T10:30:00Z',
    status: 'Busy',
    isTyping: false
  },
  {
    wa_id: '919876543212',
    name: 'Mike Johnson',
    phone: '+91 98765 43212',
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: false,
    lastSeen: '2025-01-26T15:45:00Z',
    status: 'At work',
    isTyping: false
  },
  {
    wa_id: '919876543213',
    name: 'Sarah Wilson',
    phone: '+91 98765 43213',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: true,
    status: 'Available',
    isTyping: false
  },
  {
    wa_id: '919876543214',
    name: 'Alex Brown',
    phone: '+91 98765 43214',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: false,
    lastSeen: '2025-01-25T09:15:00Z',
    status: 'In a meeting',
    isTyping: false
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    wa_id: '919876543210',
    text: 'Hey! How are you doing today?',
    timestamp: Date.now() - 3600000,
    type: 'incoming',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '2',
    wa_id: '919876543210',
    text: 'I\'m doing great, thanks for asking! Just finished a big project at work.',
    timestamp: Date.now() - 3500000,
    type: 'outgoing',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '3',
    wa_id: '919876543210',
    text: 'That sounds amazing! What kind of project was it?',
    timestamp: Date.now() - 3400000,
    type: 'incoming',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '4',
    wa_id: '919876543210',
    text: 'It was a WhatsApp Web clone using React and TypeScript. Pretty challenging but fun! 🚀',
    timestamp: Date.now() - 3300000,
    type: 'outgoing',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '5',
    wa_id: '919876543211',
    text: 'Hi there! Hope you\'re having a wonderful day 😊',
    timestamp: Date.now() - 7200000,
    type: 'incoming',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '6',
    wa_id: '919876543211',
    text: 'Thank you! You too! Any plans for the weekend?',
    timestamp: Date.now() - 7100000,
    type: 'outgoing',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '7',
    wa_id: '919876543212',
    text: 'Hey, can we discuss the project requirements tomorrow?',
    timestamp: Date.now() - 86400000,
    type: 'incoming',
    status: 'delivered',
    messageType: 'text'
  },
  {
    id: '8',
    wa_id: '919876543212',
    text: 'Sure thing! I\'ll be available after 10 AM.',
    timestamp: Date.now() - 86300000,
    type: 'outgoing',
    status: 'delivered',
    messageType: 'text'
  },
  {
    id: '9',
    wa_id: '919876543213',
    text: 'The presentation went really well today!',
    timestamp: Date.now() - 1800000,
    type: 'incoming',
    status: 'read',
    messageType: 'text'
  },
  {
    id: '10',
    wa_id: '919876543213',
    text: 'That\'s fantastic news! I knew you\'d nail it 🎉',
    timestamp: Date.now() - 1700000,
    type: 'outgoing',
    status: 'sent',
    messageType: 'text'
  }
];

export const createMockChats = (): Chat[] => {
  return mockContacts.map(contact => {
    const contactMessages = mockMessages.filter(msg => msg.wa_id === contact.wa_id);
    const lastMessage = contactMessages[contactMessages.length - 1];
    const unreadCount = contactMessages.filter(msg => 
      msg.type === 'incoming' && msg.status !== 'read'
    ).length;

    return {
      contact,
      messages: contactMessages,
      lastMessage,
      unreadCount,
      isPinned: Math.random() > 0.8,
      isMuted: Math.random() > 0.9,
      isArchived: false
    };
  }).sort((a, b) => {
    // Pinned chats first
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    
    // Then by last message timestamp
    const aTime = a.lastMessage?.timestamp || 0;
    const bTime = b.lastMessage?.timestamp || 0;
    return bTime - aTime;
  });
};