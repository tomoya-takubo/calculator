import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            🔢 電卓アプリ
          </h1>
          <p className="text-gray-300 text-sm">
            計算ロジックとstate管理を学ぼう！
          </p>
        </div>
        
        <div className="bg-black rounded-3xl shadow-2xl p-6">
          {children}
        </div>
      </div>
    </div>
  );
};