import React from 'react';
import { Pin, VolumeX } from 'lucide-react';
import { Chat } from '../types';
import { formatTimestamp } from '../utils/dateUtils';
import { StatusIndicator } from './StatusIndicator';

interface ChatItemProps {
  chat: Chat;
  isSelected: boolean;
  onSelect: () => void;
}

export const ChatItem: React.FC<ChatItemProps> = ({ chat, isSelected, onSelect }) => {
  const { contact, lastMessage, unreadCount, isPinned, isMuted } = chat;

  return (
    <div
      onClick={onSelect}
      className={`flex items-center p-4 cursor-pointer transition-colors relative ${
        isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'
      }`}
    >
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
      )}

      <div className="relative mr-3">
        <img
          src={contact.avatar || `https://ui-avatars.com/api/?name=${contact.name}&background=25D366&color=fff`}
          alt={contact.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        {contact.isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center space-x-2 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
            {isPinned && <Pin className="w-3 h-3 text-gray-500 flex-shrink-0" />}
            {isMuted && <VolumeX className="w-3 h-3 text-gray-500 flex-shrink-0" />}
          </div>
          {lastMessage && (
            <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
              {formatTimestamp(lastMessage.timestamp, 'time')}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 min-w-0">
            {lastMessage && lastMessage.type === 'outgoing' && (
              <StatusIndicator status={lastMessage.status} size="sm" />
            )}
            {contact.isTyping ? (
              <p className="text-sm text-green-600 italic">typing...</p>
            ) : (
              <p className="text-sm text-gray-600 truncate">
                {lastMessage?.isForwarded && '↪ '}
                {lastMessage?.text || 'No messages yet'}
              </p>
            )}
          </div>
          
          {unreadCount > 0 && (
            <div className={`text-white text-xs rounded-full w-5 h-5 flex items-center justify-center ml-2 flex-shrink-0 ${
              isMuted ? 'bg-gray-400' : 'bg-green-500'
            }`}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};