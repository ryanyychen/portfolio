'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

const modes = [
  { key: 'light', label: 'Light', icon: Sun },
  { key: 'system', label: 'System', icon: Monitor },
  { key: 'dark', label: 'Dark', icon: Moon },
];

export default function ThemeSwitcher() {
  const [selected, setSelected] = useState('system');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored && modes.some(mode => mode.key === stored)) setSelected(stored);
    } catch { /* System mode also works when storage is unavailable. */ }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => document.documentElement.classList.toggle('dark', selected === 'dark' || (selected === 'system' && media.matches));
    apply();
    if (selected === 'system') {
      media.addEventListener('change', apply);
      return () => media.removeEventListener('change', apply);
    }
  }, [selected]);

  return (
    <div className="theme-switcher" role="group" aria-label="Color theme">
      {modes.map(({ key, label, icon: Icon }) => (
        <button key={key} title={`${label} theme`} aria-label={`${label} theme`} aria-pressed={selected === key} onClick={() => {
          setSelected(key);
          try { localStorage.setItem('theme', key); } catch { /* Keep the choice for this visit. */ }
        }}><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></button>
      ))}
    </div>
  );
}
