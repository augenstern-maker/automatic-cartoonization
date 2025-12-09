import React from 'react';
import { Download, RefreshCw, Wand2 } from 'lucide-react';
import { AppState } from '../types';

interface ResultDisplayProps {
  appState: AppState;
  generatedImage: string | null;
  styleName: string | null;
  onDownload: () => void;
  onRegenerate: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  appState,
  generatedImage,
  styleName,
  onDownload,
  onRegenerate
}) => {
  if (appState === AppState.GENERATING) {
    return (
      <div className="w-full max-w-md mx-auto h-96 rounded-3xl bg-white border-4 border-black flex flex-col items-center justify-center p-8 cartoon-shadow">
        <div className="relative w-28 h-28 mb-6">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-pink-500 rounded-full border-t-transparent animate-spin"></div>
          <Wand2 className="absolute inset-0 m-auto text-pink-500 animate-pulse" size={40} />
        </div>
        <p className="text-black font-bold text-2xl animate-bounce">Toonifying...</p>
        <p className="text-gray-500 font-medium mt-2">Mixing paint & magic</p>
      </div>
    );
  }

  if (generatedImage) {
    return (
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl overflow-hidden border-4 border-black cartoon-shadow animate-fade-in-up mb-12">
        <div className="relative aspect-square w-full bg-gray-100 border-b-4 border-black">
           <img 
             src={generatedImage} 
             alt="Generated Cartoon" 
             className="w-full h-full object-cover"
           />
           <div className="absolute top-4 left-4 bg-yellow-400 text-black px-4 py-2 rounded-xl text-sm font-bold border-2 border-black transform -rotate-2 shadow-sm">
             {styleName}
           </div>
        </div>
        
        <div className="p-6 flex gap-4 bg-white">
          <button
            onClick={onDownload}
            className="flex-1 bg-green-500 hover:bg-green-400 text-black border-2 border-black py-4 px-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 cartoon-shadow-sm cartoon-shadow-active"
          >
            <Download size={24} strokeWidth={3} />
            Save
          </button>
          <button
            onClick={onRegenerate}
            className="bg-blue-500 hover:bg-blue-400 text-white border-2 border-black py-4 px-5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 cartoon-shadow-sm cartoon-shadow-active"
            title="Try another style"
          >
            <RefreshCw size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    );
  }

  return null;
};