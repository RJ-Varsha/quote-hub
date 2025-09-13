
import React from 'react';
import type { View } from '../types';

interface NavBarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm sm:text-base font-medium rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 ${
        isActive
          ? 'bg-indigo-600 text-white shadow-lg'
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );
};

const NavBar: React.FC<NavBarProps> = ({ activeView, setActiveView }) => {
  return (
    <nav className="flex justify-center items-center gap-2 sm:gap-4 p-2 bg-gray-800 rounded-xl border border-gray-700">
      <NavButton
        label="Mood Quotes"
        isActive={activeView === 'mood'}
        onClick={() => setActiveView('mood')}
      />
      <NavButton
        label="Themed Quotes"
        isActive={activeView === 'themed'}
        onClick={() => setActiveView('themed')}
      />
       <NavButton
        label="Global Quotes"
        isActive={activeView === 'global'}
        onClick={() => setActiveView('global')}
      />
      <NavButton
        label="Guess the Author"
        isActive={activeView === 'game'}
        onClick={() => setActiveView('game')}
      />
    </nav>
  );
};

export default NavBar;
