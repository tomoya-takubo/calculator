'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-8">Calculator App</h1>
        <p className="text-gray-300 mb-8">TypeScript + React で作られた電卓アプリ</p>
        <a 
          href="/calculator" 
          className="inline-block bg-orange-500 hover:bg-orange-400 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          電卓を使う
        </a>
      </div>
    </div>
  );
} 