import React from 'react';
import { ArrowLeft, Phone, Video, Search, Star, Bell, BellOff, Blocks as Block, Trash2 } from 'lucide-react';
import { Contact } from '../types';
import { formatTimestamp } from '../utils/dateUtils';

interface ContactInfoProps {
  contact: Contact;
  onBack: () => void;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ contact, onBack }) => {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center p-4 bg-green-600 text-white">
        <button
          onClick={onBack}
          className="p-2 hover:bg-green-700 rounded-full transition-colors mr-3"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-medium">Contact info</h2>
      </div>

      {/* Contact Details */}
      <div className="flex-1 bg-gray-50">
        {/* Profile Section */}
        <div className="bg-white p-8 text-center border-b border-gray-200">
          <div className="relative inline-block mb-4">
            <img
              src={contact.avatar || `https://ui-avatars.com/api/?name=${contact.name}&background=25D366&color=fff`}
              alt={contact.name}
              className="w-32 h-32 rounded-full object-cover mx-auto"
            />
            {contact.isOnline && (
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
            )}
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-2">{contact.name}</h3>
          <p className="text-gray-600">{contact.phone}</p>
          {contact.status && (
            <p className="text-gray-500 mt-2 italic">"{contact.status}"</p>
          )}
          <p className="text-sm text-gray-500 mt-2">
            {contact.isOnline 
              ? 'Online' 
              : contact.lastSeen 
                ? `Last seen ${formatTimestamp(new Date(contact.lastSeen).getTime(), 'relative')}`
                : 'Offline'
            }
          </p>
        </div>

        {/* Action Buttons */}
        <div className="bg-white mb-4 border-b border-gray-200">
          <div className="flex">
            <button className="flex-1 flex flex-col items-center py-4 hover:bg-gray-50 transition-colors">
              <Phone className="w-6 h-6 text-green-600 mb-2" />
              <span className="text-sm text-gray-700">Audio</span>
            </button>
            <button className="flex-1 flex flex-col items-center py-4 hover:bg-gray-50 transition-colors">
              <Video className="w-6 h-6 text-green-600 mb-2" />
              <span className="text-sm text-gray-700">Video</span>
            </button>
            <button className="flex-1 flex flex-col items-center py-4 hover:bg-gray-50 transition-colors">
              <Search className="w-6 h-6 text-green-600 mb-2" />
              <span className="text-sm text-gray-700">Search</span>
            </button>
          </div>
        </div>

        {/* Options */}
        <div className="bg-white mb-4 border-b border-gray-200">
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors">
            <Star className="w-5 h-5 text-gray-500 mr-4" />
            <span className="text-gray-700">Starred messages</span>
          </button>
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-500 mr-4" />
            <span className="text-gray-700">Mute notifications</span>
          </button>
        </div>

        {/* Media Section */}
        <div className="bg-white mb-4 border-b border-gray-200">
          <div className="px-4 py-3">
            <h4 className="text-sm text-gray-600 mb-3">Media, links and docs</h4>
            <div className="grid grid-cols-3 gap-2">
              {/* Placeholder for media thumbnails */}
              <div className="aspect-square bg-gray-200 rounded"></div>
              <div className="aspect-square bg-gray-200 rounded"></div>
              <div className="aspect-square bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white">
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors text-red-600">
            <Block className="w-5 h-5 mr-4" />
            <span>Block {contact.name}</span>
          </button>
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors text-red-600">
            <Trash2 className="w-5 h-5 mr-4" />
            <span>Delete chat</span>
          </button>
        </div>
      </div>
    </div>
  );
};