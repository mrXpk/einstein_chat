
import React, { useEffect, useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { Landing } from './components/Landing';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const [started, setStarted] = useState(false);

  return (
    <div className="flex flex-col h-screen app-surface cosmic-bg vignette sans-modern">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1 overflow-hidden">
        {started ? (
          <ChatInterface />
        ) : (
          <Landing onStart={() => setStarted(true)} />
        )}
      </main>
    </div>
  );
};

export default App;
