import { useEffect, useState } from 'react';

const getInitialMode = () => {
  const stored = localStorage.getItem('theme');
  if (stored) {
    return stored === 'dark';
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches || false;
};

const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((current) => !current);

  return {
    isDarkMode,
    toggleDarkMode,
  };
};

export default useDarkMode;
