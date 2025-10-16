
import React from 'react';
import { EinsteinAvatar } from './EinsteinAvatar';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  return (
    <header className="header-surface shadow-sm border-b border-white/10 p-3 md:p-4 z-10 flex-shrink-0">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <EinsteinAvatar />
        </div>
        <h1 className="text-lg md:text-xl font-bold text-center serif-elegant">
          Chat with Einstein
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="px-3 py-1.5 text-sm rounded-full border border-white/20 hover:border-white/40 transition-colors"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  );
};
