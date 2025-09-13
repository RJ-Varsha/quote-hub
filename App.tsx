import React, { useState } from 'react';
import type { View } from './types';
import Header from './components/Header';
import NavBar from './components/NavBar';
import MoodQuoteView from './components/views/MoodQuoteView';
import GameView from './components/views/GameView';
import ThemedQuoteView from './components/views/ThemedQuoteView';
import GlobalQuoteView from './components/views/GlobalQuoteView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('mood');

  // Perform a direct, synchronous check for the API key.
  // This is more robust and prevents the app from trying to render without its configuration.
  if (!process.env.API_KEY) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-full max-w-3xl mx-auto">
           <h1 className="text-3xl font-bold text-red-500">Configuration Error</h1>
            <p className="mt-4 text-lg max-w-2xl mx-auto">
              The Gemini API key is missing. The application cannot function without it.
            </p>
            <div className="mt-6 p-6 bg-gray-800 border border-gray-700 rounded-lg text-left max-w-2xl w-full mx-auto">
              <h2 className="text-xl font-semibold text-cyan-400">How to Fix This:</h2>
              <p className="mt-3 text-gray-300">
                To use this application, you need to provide your Google Gemini API key as an environment variable.
              </p>
              <p className="mt-3 text-gray-300">
                In your hosting platform's settings (e.g., Vercel, Netlify, Google Cloud), find the section for "Environment Variables" and add a new one:
              </p>
              <div className="my-4 p-3 bg-gray-900 rounded-md text-sm font-mono">
                <span className="text-gray-400">Variable Name:</span> <strong className="text-white">API_KEY</strong><br/>
                <span className="text-gray-400">Variable Value:</span> <strong className="text-white">[Your_Secret_Gemini_API_Key]</strong>
              </div>
               <p className="mt-2 text-gray-400 text-sm">
                After adding the variable, you may need to redeploy your application for the change to take effect.
              </p>
            </div>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'mood':
        return <MoodQuoteView />;
      case 'game':
        return <GameView />;
      case 'themed':
        return <ThemedQuoteView />;
      case 'global':
        return <GlobalQuoteView />;
      default:
        return <MoodQuoteView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <NavBar activeView={activeView} setActiveView={setActiveView} />
          <div className="mt-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 sm:p-8 shadow-2xl shadow-indigo-900/20 min-h-[400px]">
            {renderView()}
          </div>
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Gemini. Designed for inspiration.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;