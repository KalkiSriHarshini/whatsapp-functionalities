import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Smile, Paperclip, Mic, Search, Star } from 'lucide-react';
import { Chat, Message } from '../types';
import { MessageBubble } from './MessageBubble';
import { formatTimestamp } from '../utils/dateUtils';
import { EmojiPicker } from './EmojiPicker';
import { ContactInfo } from './ContactInfo';

interface ChatWindowProps {
  chat: Chat;
  onBack: () => void;
  onSendMessage: (chatId: string, text: string) => void;
  onUpdateMessage: (messageId: string, updates: Partial<Message>) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  chat, 
  onBack, 
  onSendMessage, 
  onUpdateMessage 
}) => {
  const [message, setMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(chat.contact.wa_id, message.trim());
      setMessage('');
      setReplyTo(null);
      inputRef.current?.focus();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage(prev => prev + emoji);
    setShowEmoji(false);
    inputRef.current?.focus();
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
  };

  const getLastSeenText = () => {
    if (chat.contact.isTyping) return 'typing...';
    if (chat.contact.isOnline) return 'online';
    if (chat.contact.lastSeen) {
      return `last seen ${formatTimestamp(new Date(chat.contact.lastSeen).getTime(), 'relative')}`;
    }
    return 'offline';
  };

  const handleReply = (message: Message) => {
    setReplyTo(message);
    inputRef.current?.focus();
  };

  const handleForward = (message: Message) => {
    // Forward message logic
    console.log('Forward message:', message);
  };

  const handleStar = (message: Message) => {
    onUpdateMessage(message.id, { ...message });
  };

  const handleDelete = (messageId: string) => {
    // Delete message logic
    console.log('Delete message:', messageId);
  };

  if (showContactInfo) {
    return (
      <div className="flex flex-col h-full bg-gray-50">
        <ContactInfo
          contact={chat.contact}
          onBack={() => setShowContactInfo(false)}
        />
      </div>
    );
  }

  // Group messages by date
  const groupedMessages = chat.messages.reduce((groups, message) => {
    const date = new Date(message.timestamp).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {} as Record<string, Message[]>);

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center">
        <button
          onClick={onBack}
          className="md:hidden mr-3 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <div 
          className="flex items-center flex-1 min-w-0 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2"
          onClick={() => setShowContactInfo(true)}
        >
          <div className="relative mr-3">
            <img
              src={chat.contact.avatar || `https://ui-avatars.com/api/?name=${chat.contact.name}&background=25D366&color=fff`}
              alt={chat.contact.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            {chat.contact.isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          
          <div className="min-w-0">
            <h2 className="font-medium text-gray-900 truncate">{chat.contact.name}</h2>
            <p className={`text-sm truncate ${
              chat.contact.isTyping ? 'text-green-600' : 'text-gray-500'
            }`}>
              {getLastSeenText()}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Phone className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Video className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-chat-pattern">
        {Object.entries(groupedMessages).map(([date, messages]) => (
          <div key={date}>
            {/* Date separator */}
            <div className="flex justify-center mb-4">
              <div className="bg-white px-3 py-1 rounded-lg shadow-sm border border-gray-200">
                <span className="text-xs text-gray-600">
                  {formatTimestamp(new Date(date).getTime(), 'date')}
                </span>
              </div>
            </div>
            
            {/* Messages for this date */}
            <div className="space-y-2">
              {messages.map((msg) => (
                <MessageBubble 
                  key={msg.id} 
                  message={msg}
                  onReply={handleReply}
                  onForward={handleForward}
                  onStar={handleStar}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Reply Preview */}
      {replyTo && (
        <div className="bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-green-600">
                {replyTo.type === 'outgoing' ? 'You' : chat.contact.name}
              </p>
              <p className="text-sm text-gray-600 truncate">{replyTo.text}</p>
            </div>
            <button
              onClick={() => setReplyTo(null)}
              className="ml-2 text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSendMessage} className="flex items-end space-x-3">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowEmoji(!showEmoji)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Smile className="w-6 h-6 text-gray-500" />
              </button>
              
              {showEmoji && (
                <div className="absolute bottom-full left-0 mb-2">
                  <EmojiPicker onSelect={handleEmojiSelect} onClose={() => setShowEmoji(false)} />
                </div>
              )}
            </div>
            
            <button
              type="button"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Paperclip className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message"
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          
          {message.trim() ? (
            <button
              type="submit"
              className="p-2 bg-green-500 hover:bg-green-600 rounded-full transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleVoiceRecord}
              className={`p-2 rounded-full transition-colors ${
                isRecording 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              <Mic className="w-5 h-5" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
};