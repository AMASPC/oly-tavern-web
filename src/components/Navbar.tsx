'use client';

import React, { useEffect, useRef, useState } from 'react';
import { businessInfo } from '../data/business';

const links = [
  ['#specials', 'Daily Specials'],
  ['#rituals', 'Weekly Schedule'],
  ['#menu', 'Bar Bites & Baskets'],
  ['#facts', 'Tavern Facts'],
  ['#location', 'Hours & Directions'],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia('(min-width: 68rem)');
    function close() { setOpen(false); }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    }
    function outside(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) close();
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    window.addEventListener('hashchange', close);
    wide.addEventListener('change', close);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      window.removeEventListener('hashchange', close);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  function jump(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    setOpen(false);
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  return (
    <nav ref={nav} aria-label="Primary Navigation"
      className="tav-nav fixed top-0 w-full z-50 bg-stone-950/90 backdrop-blur-md border-b border-stone-800/70">
      <a className="tav-skip" href="#top" onClick={jump}>Skip to content</a>
      <div className="tav-row max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" onClick={jump}
          className="tav-brand text-amber-500 font-black uppercase tracking-tighter text-lg sm:text-xl whitespace-nowrap">
          {businessInfo.name}
        </a>
        <div className="tav-wide flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">
          <a href="#specials" className="hover:text-amber-500 transition-colors">Specials</a>
          <a href="#rituals" className="hover:text-amber-500 transition-colors">Schedule</a>
          <a href="#menu" className="hover:text-amber-500 transition-colors">Bar Bites &amp; Baskets</a>
          <a href="#facts" className="hover:text-amber-500 transition-colors">Facts</a>
          <a href="#location" className="hover:text-amber-500 transition-colors">Visit</a>
        </div>
        <a href={businessInfo.phoneHref} onClick={() => setOpen(false)}
          className="tav-call px-3 py-1.5 border border-amber-500/40 text-amber-500 hover:bg-amber-500 hover:text-stone-950 transition-colors text-[11px] font-black uppercase tracking-widest whitespace-nowrap">
          <span className="tav-wide">{businessInfo.phoneDisplay}</span>
          <span className="tav-small">Call</span>
        </a>
        <a className="tav-small tav-directions" href={businessInfo.directionsUrl}
          onClick={() => setOpen(false)} target="_blank" rel="noopener noreferrer">Directions</a>
        <button ref={toggle} type="button" className="tav-small tav-toggle"
          aria-expanded={open} aria-controls="tav-links" onClick={() => setOpen(value => !value)}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M3 3l10 10M3 13L13 3' : 'M2 3h12M2 8h12M2 13h12'} />
          </svg>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="tav-links" hidden={!open}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={jump}>{label}</a>)}
      </div>
    </nav>
  );
}
