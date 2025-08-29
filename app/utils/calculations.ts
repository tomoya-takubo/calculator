import { Operation } from '../types/calculator';

export const calculate = (firstValue: number, secondValue: number, operation: Operation): number => {
  switch (operation) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '×':
      return firstValue * secondValue;
    case '÷':
      return secondValue !== 0 ? firstValue / secondValue : 0;
    default:
      return secondValue;
  }
};

export const formatDisplay = (value: string, maxLength: number = 8): string => {
  return value.length > maxLength ? value.slice(-maxLength) : value;
};

export const isDisplayTooLong = (value: string, maxLength: number = 8): boolean => {
  return value.length > maxLength;
};