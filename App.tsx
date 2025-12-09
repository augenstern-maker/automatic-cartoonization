import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { generateCartoonAvatar } from './services/geminiService';
import { AppState, CartoonStyle } from './types';
import { CARTOON_STYLES } from './constants';
import { Wand2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [currentStyle, setCurrentStyle] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleImageSelected = useCallback((file: File | null) => {
    setSelectedImage(file);
    setGeneratedImage(null);
    setAppState(AppState.IDLE);
    setErrorMessage(null);
  }, []);

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setAppState(AppState.GENERATING);
    setErrorMessage(null);
    setGeneratedImage(null);

    // Pick a random style
    const randomStyle: CartoonStyle = CARTOON_STYLES[Math.floor(Math.random() * CARTOON_STYLES.length)];
    setCurrentStyle(randomStyle.name);

    try {
      const resultImageUrl = await generateCartoonAvatar(selectedImage, randomStyle);
      setGeneratedImage(resultImageUrl);
      setAppState(AppState.SUCCESS);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);

      // Surface clearer error for missing API key
      const message =
        error instanceof Error && error.message.includes("Missing Gemini API key")
          ? "Missing Gemini API key. Please set VITE_GEMINI_API_KEY and rebuild."
          : "Oops! Something went wrong. Try again!";

      setErrorMessage(message);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `toonify-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pb-12 flex flex-col items-center">
        
        <div className="w-full max-w-xl text-center mb-10 bg-white p-6 rounded-3xl border-4 border-black cartoon-shadow relative z-10">
          <p className="text-gray-800 text-lg font-medium leading-relaxed">
            Upload a selfie and watch our AI magic turn you into a <span className="text-pink-600 font-bold bg-pink-100 px-2 rounded">random minimalist cartoon</span>!
          </p>
        </div>

        {/* Input Section */}
        <div className="w-full transition-all duration-500 ease-in-out">
          <ImageUploader 
            onImageSelected={handleImageSelected} 
            selectedImage={selectedImage}
            disabled={appState === AppState.GENERATING}
          />

          {/* Action Button */}
          {selectedImage && !generatedImage && appState !== AppState.GENERATING && (
            <div className="flex justify-center mb-12 animate-fade-in">
              <button
                onClick={handleGenerate}
                className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-black text-white transition-all duration-200 bg-pink-500 border-4 border-black rounded-full hover:bg-pink-400 cartoon-shadow hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                <span className="mr-3">TOONIFY ME!</span>
                <Wand2 className="w-8 h-8 group-hover:rotate-12 transition-transform" strokeWidth={3} />
              </button>
            </div>
          )}
        </div>

        {/* Error State */}
        {appState === AppState.ERROR && (
          <div className="w-full max-w-md bg-red-100 border-4 border-black text-red-700 px-6 py-4 rounded-2xl flex items-center gap-4 mb-8 cartoon-shadow">
            <AlertCircle size={32} strokeWidth={2.5} />
            <p className="font-bold text-lg">{errorMessage}</p>
          </div>
        )}

        {/* Output Section */}
        <ResultDisplay 
          appState={appState}
          generatedImage={generatedImage}
          styleName={currentStyle}
          onDownload={handleDownload}
          onRegenerate={handleGenerate}
        />

      </main>

      <footer className="py-8 text-center text-gray-500 font-medium">
        <p>© {new Date().getFullYear()} Toonify. Magic by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;