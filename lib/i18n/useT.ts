'use client';

import { useLanguage } from './index';

export function useT() {
  const { dict } = useLanguage();
  return dict;
}
