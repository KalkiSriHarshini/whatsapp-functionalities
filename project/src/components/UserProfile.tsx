import React, { useState } from 'react';
import { ArrowLeft, Camera, Edit3, Check, X } from 'lucide-react';
import { User } from '../types';

interface UserProfileProps {
  user: User;
  onBack: () => void;
  onUpdate: (user: Partial<User>) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onBack, onUpdate }) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [tempName, setTempName] = useState(user.name);
  const [tempStatus, setTempStatus] = useState(user.status);

  const handleSaveName = () => {
    onUpdate({ name: tempName });
    setIsEditingName(false);
  };

  const handleSaveStatus = () => {
    onUpdate({ status: tempStatus });
    setIsEditingStatus(false);
  };

  const handleCancelName = () => {
    setTempName(user.name);
    setIsEditingName(false);
  };

  const handleCancelStatus = () => {
    setTempStatus(user.status);
    setIsEditingStatus(false);
  };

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
        <h2 className="text-lg font-medium">Profile</h2>
      </div>

      {/* Profile Content */}
      <div className="flex-1 bg-gray-50">
        {/* Avatar Section */}
        <div className="bg-white p-8 text-center border-b border-gray-200">
          <div className="relative inline-block">
            <img
              src={user.avatar}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover mx-auto"
            />
            <button className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white mb-4 border-b border-gray-200">
          <div className="p-4">
            <label className="block text-sm text-green-600 mb-2">Your name</label>
            {isEditingName ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="flex-1 text-lg text-gray-900 border-b-2 border-green-500 focus:outline-none bg-transparent"
                  autoFocus
                />
                <button
                  onClick={handleSaveName}
                  className="p-1 text-green-600 hover:bg-green-50 rounded"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCancelName}
                  className="p-1 text-gray-500 hover:bg-gray-50 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-lg text-gray-900">{user.name}</span>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="p-2 text-gray-500 hover:bg-gray-50 rounded-full"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className="text-sm text-gray-500 mt-2">
              This is not your username or pin. This name will be visible to your WhatsApp contacts.
            </p>
          </div>
        </div>

        {/* Status Section */}
        <div className="bg-white mb-4 border-b border-gray-200">
          <div className="p-4">
            <label className="block text-sm text-green-600 mb-2">About</label>
            {isEditingStatus ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={tempStatus}
                  onChange={(e) => setTempStatus(e.target.value)}
                  className="flex-1 text-lg text-gray-900 border-b-2 border-green-500 focus:outline-none bg-transparent"
                  autoFocus
                />
                <button
                  onClick={handleSaveStatus}
                  className="p-1 text-green-600 hover:bg-green-50 rounded"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCancelStatus}
                  className="p-1 text-gray-500 hover:bg-gray-50 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-lg text-gray-900">{user.status}</span>
                <button
                  onClick={() => setIsEditingStatus(true)}
                  className="p-2 text-gray-500 hover:bg-gray-50 rounded-full"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Phone Section */}
        <div className="bg-white">
          <div className="p-4">
            <label className="block text-sm text-green-600 mb-2">Phone</label>
            <span className="text-lg text-gray-900">{user.wa_id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};