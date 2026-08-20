import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GiftIcon, PercentIcon, XIcon } from 'lucide-react';
import { Reward } from '../types/reward';

interface WinnerModalProps {
  winner: Reward | null;
  spinsLeft: number;
  onClose: () => void;
}

export function WinnerModal({ winner, spinsLeft, onClose }: WinnerModalProps) {
  return (
    <AnimatePresence>
      {winner &&
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
        
          <button
          type="button"
          aria-label="Close reward dialog"
          onClick={onClose}
          className="absolute inset-0 h-full w-full cursor-default bg-plum-950/80 backdrop-blur-sm" />
        

          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reward-title"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-gold-400/70 p-6 text-center sm:p-8"
          style={{
            backgroundColor: 'rgba(44, 8, 57, 0.92)',
            boxShadow: '0 0 60px rgba(255,196,71,0.35), 0 30px 60px -20px rgba(0,0,0,0.9)'
          }}>
          
            <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full border border-gold-400/40 p-1.5 text-gold-200 transition-colors duration-150 ease-out hover:bg-gold-400/15">
            
              <XIcon className="h-4 w-4" />
            </button>

            <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-gold-200">
              🎉 Congratulations 🎉
            </p>

            <div
            className="mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-300/70"
            style={{
              backgroundImage: 'linear-gradient(180deg,#FFF3C0 0%,#FFD24D 45%,#E8A317 100%)',
              boxShadow: '0 0 30px rgba(255,196,71,0.5)'
            }}>
            
              {winner.type === 'gift' ?
            <GiftIcon className="h-9 w-9 text-plum-900" strokeWidth={2.2} /> :

            <PercentIcon className="h-9 w-9 text-plum-900" strokeWidth={2.6} />
            }
            </div>

            <p className="mt-6 font-sans text-sm font-semibold uppercase tracking-[0.28em] text-gold-100/80">
              You won
            </p>
            <h2
            id="reward-title"
            className="text-gold mt-2 font-display text-[clamp(1.6rem,7vw,2.5rem)] leading-tight">
            
              {winner.label}
            </h2>

            <p className="mx-auto mt-4 max-w-xs font-sans text-sm text-gold-100/70">
              {winner.type === 'gift' ?
            'A festive surprise for you and four friends — claim it before the lamps go out.' :
            `Apply your ${winner.value}% Diwali discount at checkout on any order this festive week.`}
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full border-[3px] border-gold-600 px-6 py-3.5 font-sans text-sm font-extrabold uppercase tracking-[0.2em] text-plum-950 transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.97]"
              style={{
                backgroundImage: 'linear-gradient(180deg,#FFF3C0 0%,#FFD24D 42%,#E8A317 100%)'
              }}>
              
                Claim offer
              </button>
              <button
              type="button"
              onClick={onClose}
              className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-200/70 transition-colors duration-150 ease-out hover:text-gold-100">
              
                {spinsLeft > 0 ? `Keep spinning · ${spinsLeft} left` : 'Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}