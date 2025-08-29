import React from 'react';

interface ButtonProps {
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
  variant?: 'default' | 'operator' | 'function';
  isActive?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  onClick,
  className = '',
  children,
  variant = 'default',
  isActive = false,
}) => {
  const baseClasses = 'h-16 rounded-2xl text-xl font-medium transition-colors';
  
  const variantClasses = {
    default: 'bg-gray-700 hover:bg-gray-600 text-white',
    operator: isActive 
      ? 'bg-white text-orange-500' 
      : 'bg-orange-500 hover:bg-orange-400 text-white',
    function: 'bg-gray-700 hover:bg-gray-600 text-white',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};