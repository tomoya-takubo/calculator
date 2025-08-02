'use client';
import { Delete, Diff, Percent } from 'lucide-react';
import React, { useState } from 'react';

const TypeScriptCalculator = () => {
  type Operation = '+' | '-' | '×' | '÷' | null;

  // すべてのstateを管理するためのuseStateフック
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string>('');
  const [operator, setOperator] = useState<Operation>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);

  // 数字を入力する関数
  const inputNumber = (num: number) => {
    if(waitingForNewValue){
      setDisplay(num.toString());
      setWaitingForNewValue(false);
    }else {
      setDisplay(display === '0'
        ? num.toString()
        : display + num.toString() // 既にディスプレイに数字が入力されている場合は、末端に数字を追加
      );
    }
  };

  // 入力数値をクリアする関数
  const clearDisplay = () => {
    setDisplay('0');
    setPreviousValue('');
    setOperator(null);
    setWaitingForNewValue(false);
  };

  // 計算をする関数
  const calculate = (firstValue: number, secondValue: number, operation: Operation) => {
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
    };
  }

  // オペレーターを設定する関数
  const inputOperation = (nextOperation: Operation): void => {
    const inputValue: number = parseFloat(display);  // 現在のディスプレイの値を数値に変換

    if (previousValue === '') {
      setPreviousValue(display);  // 前の値が空の場合、現在のディスプレイの値を前の値として設定
    } else if (operator) {  // 既にオペレーターが設定されている場合
      // 前の値と現在のディスプレイの値を使って計算
      const currentValue: number = parseFloat(previousValue);
      const newValue: number = calculate(currentValue, inputValue, operator);

      setDisplay(newValue.toString());  // 計算結果をディスプレイに表示
      setPreviousValue(newValue.toString());  // 計算結果を前の値として保存
    } else {
      setPreviousValue(display);  // オペレーターが設定されていない場合、現在のディスプレイの値を前の値として保存
    }

    setWaitingForNewValue(true);  // 新しい値を待つ状態にする
    setOperator(nextOperation);  // 新しいオペレーターを設定
  }

  // 計算結果を表示
  const performCalculation =(): void => {
    const inputValue: number = parseFloat(display);  // 現在のディスプレイの値を数値に変換

    if (previousValue !== '' && operator) {
      const currentValue: number = parseFloat(previousValue);
      const newValue: number = calculate(currentValue, inputValue, operator);

      setDisplay(newValue.toString());
      setPreviousValue(newValue.toString());
      setOperator(null);
      setWaitingForNewValue(true);
    }
  }

  // 小数点を入力する関数
  const inputDecimal = (): void => {
    if(waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  // バックスペースキーの関数
  const backspace = (): void => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  // 入力値の正負を切り替える関数
  const toggleSign = (): void => {
    if (display !== '0') {
      setDisplay(display.charAt(0) === '-' // 条件：最初の文字がマイナス（-）か
       ? display.slice(1) // 真：マイナスを削除
       : '-' + display  // 偽：マイナスを追加
      );
    }
  };

  // 数値をパーセントに変換する関数
  const percentage = (): void => {
    const value: number = parseFloat(display) / 100;
    setDisplay(value.toString());
  }

  return (
    <div className='
      min-h-screen // 背景をグラデーションに設定
      bg-gradient-to-br from-gray-900 to-gray-700  // グラデーションの色を設定
      flex flex-col items-center justify-center  // 中央に配置
      p-4  // パディングを追加
    '>

      <div className='
        w-full  // 幅を100%に設定
        max-w-sm  // 最大幅を設定
      '>

        {/* ヘッダー */}
        <div className='text-center mb-6'>
          <h1 className='text-3xl font-bold text-white mb-2'>
            🔢 電卓アプリ
          </h1>
          <p className='text-gray-300 text-sm'>
            計算ロジックとstate管理を学ぼう！
          </p>
        </div>

        {/* 電卓本体 */}
        <div className='bg-black rounded-3xl shadow-2xl p-6'>

          {/* Display area */}
          <div className='bg-gray-900 rounded-2xl p-6 mb-4'>
            <div className='text-right'>

              {/* 演算表示 */}
              {previousValue !== '' && operator && (
                <div className='text-gray-400 text-lg text-white'>
                  {previousValue}{operator}
                </div>
              )}

              {/* メインディスプレイ */}
              <div className='text-white text-4xl font-light'>
                {display.length > 8
                  ? display.slice(-8) // ディスプレイの長さが8文字を超える場合は、末尾の8文字だけを表示
                  : display // それ以外はそのまま表示
                }
              </div>

              {/* 数値が長すぎる場合の警告 */}
              {display.length > 8 && (
                <div className='text-red-500 text-sm mt-2'>
                  数値が長すぎます
                </div>
              )}

            </div>
          </div>
          

          {/* Number buttons */}
          <div className='grid grid-cols-4 gap-4'>
            
            {/* Row 1 */}
            <button onClick={() => clearDisplay()} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>AC</button>
            <button 
              onClick={backspace}
              className='bg-gray-700 hover:bg-gray-700 text-white rounded-2xl h-16 font-semibold'>
              <Delete className='w-6 h-6 mx-auto' />
            </button>
            <button className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl' onClick={percentage}>
              <Percent className='w-6 h-6 mx-auto' />
            </button>
            <button onClick={() => inputOperation('÷')} className={`h-16 rounded-2xl text-xl ${
              operator === '÷' ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400 text-white'
            }`}>÷</button>

            {/* Row 2 */}
            <button onClick={() => inputNumber(7)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>7</button>
            <button onClick={() => inputNumber(8)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>8</button>
            <button onClick={() => inputNumber(9)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>9</button>
            <button onClick={() => inputOperation('×')} className={`h-16 rounded-2xl text-xl ${
              operator === '×' ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400 text-white'
            }`}>×</button>

            {/* Row 3 */}
            <button onClick={() => inputNumber(4)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>4</button>
            <button onClick={() => inputNumber(5)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>5</button>
            <button onClick={() => inputNumber(6)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>6</button>
            <button onClick={() => inputOperation('-')} className={`h-16 rounded-2xl text-xl ${
              operator === '-' ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400 text-white'
            }`}>-</button>

            {/* Row 4 */}
            <button onClick={() => inputNumber(1)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>1</button>
            <button onClick={() => inputNumber(2)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>2</button>
            <button onClick={() => inputNumber(3)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>3</button>
            <button onClick={() => inputOperation('+')} className={`h-16 rounded-2xl text-xl ${
              operator === '+' ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400 text-white'
            }`}>+</button>

            {/* Row 5 */}
            <button 
              onClick={toggleSign} 
              className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>
                <Diff className='w-6 h-6 mx-auto' />
            </button>
            <button onClick={() => inputNumber(0)} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>0</button>
            <button onClick={() => inputDecimal()} className='bg-gray-700 hover:bg-gray-700 text-white h-16 rounded-2xl text-xl'>.</button>
            <button onClick={performCalculation} className='bg-orange-500 hover:bg-orange-400 text-white h-16 rounded-2xl text-xl'>=</button>

          </div>
        </div>
      </div>

    </div>


  );
}

export default TypeScriptCalculator;
