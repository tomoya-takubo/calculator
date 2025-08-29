import React from 'react';
import { Display } from '../ui/Display';

interface CalculatorDisplayProps {
  display: string;
  previousValue: string;
  operator: string | null;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  display,
  previousValue,
  operator,
}) => {
  return (
    <Display
      display={display}
      previousValue={previousValue}
      operator={operator}
    />
  );
};