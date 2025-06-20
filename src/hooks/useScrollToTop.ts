import { useCallback } from 'react';

export function useScrollToTop(selector?: string) {
  return useCallback(() => {
    if (selector) {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selector]);
} 