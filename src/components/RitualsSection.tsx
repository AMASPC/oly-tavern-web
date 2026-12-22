'use client';

import React from 'react';
import { useTavernDay } from './useTavernDay';
import { weeklyRituals } from '../data/rituals';
import { businessInfo } from '../data/business';

export default function RitualsSection() {
  const currentDay = useTavernDay();
  const todayRitual = currentDay ? weeklyRituals.find((r) => r.day === currentDay) : null;
  const otherRituals = currentDay ? weeklyRituals.filter((r) => r.day !== currentDay) : weeklyRituals;

  return (
    <section id="rituals" className="max-w-6xl mx-auto px-6 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-8">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.3em] text-[#a8a29e]">
            7-Day Lineup
          </span>
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic mt-2">
            Weekly Rituals
          </h2>
        </div>
        <span className="text-stone-400 font-bold uppercase tracking-widest text-xs md:text-sm">
          Pull Tabs HH 10am–3pm • Drink HH 3pm–7pm Daily
        </span>
      </div>

      <div className="space-y-12">
        {todayRitual && (
          <div className="relative overflow-hidden bg-amber-500 text-stone-950 p-10 md:p-16 border-4 border-amber-400/60 shadow-[0_0_50px_rgba(245,158,11,0.12)]">
            <div className="inline-block mb-6 px-4 py-1 bg-stone-950 text-amber-500 text-xs font-black uppercase tracking-[0.3em]">
              Happening Today • {todayRitual.day}
            </div>

            <div className="max-w-3xl space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight text-stone-950">
                {todayRitual.title}
              </h3>
              <p className="text-lg md:text-xl font-semibold leading-relaxed max-w-2xl text-stone-950 mt-2">
                {todayRitual.detail}
              </p>
              <div className="inline-block px-5 py-2 bg-stone-950 text-amber-500 text-xs font-black uppercase tracking-widest mt-4">
                {todayRitual.highlight}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {otherRituals.map((ritual) => (
            <article
              key={ritual.day}
              className="p-8 bg-stone-900/25 border border-stone-800/80 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-amber-500 text-xs font-black uppercase tracking-[0.3em]">
                    {ritual.day}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#a8a29e]">
                    {ritual.highlight}
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight leading-tight text-stone-100">
                  {ritual.title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {ritual.detail}
                </p>
              </div>
            </article>
          ))}

          <div className="p-8 bg-stone-900/25 border border-stone-800/80 flex flex-col justify-between items-start hover:border-amber-500/40 transition-all">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">
                On The House
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight leading-none text-stone-100 italic">
                Guest Wi-Fi
              </h3>
              <p className="text-sm text-stone-400 pt-1">
                Settle in, check the scores, or queue up the AMI Play Jukebox.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 w-full space-y-1">
              <p className="text-xs font-bold text-[#a8a29e] uppercase tracking-widest">
                Network: <span className="text-stone-200">{businessInfo.wifiNetwork}</span>
              </p>
              <p className="text-xs font-bold text-[#a8a29e] uppercase tracking-widest">
                Password: <span className="text-stone-200">{businessInfo.wifiPass}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
