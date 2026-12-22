'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

type Option<T extends string> = { value: T; label: string };

/**
 * A dropdown in the brand's engraved frame: a button that opens a list. Arrow keys, Home, End, typing a
 * letter, Enter and Escape all work, and focus stays on the button.
 */
export default function OrnateSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = 'Choose one',
  hideLabel,
}: {
  label: string;
  value: T | '';
  options: Option<T>[];
  onChange: (v: T) => void;
  placeholder?: string;
  hideLabel?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const chosen = options.findIndex((o) => o.value === value);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const show = () => {
    setActive(Math.max(0, chosen));
    setOpen(true);
  };
  const pick = (i: number) => {
    setOpen(false);
    if (options[i] && options[i].value !== value) onChange(options[i].value);
  };
  const onKey = (e: KeyboardEvent) => {
    const last = options.length - 1;
    if (e.key === 'Tab') return setOpen(false);
    if (e.key === 'Escape') return open && (e.stopPropagation(), setOpen(false));
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') pick(active);
    else if (e.key === 'ArrowDown') setActive((a) => Math.min(last, a + 1));
    else if (e.key === 'ArrowUp') setActive((a) => Math.max(0, a - 1));
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(last);
    else if (e.key.length === 1) {
      const next = options.findIndex((o, i) => i > active && o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      const hit = next >= 0 ? next : options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit >= 0) setActive(hit);
    } else return;
    e.preventDefault();
  };

  return (
    <div className="nm-select" ref={root}>
      <span className={hideLabel ? 'nm-select-hidden' : 'nm-select-label'} id={`${id}-label`}>
        {label}
      </span>
      <button
        type="button"
        className="nm-select-button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
      >
        <span id={`${id}-value`}>{chosen >= 0 ? options[chosen].label : placeholder}</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 3.500 13.300 10.700 20.500 12 13.300 13.300 12 20.500 10.700 13.300 3.500 12 10.700 10.700Z" />
        </svg>
      </button>
      {open && (
        <ul className="nm-select-list" role="listbox" id={`${id}-list`} aria-labelledby={`${id}-label`}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.value === value}
              data-active={i === active || undefined}
              style={{ ['--i' as string]: i }}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
