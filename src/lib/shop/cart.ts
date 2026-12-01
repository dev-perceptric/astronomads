'use client';

import { useEffect, useState } from 'react';
import { MAX_QTY, type CartLine } from './catalog';

/** The cart lives in this browser (localStorage), shared by the header badge, the shop and the cart page. */
const KEY = 'astronomads.cart';
let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (lines) return lines;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    lines = Array.isArray(raw) ? raw.filter((x) => typeof x?.id === 'string' && Number.isInteger(x?.qty) && x.qty > 0) : [];
  } catch {
    lines = [];
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: the cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

export function addToCart(id: string, qty = 1) {
  const now = read();
  const had = now.find((l) => l.id === id);
  write(had ? now.map((l) => (l.id === id ? { id, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) : [...now, { id, qty: Math.min(MAX_QTY, qty) }]);
}

export function setQty(id: string, qty: number) {
  write(qty < 1 ? read().filter((l) => l.id !== id) : read().map((l) => (l.id === id ? { id, qty: Math.min(MAX_QTY, qty) } : l)));
}

export const clearCart = () => write([]);

/** The cart lines, and the number of items for the header badge. Empty until the page has loaded. */
export function useCart(): { lines: CartLine[]; count: number; ready: boolean } {
  const [state, setState] = useState<{ lines: CartLine[]; ready: boolean }>({ lines: [], ready: false });
  useEffect(() => {
    const update = () => setState({ lines: read(), ready: true });
    update();
    listeners.add(update);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      lines = null;
      update();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(update);
      window.removeEventListener('storage', onStorage);
    };
  }, []);
  return { ...state, count: state.lines.reduce((n, l) => n + l.qty, 0) };
}
