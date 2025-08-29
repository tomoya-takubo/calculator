import React from 'react';
import { formatDisplay, isDisplayTooLong } from '../../utils/calculations';

interface DisplayProps {
  display: string;
  previousValue: string;
  operator: string | null;
}

export const Display: React.FC<DisplayProps> = ({ display, previousValue, operator }) => {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 mb-4">
      <div className="text-right">
        {previousValue !== '' && operator && (
          <div className="text-gray-400 text-lg text-white">
            {previousValue}{operator}
          </div>
        )}
        
        <div className="text-white text-4xl font-light">
          {formatDisplay(display)}
        </div>
        
        {isDisplayTooLong(display) && (
          <div className="text-red-500 text-sm mt-2">
            数値が長すぎます
          </div>
        )}
      </div>
    </div>
  );
};