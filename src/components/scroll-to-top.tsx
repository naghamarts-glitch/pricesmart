'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useAppStore } from '@/store/app-store';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { currentPage, language } = useAppStore();

  // Scroll to top on page change
  useEffect(() => {
    const scrollToTopOnNavigate = () => {
      // Try main element first (for dashboard pages with sidebar)
      const mainElement = document.querySelector('main');
      if (mainElement && mainElement.scrollTop > 0) {
        mainElement.scrollTo({ top: 0, behavior: 'smooth' });
      }
      // Also scroll the window (for landing and public pages)
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // Small delay to ensure the new page has rendered
    const timer = setTimeout(scrollToTopOnNavigate, 50);
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Show/hide button based on scroll position
  const checkScroll = useCallback(() => {
    const mainElement = document.querySelector('main');
    const mainScroll = mainElement?.scrollTop || 0;
    const windowScroll = window.scrollY || 0;
    const totalScroll = Math.max(mainScroll, windowScroll);

    if (totalScroll > 400) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, []);

  useEffect(() => {
    const mainElement = document.querySelector('main');

    // Check both main element and window scroll
    if (mainElement) {
      mainElement.addEventListener('scroll', checkScroll, { passive: true });
    }
    window.addEventListener('scroll', checkScroll, { passive: true });

    return () => {
      if (mainElement) {
        mainElement.removeEventListener('scroll', checkScroll);
      }
      window.removeEventListener('scroll', checkScroll);
    };
  }, [checkScroll]);

  const scrollToTop = () => {
    const mainElement = document.querySelector('main');
    // Scroll both main and window to cover all cases
    if (mainElement && mainElement.scrollTop > 0) {
      mainElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          onClick={scrollToTop}
          className="fixed bottom-8 end-8 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light text-navy shadow-[0_4px_20px_rgba(200,155,60,0.4)] hover:shadow-[0_6px_28px_rgba(200,155,60,0.55)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
          aria-label={language === 'ar' ? 'الرجوع لأعلى الصفحة' : 'Scroll to top'}
          title={language === 'ar' ? 'الرجوع لأعلى الصفحة' : 'Back to top'}
        >
          <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
