'use client';

import { useEffect, useRef, useState } from 'react';
import s from './zodiac.module.css';

/** Contents for the long read. Marks the section you're in. */
export default function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    // The section you're in is the last one whose heading has passed the upper part of the window.
    const mark = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let now = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) now = i.id;
      }
      setActive(now);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(mark);
    };
    mark();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);
  // A long list scrolls inside its own column, so the current line stays in sight.
  useEffect(() => {
    const col = box.current?.parentElement;
    const link = box.current?.querySelector<HTMLElement>('[aria-current]');
    if (!col || !link || col.scrollHeight <= col.clientHeight) return;
    col.scrollTop += link.getBoundingClientRect().top - col.getBoundingClientRect().top - col.clientHeight / 2;
  }, [active]);
  return (
    <nav ref={box} className={s.toc} aria-label="On this page">
      <p className={s.tocLabel}>On this page</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}>
              {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
