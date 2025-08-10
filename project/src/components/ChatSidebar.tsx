import React, { useState } from 'react';
import { Search, MoreVertical, MessageCircle, Archive, Settings, Users, Filter } from 'lucide-react';
import { Chat, User } from '../types';
import { ChatItem } from './ChatItem';
import { UserProfile } from './UserProfile';

interface ChatSidebarProps {
  chats: Chat[];
  selectedChat?: Chat;
  onSelectChat: (chat: Chat) => void;
  isCollapsed: boolean;
  currentUser: User;
  onUpdateUser: (user: Partial<User>) => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  chats,
  selectedChat,
  onSelectChat,
  isCollapsed,
  currentUser,
  onUpdateUser
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'groups'>('all');

  const filteredChats = chats.filter(chat => {
    const matchesSearch = chat.contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         chat.contact.phone.includes(searchQuery);
    
    switch (filter) {
      case 'unread':
        return matchesSearch && chat.unreadCount > 0;
      case 'groups':
        return matchesSearch && chat.contact.wa_id.includes('group');
      default:
        return matchesSearch;
    }
  });

  if (showProfile) {
    return (
      <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-0 overflow-hidden md:w-80' : 'w-full md:w-80'
      }`}>
        <UserProfile
          user={currentUser}
          onBack={() => setShowProfile(false)}
          onUpdate={onUpdateUser}
        />
      </div>
    );
  }

  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
      isCollapsed ? 'w-0 overflow-hidden md:w-80' : 'w-full md:w-80'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowProfile(true)}
            className="relative hover:opacity-80 transition-opacity"
          >
            <img
              src={currentUser.avatar}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </button>
          <span className="font-medium text-gray-900">Chats</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <Users className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <MessageCircle className="w-5 h-5 text-gray-600" />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors"
            >
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-2 w-48 z-50">
                <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                  <Users className="w-4 h-4" />
                  <span>New group</span>
                </button>
                <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                  <Archive className="w-4 h-4" />
                  <span>Archived</span>
                </button>
                <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="p-3 bg-gray-50 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex bg-white border-b border-gray-200">
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            filter === 'all' 
              ? 'text-green-600 border-b-2 border-green-600' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            filter === 'unread' 
              ? 'text-green-600 border-b-2 border-green-600' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Unread
        </button>
        <button
          onClick={() => setFilter('groups')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            filter === 'groups' 
              ? 'text-green-600 border-b-2 border-green-600' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Groups
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <MessageCircle className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-center">
              {searchQuery ? 'No chats found' : 'No chats yet'}
            </p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <ChatItem
              key={chat.contact.wa_id}
              chat={chat}
              isSelected={selectedChat?.contact.wa_id === chat.contact.wa_id}
              onSelect={() => onSelectChat(chat)}
            />
          ))
        )}
      </div>
    </div>
  );
};