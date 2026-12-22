import React from 'react';
import { businessInfo } from '../data/business';

export default function Footer() {
  return (
    <footer className="bg-stone-950 py-20 px-6 border-t border-stone-800/70 mt-28" id="location">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 items-start">
        <div className="space-y-4">
          <h2 className="text-3xl font-black uppercase tracking-tighter text-amber-500 italic">
            {businessInfo.name}
          </h2>
          <address className="not-italic text-stone-300 text-base leading-relaxed font-bold">
            {businessInfo.streetAddress}
            <br />
            {businessInfo.city}, {businessInfo.state} {businessInfo.postalCode}
          </address>
          <p className="text-stone-300 font-black text-base">
            <a href={businessInfo.phoneHref} className="hover:text-amber-500 transition-colors">
              {businessInfo.phoneDisplay}
            </a>
          </p>
          <div className="pt-1 flex gap-6">
            <a
              href={businessInfo.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:text-amber-400 underline underline-offset-8 transition-colors text-xs font-black uppercase tracking-widest"
            >
              Get Directions
            </a>
            <a
              href={businessInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-amber-500 underline underline-offset-8 transition-colors text-xs font-bold uppercase tracking-widest"
            >
              Google Maps
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a8a29e]">
            Hours &amp; Daily Specials
          </span>
          <div className="text-stone-100 text-2xl md:text-3xl font-black italic leading-tight">
            10:00 AM — 2:00 AM
            <br />
            <span className="text-amber-500 uppercase text-xs not-italic font-black tracking-[0.25em]">
              Open 365 Days • 21+ Only
            </span>
          </div>
          <p className="text-xs text-stone-400 font-bold uppercase tracking-wider pt-2 leading-relaxed">
            Pull Tabs HH: 10am–3pm Daily
            <br />
            Drink HH: 3pm–7pm Daily
            <br />
            Wed Bar Bingo: 6:30pm • Sun: Free Pool
          </p>
        </div>

        <div className="md:text-right flex flex-col md:items-end gap-2">
          <span className="text-stone-400 text-xs font-bold">
            © {new Date().getFullYear()} {businessInfo.name} (Olympia, WA).
          </span>
          <span className="text-[#a8a29e] text-[11px] font-black uppercase tracking-[0.25em]">
            {businessInfo.tagline}.
          </span>
          <span className="text-[#a8a29e] text-[10px] uppercase tracking-widest pt-2">
            Official Site: olytavern.com • No Official Social Media
          </span>
        </div>
      </div>
    </footer>
  );
}