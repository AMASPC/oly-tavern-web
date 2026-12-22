import React from 'react';
import { tavernMenu, barOfferings } from '../data/menus';

export default function MenuSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 space-y-24" id="menu">
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#a8a29e]">
              Fryer Baskets &amp; Chili
            </span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic mt-2">
              Bar Bites &amp; Baskets
            </h2>
          </div>
          <span className="text-amber-500 font-bold uppercase tracking-widest text-xs md:text-sm">
            Served Daily
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
          {tavernMenu.map((item) => (
            <div
              key={item.name}
              className="flex justify-between items-baseline gap-4 border-b border-stone-900 pb-4 hover:border-amber-500/30 transition-colors"
            >
              <div className="space-y-1">
                <h3 className="text-lg md:text-2xl font-black uppercase tracking-tight text-stone-100">
                  {item.name}
                </h3>
                {item.detail && (
                  <p className="text-stone-400 text-sm italic">{item.detail}</p>
                )}
                {item.extra && (
                  <p className="text-amber-500/80 text-[11px] uppercase font-bold tracking-widest">
                    {item.extra}
                  </p>
                )}
              </div>
              <span className="text-lg md:text-2xl font-black text-amber-500 whitespace-nowrap">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-8 md:p-12 bg-stone-900/30 border border-stone-800 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic text-amber-500">
            Full Bar &amp; Specials
          </h3>
          <span className="text-xs font-bold uppercase tracking-widest text-stone-400">
            10:00 AM – 2:00 AM • 365 Days
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {barOfferings.map((item) => (
            <div key={item.title} className="space-y-2">
              <h4 className="text-lg font-black uppercase tracking-tight text-stone-100">
                {item.title}
              </h4>
              <p className="text-sm text-stone-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}