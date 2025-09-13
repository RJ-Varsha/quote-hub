
import React, { useState } from 'react';
import type { Quote } from '../types';
import { SpeakerIcon } from './icons/SpeakerIcon';
import { FireIcon } from './icons/FireIcon';
import { LaughIcon } from './icons/LaughIcon';
import { HeartIcon } from './icons/HeartIcon';

interface QuoteCardProps {
  quote: Quote | null;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote }) => {
  const [reactions, setReactions] = useState({ fire: 0, laugh: 0, heart: 0 });

  if (!quote) {
    return null;
  }

  const handleSpeak = () => {
    if ('speechSynthesis' in window && quote.text) {
      const utterance = new SpeechSynthesisUtterance(`${quote.text} by ${quote.author || 'Unknown'}`);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser.');
    }
  };
  
  const handleReaction = (reaction: keyof typeof reactions) => {
    setReactions(prev => ({ ...prev, [reaction]: prev[reaction] + 1 }));
  }

  return (
    <div className="animate-fade-in bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg relative transition-all duration-300 hover:border-indigo-500/50">
      <p className="text-2xl sm:text-3xl italic text-cyan-300 font-serif">
        "{quote.text}"
      </p>
      <p className="text-right mt-4 text-lg text-indigo-300 font-medium">
        - {quote.author || 'Unknown'}
      </p>
      <div className="mt-6 pt-4 border-t border-gray-700 flex justify-between items-center">
        <div className="flex gap-2 sm:gap-4">
          <button onClick={() => handleReaction('fire')} className="flex items-center gap-1 text-gray-400 hover:text-orange-400 transition-colors">
            <FireIcon /> {reactions.fire}
          </button>
           <button onClick={() => handleReaction('laugh')} className="flex items-center gap-1 text-gray-400 hover:text-yellow-400 transition-colors">
            <LaughIcon /> {reactions.laugh}
          </button>
           <button onClick={() => handleReaction('heart')} className="flex items-center gap-1 text-gray-400 hover:text-red-400 transition-colors">
            <HeartIcon /> {reactions.heart}
          </button>
        </div>
        <button
          onClick={handleSpeak}
          className="p-2 rounded-full bg-gray-700 hover:bg-indigo-600 text-gray-300 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          aria-label="Read quote aloud"
        >
          <SpeakerIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default QuoteCard;
