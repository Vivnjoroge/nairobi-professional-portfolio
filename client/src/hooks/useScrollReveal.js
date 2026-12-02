import { useEffect } from 'react';

/**
 * Observes elements with [data-reveal] and marks them revealed on intersection.
 * Automatically picks up async-loaded items via MutationObserver.
 */
export function useScrollReveal(triggerKey) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.classList.contains('low-data'));

    const revealAll = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.setAttribute('data-revealed', 'true');
      });
    };

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealAll();
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );

    const observeTargets = () => {
      document.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.setAttribute('data-revealed', 'true');
        } else {
          io.observe(el);
        }
      });
    };

    observeTargets();

    const mo = new MutationObserver(() => observeTargets());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [triggerKey]);
}
