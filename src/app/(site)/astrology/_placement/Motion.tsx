'use client';

import { useEffect, useRef } from 'react';
import v from './scenes.module.css';

/**
 * Turns on the page's motion: anything marked data-reveal slides or flips in as it scrolls into view,
 * and a thin bar at the top shows how far you have read. Without JavaScript, or with reduced motion,
 * everything simply shows.
 */
export default function Motion() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((e) => (e.dataset.seen = 'true'));
    } else {
      root.dataset.motion = 'on';
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            (e.target as HTMLElement).dataset.seen = 'true';
            io.unobserve(e.target);
          }
        },
        { rootMargin: '0px 0px -12% 0px' },
      );
      els.forEach((e) => io.observe(e));
      var stop = () => io.disconnect();
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      stop?.();
      delete root.dataset.motion;
    };
  }, []);
  return <div ref={bar} className={v.progress} aria-hidden="true" />;
}
