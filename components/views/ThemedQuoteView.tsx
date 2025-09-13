
import React, { useState, useCallback, ChangeEvent } from 'react';
import type { Quote, Theme } from '../../types';
import { THEMES } from '../../types';
import { generateThemedQuote } from '../../services/geminiService';
import QuoteCard from '../QuoteCard';
import Spinner from '../Spinner';

const ThemedQuoteView: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);

  const getQuote = useCallback(async (theme: Theme) => {
    setLoading(true);
    setError(null);
    setQuote(null);
    setSelectedTheme(theme);
    try {
      const newQuote = await generateThemedQuote(theme);
      setQuote(newQuote);
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleThemeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const theme = event.target.value as Theme;
    setSelectedTheme(theme);
  };
  
  const handleGenerateClick = () => {
    if (selectedTheme) {
      getQuote(selectedTheme);
    }
  };


  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-gray-200">Themed Inspiration</h2>
      <p className="mt-2 text-gray-400">Select a theme to explore quotes.</p>
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
        <select
          value={selectedTheme}
          onChange={handleThemeChange}
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {THEMES.map((theme) => (
            <option key={theme} value={theme}>
              {theme}
            </option>
          ))}
        </select>
        <button
          onClick={handleGenerateClick}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate
        </button>
      </div>
      <div className="mt-8 w-full min-h-[200px] flex items-center justify-center">
        {loading && <Spinner />}
        {error && <p className="text-red-400">{error}</p>}
        {quote && <QuoteCard quote={quote} />}
      </div>
    </div>
  );
};

export default ThemedQuoteView;
