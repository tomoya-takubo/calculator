'use client';

import { useState } from 'react';
import { Operation, CalculatorState, CalculatorActions } from '../types/calculator';
import { calculate } from '../utils/calculations';

export const useCalculator = (): CalculatorState & CalculatorActions => {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string>('');
  const [operator, setOperator] = useState<Operation>(null);
  // 「次に数字が入力されたとき、現在の表示をクリアして新しい数字から始めるかどうか」を制御する状態管理フラグ
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);

  const inputNumber = (num: number): void => {
    if (waitingForNewValue) {
      setDisplay(num.toString());
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num.toString() : display + num.toString());
    }
  };

  const clearDisplay = (): void => {
    setDisplay('0');
    setPreviousValue('');
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const inputOperation = (nextOperation: Operation): void => {
    const inputValue: number = parseFloat(display);

    if (previousValue === '') {
      setPreviousValue(display);
    } else if (operator) {
      const currentValue: number = parseFloat(previousValue);
      const newValue: number = calculate(currentValue, inputValue, operator);

      setDisplay(newValue.toString());
      setPreviousValue(newValue.toString());
    } else {
      setPreviousValue(display);
    }

    setWaitingForNewValue(true);
    setOperator(nextOperation);
  };

  const performCalculation = (): void => {
    const inputValue: number = parseFloat(display);

    if (previousValue !== '' && operator) {
      const currentValue: number = parseFloat(previousValue);
      const newValue: number = calculate(currentValue, inputValue, operator);

      console.log(`Calculation: ${currentValue} ${operator} ${inputValue} = ${newValue}`);
      setDisplay(newValue.toString());
      setPreviousValue(newValue.toString());
      setOperator(null);
      setWaitingForNewValue(true);
    }
  };

  const inputDecimal = (): void => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const backspace = (): void => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const toggleSign = (): void => {
    if (display !== '0') {
      setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display);
    }
  };

  const percentage = (): void => {
    const value: number = parseFloat(display) / 100;
    setDisplay(value.toString());
  };

  return {
    display,
    previousValue,
    operator,
    waitingForNewValue,
    inputNumber,
    inputOperation,
    performCalculation,
    clearDisplay,
    inputDecimal,
    backspace,
    toggleSign,
    percentage,
  };
};