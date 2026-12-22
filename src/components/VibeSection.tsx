import React from 'react';
import { businessInfo } from '../data/business';

export default function VibeSection() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-28">
      <section className="text-center space-y-10" id="vibe">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">
            Absolutely No Pretense.
          </h2>
          <p className="text-xl md:text-3xl text-stone-300 font-serif italic leading-relaxed">
            &ldquo;A classic Pacific Ave hole-in-the-wall where the crowd is tight-knit, the drinks are classic, and everybody gets a straightforward welcome. Whether you&apos;re ripping pull tabs, chalking a cue on Free Pool Sunday, playing Wednesday Bar Bingo, or grabbing Bar Bites &amp; Baskets after shift, you&apos;ll fit right in.&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] font-black uppercase tracking-[0.35em] text-amber-500/80 max-w-4xl mx-auto leading-loose">
          <span>Full Liquor Bar</span>
          <span className="text-stone-700">•</span>
          <span>Wednesday Bar Bingo</span>
          <span className="text-stone-700">•</span>
          <span>Free Pool Sundays</span>
          <span className="text-stone-700">•</span>
          <span>Pull Tabs &amp; Punchboards</span>
          <span className="text-stone-700">•</span>
          <span>Golden Tee Golf</span>
            <span>One dart board</span>
            <span>Covered outdoor smoking area</span>
          <span className="text-stone-700">•</span>
          <span>AMI Play Jukebox</span>
          <span className="text-stone-700">•</span>
          <span>Snacks &amp; Smokes Vending</span>
        </div>
      </section>

      <section
        id="facts"
        aria-labelledby="facts-heading"
        className="p-8 md:p-12 bg-stone-900/25 border border-stone-800 space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#a8a29e]">
              Official Tavern Info
            </span>
            <h2
              id="facts-heading"
              className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic mt-1"
            >
              Tavern Facts &amp; Straight Answers
            </h2>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#a8a29e]">
            Verified {businessInfo.lastVerified}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed">
          <div className="space-y-2">
            <h3 className="text-base font-black uppercase tracking-wide text-amber-500">
              Where is The Town Tavern located and what are the hours?
            </h3>
            <p className="text-stone-300">
              <strong>The Town Tavern</strong> is located at{' '}
              <strong>2020 Pacific Ave SE, Olympia, WA 98506</strong>. We are open{' '}
              <strong>10:00 AM to 2:00 AM daily</strong>, 365 days a year. Call the bar directly at{' '}
              <a href={businessInfo.phoneHref} className="text-amber-400 underline">
                {businessInfo.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-black uppercase tracking-wide text-amber-500">
              When are Happy Hour, Bar Bingo, and Free Pool?
            </h3>
            <p className="text-stone-300">
              We run two daily happy hours seven days a week:{' '}
              <strong>Pull Tabs Happy Hour from 10:00 AM – 3:00 PM</strong> and{' '}
              <strong>Drink Happy Hour from 3:00 PM – 7:00 PM</strong>.{' '}
              <strong>Bar Bingo</strong> is free to play every <strong>Wednesday at 6:30 PM</strong>, and{' '}
              our pool table is <strong>free from 10 AM Sunday until 2 AM Monday</strong>.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-black uppercase tracking-wide text-amber-500">
              What food is on the menu?
            </h3>
            <p className="text-stone-300">
              Our <strong>Bar Bites &amp; Baskets</strong> menu (wings, chicken strips, fish n&apos; chips,
              mozzarella sticks, jalapeño poppers, chili bowls, corn dogs, fries, tots, and JoJos) is
              available daily. For late-night food orders, call <a href={businessInfo.phoneHref} className="text-amber-400 underline">{businessInfo.phoneDisplay}</a> to check kitchen availability. Last call is at 1:45 AM.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-black uppercase tracking-wide text-amber-500">
              Is it &ldquo;The Town Tavern&rdquo; or &ldquo;The Towne Tavern&rdquo;? (21+ &amp; Official Site)
            </h3>
            <p className="text-stone-300">
              The official name is <strong>The Town Tavern</strong> (spelled <em>Town</em> without an
              &ldquo;e&rdquo;, occasionally listed as &ldquo;The Towne Tavern&rdquo; on older directories).
              We are a <strong>21+ neighborhood tavern</strong> in Olympia, Washington. We currently have no official Facebook or Instagram pages.{' '}
              <strong>olytavern.com</strong> is our official website.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}