
import React, { useState, useCallback, ChangeEvent } from 'react';
import type { Quote, Language } from '../../types';
import { LANGUAGES } from '../../types';
import { generateTranslatedQuote } from '../../services/geminiService';
import QuoteCard from '../QuoteCard';
import Spinner from '../Spinner';

const GlobalQuoteView: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(LANGUAGES[0]);

  const getQuote = useCallback(async (language: Language) => {
    setLoading(true);
    setError(null);
    setQuote(null);
    setSelectedLanguage(language);
    try {
      const newQuote = await generateTranslatedQuote(language);
      setQuote(newQuote);
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const language = event.target.value as Language;
    setSelectedLanguage(language);
  };

  const handleGenerateClick = () => {
    if (selectedLanguage) {
      getQuote(selectedLanguage);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-gray-200">Global Wisdom</h2>
      <p className="mt-2 text-gray-400">Discover proverbs from around the world.</p>
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
        <select
          value={selectedLanguage}
          onChange={handleLanguageChange}
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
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

export default GlobalQuoteView;
