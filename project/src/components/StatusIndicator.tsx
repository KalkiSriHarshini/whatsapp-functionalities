import React from 'react';
import { Check, CheckCheck } from 'lucide-react';

interface StatusIndicatorProps {
  status: 'sent' | 'delivered' | 'read';
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ 
  status, 
  size = 'md',
  className = 'text-gray-500'
}) => {
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
  
  switch (status) {
    case 'sent':
      return <Check className={`${iconSize} ${className}`} />;
    case 'delivered':
      return <CheckCheck className={`${iconSize} ${className}`} />;
    case 'read':
      return <CheckCheck className={`${iconSize} text-blue-500`} />;
    default:
      return null;
  }
};