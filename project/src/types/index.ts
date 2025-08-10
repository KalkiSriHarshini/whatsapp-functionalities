export interface Contact {
  wa_id: string;
  name: string;
  phone: string;
  avatar?: string;
  lastSeen?: string;
  isOnline?: boolean;
  status?: string;
  isTyping?: boolean;
}

export interface Message {
  id: string;
  wa_id: string;
  text: string;
  timestamp: number;
  type: 'incoming' | 'outgoing';
  status: 'sent' | 'delivered' | 'read';
  meta_msg_id?: string;
  messageType: 'text' | 'image' | 'document' | 'audio' | 'video';
  mediaUrl?: string;
  fileName?: string;
  fileSize?: number;
  duration?: number;
  isForwarded?: boolean;
  replyTo?: string;
  reactions?: MessageReaction[];
}

export interface MessageReaction {
  emoji: string;
  wa_id: string;
  timestamp: number;
}

export interface Chat {
  contact: Contact;
  messages: Message[];
  lastMessage?: Message;
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isArchived?: boolean;
}

export interface User {
  wa_id: string;
  name: string;
  avatar?: string;
  status: string;
  isOnline: boolean;
}