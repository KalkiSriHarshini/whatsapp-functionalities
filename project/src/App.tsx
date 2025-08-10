import React, { useState, useEffect } from 'react';
import { ChatSidebar } from './components/ChatSidebar';
import { ChatWindow } from './components/ChatWindow';
import { Chat } from './types';
import { useChats } from './hooks/useChats';

function App() {
  const { chats, sendMessage, updateMessage, currentUser, updateUser, markChatAsRead } = useChats();
  const [selectedChat, setSelectedChat] = useState<Chat | undefined>();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
    setSidebarCollapsed(true);
    markChatAsRead(chat.contact.wa_id);
  };

  const handleBackToChats = () => {
    setSidebarCollapsed(false);
    setSelectedChat(undefined);
  };

  // Update selected chat when chats change
  useEffect(() => {
    if (selectedChat) {
      const updatedChat = chats.find(chat => chat.contact.wa_id === selectedChat.contact.wa_id);
      if (updatedChat) {
        setSelectedChat(updatedChat);
      }
    }
  }, [chats, selectedChat]);

  return (
    <div className="h-screen bg-gray-100 flex overflow-hidden">
      {/* WhatsApp Web background pattern */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="flex w-full max-w-7xl mx-auto bg-white shadow-2xl relative z-10">
        {/* Sidebar */}
        <ChatSidebar
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={handleSelectChat}
          isCollapsed={sidebarCollapsed}
          currentUser={currentUser}
          onUpdateUser={updateUser}
        />

        {/* Chat Window */}
        <div className={`flex-1 flex flex-col ${!selectedChat ? 'hidden md:flex' : 'flex'}`}>
          {selectedChat ? (
            <ChatWindow
              chat={selectedChat}
              onBack={handleBackToChats}
              onSendMessage={sendMessage}
              onUpdateMessage={updateMessage}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50 relative">
              {/* WhatsApp Web welcome screen */}
              <div className="text-center px-8 max-w-md">
                <div className="w-80 h-80 mx-auto mb-8 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-10"></div>
                  <div className="absolute inset-4 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <svg 
                      viewBox="0 0 303 303" 
                      className="w-32 h-32 text-green-500"
                      fill="currentColor"
                    >
                      <path d="M152.5 0C68.4 0 0 68.4 0 152.5c0 27.2 7.2 52.7 19.8 74.8L6.9 303l78.4-20.6c21.4 11.6 45.8 18.2 71.7 18.2 84.1 0 152.5-68.4 152.5-152.5S236.6 0 152.5 0zm0 279.3c-25.2 0-48.9-7.3-68.8-19.9l-4.9-2.9-51 13.4 13.6-49.8-3.2-5.1c-13.9-22.1-21.2-47.9-21.2-74.5 0-70.7 57.5-128.2 128.2-128.2s128.2 57.5 128.2 128.2-57.5 128.8-128.2 128.8z"/>
                      <path d="M152.5 23.7c-71 0-128.8 57.8-128.8 128.8 0 25.5 7.5 49.2 20.4 69.2l-13.4 49 50.2-13.2c19.3 10.7 41.4 16.8 64.9 16.8 71 0 128.8-57.8 128.8-128.8S223.5 23.7 152.5 23.7z"/>
                    </svg>
                  </div>
                </div>
                <h2 className="text-3xl font-light text-gray-800 mb-6">
                  WhatsApp Web
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Send and receive messages without keeping your phone online.
                  Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <span>End-to-end encrypted</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;