'use client';

import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-8 h-8" />;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative w-12 h-6 rounded-full border border-border bg-panel flex items-center px-1 overflow-hidden group hover:border-accent transition-colors duration-300"
      aria-label="Toggle Theme"
    >
      <motion.div
        className="w-4 h-4 rounded-full bg-fg flex items-center justify-center relative z-10"
        initial={false}
        animate={{
          x: isDark ? 20 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {isDark ? (
          <Moon size={10} className="text-bg" />
        ) : (
          <Sun size={10} className="text-bg" />
        )}
      </motion.div>
    </button>
  );
}
