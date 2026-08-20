import React from 'react';
import { Diya } from './Diya';

export function Footer() {
  return (
    <footer className="relative z-10 flex flex-col items-center text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <Diya className="w-10 shrink-0 sm:w-14" flameDelay="0.2s" />
        <h2
          className="text-gold font-display text-[clamp(1.75rem,7vw,3.5rem)] leading-tight"
          style={{ filter: 'drop-shadow(0 4px 14px rgba(255,170,40,0.4))' }}>
          
          Happy Diwali!
        </h2>
        <Diya className="w-10 shrink-0 sm:w-14" flameDelay="0.8s" />
      </div>

      <p className="mt-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-gold-100/70 sm:text-xs sm:tracking-[0.4em]">
        Festival of Lights, Joy &amp; Prosperity
      </p>
    </footer>);

}