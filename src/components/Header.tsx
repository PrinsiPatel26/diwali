import React from 'react';
import { SparklesIcon } from 'lucide-react';

export function Header() {
  return (
    <header className="relative z-10 flex flex-col items-center text-center">
      <p className="flex items-center gap-2 rounded-full border border-gold-400/50 bg-plum-900/60 px-4 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold-200 sm:text-xs">
        <SparklesIcon className="h-3.5 w-3.5" />
        Special Diwali Offer
      </p>

      <h1 className="mt-4 font-display leading-[0.95]">
        <span
          className="text-gold block text-[clamp(2.75rem,11vw,6.5rem)]"
          style={{ filter: 'drop-shadow(0 6px 18px rgba(255,170,40,0.45))' }}>
          
          Diwali
        </span>
        <span
          className="text-gold block text-[clamp(2.75rem,11vw,6.5rem)]"
          style={{ filter: 'drop-shadow(0 6px 18px rgba(255,170,40,0.45))' }}>
          
          Dhamaka
        </span>
      </h1>

      <div className="relative mt-6 max-w-full">
        <div
          className="gold-edge relative rounded-md px-6 py-2.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] sm:px-10 sm:py-3"
          style={{ clipPath: 'polygon(0 0, 100% 0, 96% 50%, 100% 100%, 0 100%, 4% 50%)' }}>
          
          <span className="block font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.22em] text-plum-950 sm:text-base sm:tracking-[0.3em]">
            Spin &amp; Win Exciting Offers
          </span>
        </div>
      </div>
    </header>);

}