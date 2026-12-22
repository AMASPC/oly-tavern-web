'use client';

import React from 'react';
import { useTavernDay } from './useTavernDay';
import { businessInfo } from '../data/business';
import { coreSpecials, weeklyRituals } from '../data/rituals';

export default function Hero() {
  const currentDay = useTavernDay();
  const todayRitual = currentDay ? weeklyRituals.find((r) => r.day === currentDay) : null;

  return (
    <header
      id="top"
      className="relative flex flex-col items-center justify-center pt-28 pb-20 px-6 text-center overflow-hidden border-b border-stone-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-amber-900/15 via-stone-950 to-stone-950 -z-10" />

      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-block px-4 py-1.5 border border-amber-500/30 text-amber-500 font-bold uppercase tracking-[0.35em] text-[10px]">
            2020 Pacific Ave SE • Olympia, WA • 21+ Neighborhood Tavern
          </div>

          {todayRitual && (
            <a
              href="#rituals"
              className="group flex items-center gap-3 px-4 py-2 bg-amber-500/10 border border-amber-500/25 hover:border-amber-500/60 transition-all rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">
                Today ({todayRitual.day}): {todayRitual.title}
              </span>
            </a>
          )}
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-[0.88] uppercase text-stone-100">
          The <br />
          <span className="text-amber-500">Town Tavern.</span>
        </h1>

        <p className="text-xl md:text-3xl text-stone-300 font-medium italic">
          &ldquo;{businessInfo.tagline}&rdquo;
        </p>

        <p className="max-w-2xl mx-auto text-sm md:text-base text-stone-400 leading-relaxed">
          Cold drinks, full bar, Bar Bites &amp; Baskets, and Olympia&apos;s friendliest no-pretense crowd.
          Open <strong className="text-stone-200">10:00 AM to 2:00 AM</strong> every single day on Pacific Ave.
        </p>
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl">
        <a
          href={businessInfo.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center bg-amber-500 text-stone-950 px-10 py-4 font-black text-base md:text-lg uppercase tracking-widest hover:bg-amber-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.2)]"
        >
          Get Directions
        </a>
        <a
          href={businessInfo.phoneHref}
          className="w-full sm:w-auto inline-flex items-center justify-center border border-stone-700 hover:border-amber-500 text-stone-200 hover:text-amber-500 px-8 py-4 font-black text-base md:text-lg uppercase tracking-widest transition-all"
        >
          Call {businessInfo.phoneDisplay}
        </a>
      </div>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-stone-300">
        Free customer parking • Wheelchair-accessible entrance • Credit and debit cards accepted • ATM on site
      </p>

      <section
        id="specials"
        aria-label="Signature Tavern Specials"
        className="mt-20 max-w-6xl w-full mx-auto text-left"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreSpecials.map((item) => (
            <div
              key={item.title}
              className="p-8 bg-stone-900/40 border border-stone-800 hover:border-amber-500/50 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 bg-amber-500/10 px-3 py-1 border border-amber-500/20">
                  {item.badge}
                </span>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-stone-100">
                  {item.title}
                </h2>
                <p className="text-xs font-black uppercase tracking-widest text-amber-400">
                  {item.schedule}
                </p>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </header>
  );
}
