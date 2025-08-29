import React from 'react';
import { Delete, Percent, Diff } from 'lucide-react';
import { Button } from '../ui/Button';

interface CalculatorButtonProps {
  type: 'number' | 'operator' | 'function' | 'equals' | 'clear' | 'backspace' | 'percent' | 'sign' | 'decimal';
  value?: string | number;
  onClick: () => void;
  isActive?: boolean;
}

export const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  type,
  value,
  onClick,
  isActive = false,
}) => {
  const renderButtonContent = () => {
    switch (type) {
      case 'backspace':
        return <Delete className="w-6 h-6 mx-auto" />;
      case 'percent':
        return <Percent className="w-6 h-6 mx-auto" />;
      case 'sign':
        return <Diff className="w-6 h-6 mx-auto" />;
      default:
        return value;
    }
  };

  const getVariant = () => {
    switch (type) {
      case 'operator':
      case 'equals':
        return 'operator' as const;
      case 'clear':
      case 'backspace':
      case 'percent':
      case 'sign':
        return 'function' as const;
      default:
        return 'default' as const;
    }
  };

  return (
    <Button
      onClick={onClick}
      variant={getVariant()}
      isActive={isActive}
    >
      {renderButtonContent()}
    </Button>
  );
};