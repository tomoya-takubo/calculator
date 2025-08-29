export type Operation = '+' | '-' | '×' | '÷' | null;

export interface CalculatorState {
  display: string;
  previousValue: string;
  operator: Operation;
  waitingForNewValue: boolean;
}

export interface CalculatorActions {
  inputNumber: (num: number) => void;
  inputOperation: (operation: Operation) => void;
  performCalculation: () => void;
  clearDisplay: () => void;
  inputDecimal: () => void;
  backspace: () => void;
  toggleSign: () => void;
  percentage: () => void;
}