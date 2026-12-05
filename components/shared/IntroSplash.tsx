'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from '@/components/shared/BrandLogo';

const INTRO_KEY = 'hellocare-intro-seen';

export function IntroSplash() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      const seen = window.sessionStorage.getItem(INTRO_KEY);
      if (!seen) {
        setVisible(true);
        window.sessionStorage.setItem(INTRO_KEY, '1');
        const timer = window.setTimeout(() => setVisible(false), 1400);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#EAF2FF] to-white px-6 dark:from-[#0A1426] dark:to-[#0F1E3A]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col items-center gap-8 text-center"
          >
            <BrandLogo size="lg" className="scale-150 sm:scale-[2]" />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="text-sm font-medium tracking-wide text-[#0E2A5C]/80 dark:text-[#E8F0FF]/80"
            >
              Care Today. Healthier Tomorrow.
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
