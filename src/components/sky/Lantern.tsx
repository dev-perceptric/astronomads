'use client';

import { useEffect } from 'react';

/**
 * Light that follows the pointer over any ornate box. It marks the box under the pointer with data-lit
 * and keeps --mx, --my (where the light falls) and --rx, --ry (a slight tilt, for links only) on it;
 * site.css does the rest. Nothing runs on touch screens or under reduced motion.
 */
export default function Lantern() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const ornate = new WeakMap<Element, boolean>();
    const isOrnate = (el: Element) => {
      let v = ornate.get(el);
      if (v === undefined) {
        // A box with a picture of its own keeps it; the tarot cards only tilt.
        v =
          el.hasAttribute('data-tilt') ||
          (getComputedStyle(el).backgroundImage === 'none' &&
            (el.classList.contains('nm-bracket') || [undefined, '::after'].some((part) => getComputedStyle(el, part).borderImageSource.includes('/frame-'))));
        ornate.set(el, v);
      }
      return v;
    };
    let lit: HTMLElement | null = null;
    let frame = 0;
    const clear = () => {
      lit?.removeAttribute('data-lit');
      lit = null;
    };
    const move = (e: PointerEvent) => {
      if (frame) return;
      const { clientX, clientY, target } = e;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let el = target instanceof Element ? target : null;
        while (el && !isOrnate(el)) el = el.classList.contains('nm-root') ? null : el.parentElement;
        if (el !== lit) {
          clear();
          lit = el as HTMLElement | null;
          lit?.setAttribute('data-lit', lit.matches('a, [data-tilt]') ? 'tilt' : '');
        }
        if (!lit) return;
        const b = lit.getBoundingClientRect();
        const x = clientX - b.left;
        const y = clientY - b.top;
        const ease = Math.min(5, 1600 / b.width);
        lit.style.setProperty('--mx', `${Math.round(x)}px`);
        lit.style.setProperty('--my', `${Math.round(y)}px`);
        lit.style.setProperty('--rx', `${((0.5 - y / b.height) * ease).toFixed(2)}deg`);
        lit.style.setProperty('--ry', `${((x / b.width - 0.5) * ease).toFixed(2)}deg`);
      });
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', clear);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', clear);
      clear();
    };
  }, []);
  return null;
}
