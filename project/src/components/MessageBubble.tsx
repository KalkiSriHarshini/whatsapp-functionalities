import React, { useState } from 'react';
import { MoreVertical, Reply, Forward, Star, Trash2, Copy } from 'lucide-react';
import { Message } from '../types';
import { formatTimestamp } from '../utils/dateUtils';
import { StatusIndicator } from './StatusIndicator';

interface MessageBubbleProps {
  message: Message;
  onReply?: (message: Message) => void;
  onForward?: (message: Message) => void;
  onStar?: (message: Message) => void;
  onDelete?: (messageId: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  onReply, 
  onForward, 
  onStar, 
  onDelete 
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const isOutgoing = message.type === 'outgoing';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setShowMenu(false);
  };

  const handleMenuAction = (action: () => void) => {
    action();
    setShowMenu(false);
  };

  return (
    <div className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'} group`}>
      <div className="relative">
        <div
          className={`max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl px-4 py-2 rounded-lg shadow-sm relative ${
            isOutgoing
              ? 'bg-green-500 text-white rounded-br-sm'
              : 'bg-white text-gray-900 rounded-bl-sm border border-gray-200'
          }`}
        >
          {/* Forwarded indicator */}
          {message.isForwarded && (
            <div className={`text-xs mb-1 flex items-center ${
              isOutgoing ? 'text-green-100' : 'text-gray-500'
            }`}>
              <Forward className="w-3 h-3 mr-1" />
              Forwarded
            </div>
          )}

          {/* Reply indicator */}
          {message.replyTo && (
            <div className={`text-xs mb-2 p-2 rounded border-l-4 ${
              isOutgoing 
                ? 'bg-green-600 border-green-300 text-green-100' 
                : 'bg-gray-50 border-gray-300 text-gray-600'
            }`}>
              <div className="font-medium">Reply to message</div>
              <div className="truncate">{message.replyTo}</div>
            </div>
          )}

          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.text}
          </p>
          
          <div className={`flex items-center justify-end mt-1 space-x-1 ${
            isOutgoing ? 'text-green-100' : 'text-gray-500'
          }`}>
            <span className="text-xs">
              {formatTimestamp(message.timestamp, 'time')}
            </span>
            {isOutgoing && (
              <StatusIndicator 
                status={message.status} 
                size="sm"
                className={isOutgoing ? 'text-green-100' : 'text-gray-500'}
              />
            )}
          </div>

          {/* Menu button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full ${
              isOutgoing ? 'hover:bg-green-600' : 'hover:bg-gray-100'
            }`}
          >
            <MoreVertical className="w-3 h-3" />
          </button>
        </div>

        {/* Context Menu */}
        {showMenu && (
          <div className={`absolute top-0 z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 w-48 ${
            isOutgoing ? 'right-0' : 'left-0'
          }`}>
            {onReply && (
              <button
                onClick={() => handleMenuAction(() => onReply(message))}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-gray-700"
              >
                <Reply className="w-4 h-4" />
                <span>Reply</span>
              </button>
            )}
            {onForward && (
              <button
                onClick={() => handleMenuAction(() => onForward(message))}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-gray-700"
              >
                <Forward className="w-4 h-4" />
                <span>Forward</span>
              </button>
            )}
            {onStar && (
              <button
                onClick={() => handleMenuAction(() => onStar(message))}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-gray-700"
              >
                <Star className="w-4 h-4" />
                <span>Star</span>
              </button>
            )}
            <button
              onClick={handleCopy}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-gray-700"
            >
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </button>
            {onDelete && (
              <button
                onClick={() => handleMenuAction(() => onDelete(message.id))}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};