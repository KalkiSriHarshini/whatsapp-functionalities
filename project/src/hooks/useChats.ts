import { useState, useEffect } from 'react';
import { Chat, Message, User } from '../types';
import { createMockChats, mockMessages, currentUser as initialUser } from '../data/mockData';

export const useChats = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [currentUser, setCurrentUser] = useState<User>(initialUser);

  useEffect(() => {
    setChats(createMockChats());
  }, []);

  // Simulate typing indicator
  useEffect(() => {
    const interval = setInterval(() => {
      setChats(prevChats => 
        prevChats.map(chat => ({
          ...chat,
          contact: {
            ...chat.contact,
            isTyping: Math.random() > 0.95 && chat.contact.isOnline
          }
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const sendMessage = (wa_id: string, text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      wa_id,
      text,
      timestamp: Date.now(),
      type: 'outgoing',
      status: 'sent',
      messageType: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    
    // Update chats with new message
    setChats(prevChats => {
      const updatedChats = prevChats.map(chat => {
        if (chat.contact.wa_id === wa_id) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: newMessage
          };
        }
        return chat;
      });

      // Sort chats by pinned status and last message timestamp
      return updatedChats.sort((a, b) => {
        // Pinned chats first
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        
        // Then by last message timestamp
        const aTime = a.lastMessage?.timestamp || 0;
        const bTime = b.lastMessage?.timestamp || 0;
        return bTime - aTime;
      });
    });

    // Simulate status updates
    setTimeout(() => {
      updateMessageStatus(newMessage.id, 'delivered');
    }, 1000);

    setTimeout(() => {
      updateMessageStatus(newMessage.id, 'read');
    }, 3000);

    // Simulate auto-reply for demo purposes
    setTimeout(() => {
      simulateIncomingMessage(wa_id);
    }, 2000 + Math.random() * 3000);
  };

  const simulateIncomingMessage = (wa_id: string) => {
    const responses = [
      "Thanks for your message! 😊",
      "Got it, will get back to you soon.",
      "That sounds great!",
      "Let me think about it.",
      "Sure, no problem!",
      "I'll check and let you know.",
      "Awesome! 🎉",
      "Interesting point!",
      "I agree with you.",
      "Thanks for sharing!"
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    const incomingMessage: Message = {
      id: (Date.now() + Math.random()).toString(),
      wa_id,
      text: randomResponse,
      timestamp: Date.now(),
      type: 'incoming',
      status: 'read',
      messageType: 'text'
    };

    setMessages(prev => [...prev, incomingMessage]);
    
    setChats(prevChats => {
      const updatedChats = prevChats.map(chat => {
        if (chat.contact.wa_id === wa_id) {
          return {
            ...chat,
            messages: [...chat.messages, incomingMessage],
            lastMessage: incomingMessage,
            unreadCount: chat.unreadCount + 1
          };
        }
        return chat;
      });

      return updatedChats.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        
        const aTime = a.lastMessage?.timestamp || 0;
        const bTime = b.lastMessage?.timestamp || 0;
        return bTime - aTime;
      });
    });
  };

  const updateMessageStatus = (messageId: string, status: 'sent' | 'delivered' | 'read') => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId ? { ...msg, status } : msg
      )
    );

    setChats(prevChats => 
      prevChats.map(chat => ({
        ...chat,
        messages: chat.messages.map(msg => 
          msg.id === messageId ? { ...msg, status } : msg
        ),
        lastMessage: chat.lastMessage?.id === messageId 
          ? { ...chat.lastMessage, status }
          : chat.lastMessage
      }))
    );
  };

  const updateMessage = (messageId: string, updates: Partial<Message>) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId ? { ...msg, ...updates } : msg
      )
    );

    setChats(prevChats => 
      prevChats.map(chat => ({
        ...chat,
        messages: chat.messages.map(msg => 
          msg.id === messageId ? { ...msg, ...updates } : msg
        )
      }))
    );
  };

  const updateUser = (updates: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
  };

  const markChatAsRead = (wa_id: string) => {
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.contact.wa_id === wa_id 
          ? { ...chat, unreadCount: 0 }
          : chat
      )
    );
  };

  return { 
    chats, 
    sendMessage, 
    updateMessage, 
    currentUser, 
    updateUser, 
    markChatAsRead 
  };
};