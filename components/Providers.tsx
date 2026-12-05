'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/lib/i18n';

export interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <LanguageProvider defaultLang="en">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default Providers;
