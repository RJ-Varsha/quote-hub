
import React, { useState, useCallback } from 'react';
import type { Quote } from '../../types';
import { generateQuoteForGame } from '../../services/geminiService';
import Spinner from '../Spinner';

const GameView: React.FC = () => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'revealed'>('idle');
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [guess, setGuess] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const startGame = useCallback(async () => {
    setLoading(true);
    setError(null);
    setQuote(null);
    setGameState('playing');
    setGuess('');
    setIsCorrect(null);

    try {
      const gameQuote = await generateQuoteForGame();
      setQuote(gameQuote);
    } catch (err) {
      setError('Failed to start game. Please try again.');
      setGameState('idle');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote || !quote.author) return;

    const correct = guess.trim().toLowerCase() === quote.author.toLowerCase();
    setIsCorrect(correct);
    if (correct) {
      setScore(s => s + 10);
    }
    setGameState('revealed');
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-semibold text-gray-200">Guess the Author</h2>
      <p className="mt-2 text-gray-400">Current Score: <span className="font-bold text-cyan-400">{score}</span></p>

      <div className="mt-6 w-full min-h-[250px]">
        {gameState === 'idle' && (
          <button
            onClick={startGame}
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          >
            Start New Game
          </button>
        )}

        {loading && <Spinner />}
        {error && <p className="text-red-400">{error}</p>}
        
        {gameState !== 'idle' && !loading && quote && (
          <div className="w-full animate-fade-in">
            <p className="text-xl sm:text-2xl italic text-gray-300 font-serif">"{quote.text}"</p>
            {gameState === 'playing' && (
              <form onSubmit={handleGuess} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <input
                  type="text"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="Who said this?"
                  className="w-full sm:w-auto flex-grow bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button type="submit" className="w-full sm:w-auto px-5 py-2.5 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors">
                  Guess
                </button>
              </form>
            )}

            {gameState === 'revealed' && (
              <div className="mt-6 text-lg">
                <p>The author is: <strong className="text-indigo-400">{quote.author}</strong></p>
                {isCorrect === true && <p className="mt-2 text-green-400 font-bold">Your guess was correct! +10 points</p>}
                {isCorrect === false && <p className="mt-2 text-red-400 font-bold">Sorry, that's not right.</p>}
                <button
                  onClick={startGame}
                  className="mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300"
                >
                  Play Again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GameView;
