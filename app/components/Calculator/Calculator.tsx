'use client';

import React from 'react';
import { useCalculator } from '../../hooks/useCalculator';
import { Container } from '../ui/Container';
import { CalculatorDisplay } from './CalculatorDisplay';
import { CalculatorButton } from './CalculatorButton';

export const Calculator: React.FC = () => {
  const {
    display,
    previousValue,
    operator,
    inputNumber,
    inputOperation,
    performCalculation,
    clearDisplay,
    inputDecimal,
    backspace,
    toggleSign,
    percentage,
  } = useCalculator();

  return (
    <Container>
      <CalculatorDisplay
        display={display}
        previousValue={previousValue}
        operator={operator}
      />
      
      <div className="grid grid-cols-4 gap-4">
        <CalculatorButton type="clear" value="AC" onClick={clearDisplay} />
        <CalculatorButton type="backspace" onClick={backspace} />
        <CalculatorButton type="percent" onClick={percentage} />
        <CalculatorButton 
          type="operator" 
          value="÷" 
          onClick={() => inputOperation('÷')}
          isActive={operator === '÷'}
        />
        
        <CalculatorButton type="number" value={7} onClick={() => inputNumber(7)} />
        <CalculatorButton type="number" value={8} onClick={() => inputNumber(8)} />
        <CalculatorButton type="number" value={9} onClick={() => inputNumber(9)} />
        <CalculatorButton 
          type="operator" 
          value="×" 
          onClick={() => inputOperation('×')}
          isActive={operator === '×'}
        />
        
        <CalculatorButton type="number" value={4} onClick={() => inputNumber(4)} />
        <CalculatorButton type="number" value={5} onClick={() => inputNumber(5)} />
        <CalculatorButton type="number" value={6} onClick={() => inputNumber(6)} />
        <CalculatorButton 
          type="operator" 
          value="-" 
          onClick={() => inputOperation('-')}
          isActive={operator === '-'}
        />
        
        <CalculatorButton type="number" value={1} onClick={() => inputNumber(1)} />
        <CalculatorButton type="number" value={2} onClick={() => inputNumber(2)} />
        <CalculatorButton type="number" value={3} onClick={() => inputNumber(3)} />
        <CalculatorButton 
          type="operator" 
          value="+" 
          onClick={() => inputOperation('+')}
          isActive={operator === '+'}
        />
        
        <CalculatorButton type="sign" onClick={toggleSign} />
        <CalculatorButton type="number" value={0} onClick={() => inputNumber(0)} />
        <CalculatorButton type="decimal" value="." onClick={inputDecimal} />
        <CalculatorButton type="equals" value="=" onClick={performCalculation} />
      </div>
    </Container>
  );
};