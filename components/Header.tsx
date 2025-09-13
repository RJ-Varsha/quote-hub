
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <SparklesIcon className="w-10 h-10 text-indigo-400" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 text-transparent bg-clip-text">
          AI Quote Hub
        </h1>
        <SparklesIcon className="w-10 h-10 text-cyan-400" />
      </div>
      <p className="mt-3 text-lg text-gray-400">
        Your daily dose of AI-powered inspiration and fun.
      </p>
    </header>
  );
};

export default Header;
