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

  // FIX: As per the guidelines, the API key is assumed to be present and valid.
  // The UI for handling a missing API key has been removed.
  // This also resolves the error "Property 'env' does not exist on type 'ImportMeta'".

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
