
import React, { useState, useCallback } from 'react';
import type { Quote, Mood } from '../../types';
import { MOODS } from '../../types';
import { generateQuoteByMood } from '../../services/geminiService';
import QuoteCard from '../QuoteCard';
import Spinner from '../Spinner';

const MoodQuoteView: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const getQuote = useCallback(async (mood: Mood) => {
    setLoading(true);
    setError(null);
    setQuote(null);
    setSelectedMood(mood);

    try {
      const newQuote = await generateQuoteByMood(mood);
      setQuote(newQuote);
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-gray-200">How are you feeling today?</h2>
      <p className="mt-2 text-gray-400">Select a mood to get a fitting quote.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {MOODS.map((mood) => (
          <button
            key={mood}
            onClick={() => getQuote(mood)}
            disabled={loading}
            className={`px-5 py-2.5 font-medium rounded-lg text-sm transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800
              ${selectedMood === mood ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
            `}
          >
            {mood}
          </button>
        ))}
      </div>
      <div className="mt-8 w-full min-h-[200px] flex items-center justify-center">
        {loading && <Spinner />}
        {error && <p className="text-red-400">{error}</p>}
        {quote && <QuoteCard quote={quote} />}
      </div>
    </div>
  );
};

export default MoodQuoteView;
