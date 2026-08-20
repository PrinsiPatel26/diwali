import React from 'react';
import { TOTAL_SPINS } from '../data/rewards';

interface SpinCounterProps {
  spinsLeft: number;
}

export function SpinCounter({ spinsLeft }: SpinCounterProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p
        className="rounded-full border border-gold-400/60 bg-plum-900/70 px-5 py-2 text-center font-sans text-xs font-bold uppercase tracking-[0.22em] text-gold-100 backdrop-blur-sm sm:text-sm sm:tracking-[0.3em]"
        aria-live="polite">
        
        You have <span className="text-gold-300">{spinsLeft}</span>{' '}
        {spinsLeft === 1 ? 'spin' : 'spins'} left
      </p>

      <div className="flex items-center gap-2" aria-hidden="true">
        {Array.from({ length: TOTAL_SPINS }, (_, i) => {
          const used = i >= spinsLeft;
          return (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full transition-colors duration-200 ease-out"
              style={{
                backgroundColor: used ? 'rgba(255,226,150,0.18)' : '#FFD24D',
                boxShadow: used ? 'none' : '0 0 10px rgba(255,214,102,0.8)'
              }} />);


        })}
      </div>
    </div>);

}