import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(
      document.querySelectorAll('.reveal, .reveal-clip, .reveal-words')
    );

    if (!elements.length) return undefined;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const pending = new Set(elements);
    let observer = null;
    let rafId = 0;

    const revealElement = (el) => {
      el.classList.add('is-visible');
      pending.delete(el);
      observer?.unobserve(el);
    };

    const revealInOrAboveView = () => {
      const viewportLimit = window.innerHeight + 120;
      for (const el of pending) {
        if (!el.isConnected) {
          pending.delete(el);
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (el.getClientRects().length > 0 && rect.top <= viewportLimit) {
          revealElement(el);
        }
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '120px 0px 120px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        revealInOrAboveView();
      });
    };

    let isMounted = true;
    revealInOrAboveView();
    const settleTimer = window.setTimeout(() => {
      if (isMounted) revealInOrAboveView();
    }, 220);

    document.fonts?.ready?.then(() => {
      if (isMounted) revealInOrAboveView();
    });

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    window.addEventListener('hashchange', scheduleCheck);

    return () => {
      isMounted = false;
      window.clearTimeout(settleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.removeEventListener('hashchange', scheduleCheck);
      observer.disconnect();
    };
  }, []);
}
