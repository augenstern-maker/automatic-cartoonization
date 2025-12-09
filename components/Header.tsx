import React from 'react';
import { Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-8 flex justify-center items-center">
      <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border-4 border-black cartoon-shadow transform -rotate-2 hover:rotate-0 transition-transform duration-300">
        <div className="bg-pink-500 p-2 rounded-lg text-white border-2 border-black">
          <Sparkles size={28} strokeWidth={3} />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-black">
          Toonify
        </h1>
      </div>
    </header>
  );
};