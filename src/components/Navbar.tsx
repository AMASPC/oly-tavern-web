'use client';

import React, { useEffect, useRef, useState } from 'react';
import { businessInfo } from '../data/business';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function close() { setOpen(false); }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { close(); toggle.current?.focus(); }
    }
    function outside(e: Event) {
      if (e.target instanceof Node && !nav.current?.contains(e.target)) close();
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label="Primary Navigation"
      className="fixed top-0 w-full z-50 bg-stone-950/95 backdrop-blur-md border-b border-stone-800">
      <a className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-amber-500 text-stone-950 px-3 py-2 z-50"
         href="#top">Skip to content</a>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="text-amber-500 font-black uppercase tracking-tighter text-lg sm:text-xl">
          {businessInfo.name}
        </a>

        <div className="flex items-center gap-2">
          <a href={businessInfo.directionsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-amber-500 text-stone-950 px-4 py-2 text-sm font-black uppercase tracking-wider hover:bg-amber-400 transition-colors">
            Directions
          </a>

          <button ref={toggle} type="button"
            className="inline-flex items-center justify-center border border-stone-700 text-stone-300 px-3 py-2"
            aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(v => !v)}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={open ? 'M4 4l10 10M4 14L14 4' : 'M3 5h12M3 9h12M3 13h12'} />
            </svg>
            <span className="ml-1 text-xs font-bold uppercase hidden sm:inline">Menu</span>
            <span className="sr-only sm:hidden">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-stone-800 bg-stone-950 px-4 py-3 space-y-1">
          <a href="#menu" onClick={() => setOpen(false)} className="block py-3 text-stone-200 font-semibold border-b border-stone-800">Bar Bites & Baskets</a>
          <a href="#rituals" onClick={() => setOpen(false)} className="block py-3 text-stone-200 font-semibold border-b border-stone-800">Today & Weekly</a>
          <a href="#facts" onClick={() => setOpen(false)} className="block py-3 text-stone-200 font-semibold border-b border-stone-800">Tavern Facts</a>
          <a href="#location" onClick={() => setOpen(false)} className="block py-3 text-stone-200 font-semibold">Hours & Location</a>
        </div>
      )}
    </nav>
  );
}
