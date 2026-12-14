'use client';

import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-6 z-[1000] w-12 h-12 rounded-full flex items-center justify-center bg-[var(--button)] hover:bg-[var(--button-hover)] text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-colors"
    >
      {/* CSS decides which icon shows, so it's correct on first paint */}
      {/* (wrapped in spans because MUI's own display style overrides `hidden`) */}
      <span className="hidden dark:flex">
        <LightModeIcon />
      </span>
      <span className="flex dark:hidden">
        <DarkModeIcon />
      </span>
    </button>
  );
}
