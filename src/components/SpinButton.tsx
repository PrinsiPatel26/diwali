import React from 'react';
import { ArrowRightIcon, Loader2Icon } from 'lucide-react';

interface SpinButtonProps {
  onSpin: () => void;
  isSpinning: boolean;
  spinsLeft: number;
}

export function SpinButton({ onSpin, isSpinning, spinsLeft }: SpinButtonProps) {
  const outOfSpins = spinsLeft <= 0;
  const disabled = isSpinning || outOfSpins;

  const label = isSpinning ? 'Spinning…' : outOfSpins ? 'No spins left' : 'Spin now';

  return (
    <button
      type="button"
      onClick={onSpin}
      disabled={disabled}
      className={[
      'group relative w-full max-w-xs rounded-full border-[3px] px-8 py-4 font-sans text-base font-extrabold uppercase tracking-[0.18em] outline-none transition-[transform,box-shadow,background-color] duration-150 ease-out sm:max-w-sm sm:text-lg',
      'focus-visible:ring-4 focus-visible:ring-gold-200/60',
      outOfSpins ?
      'cursor-not-allowed border-gold-600/40 bg-plum-800/80 text-gold-200/50' :
      'border-gold-600 text-plum-950 shadow-[0_14px_28px_-10px_rgba(0,0,0,0.9)]',
      !disabled && 'hover:scale-[1.03] active:scale-[0.97]',
      isSpinning && 'cursor-wait opacity-90'].

      filter(Boolean).
      join(' ')}
      style={
      outOfSpins ?
      undefined :
      {
        backgroundImage: 'linear-gradient(180deg,#FFF3C0 0%,#FFD24D 42%,#E8A317 100%)',
        boxShadow: '0 14px 28px -10px rgba(0,0,0,0.9), 0 0 32px rgba(255,196,71,0.35)'
      }
      }>
      
      <span className="flex items-center justify-center gap-2.5">
        {isSpinning && <Loader2Icon className="h-5 w-5 animate-spin" />}
        {label}
        {!isSpinning && !outOfSpins &&
        <ArrowRightIcon className="h-5 w-5 transition-transform duration-150 ease-out group-hover:translate-x-1" />
        }
      </span>
    </button>);

}