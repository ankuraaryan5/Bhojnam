import React, { useState, useEffect } from 'react';

function BGToggle() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement; // <html>

    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="px-4 py-2 text-sm font-semibold text-white transition-all transform rounded-full shadow-md bg-indigo-600 hover:bg-indigo-500 hover:scale-105 active:scale-95 focus:outline-none"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}

export default BGToggle;