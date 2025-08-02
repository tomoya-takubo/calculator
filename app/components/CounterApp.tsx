'use client';

import React from 'react';

const CounterApp = () => {
  // カウンターの状態を管理するためのステートフック
  const [count, setCount] = React.useState(0);

  const increment = () => {
    // カウントを1増やす
    setCount(count + 1);
  };

  const decrement = () => {
    // カウントを1減らす
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h1>カウンターアプリ</h1>
      <p style={{fontSize: '24px', margin: '20px'}}>現在のカウント: {count}</p>

      <button onClick={increment} style={{margin: '5px', padding: '8px'}}>+1</button>
      <button onClick={decrement} style={{margin: '5px', padding: '8px'}}>-1</button>
    </div>
  );
};

export default CounterApp;