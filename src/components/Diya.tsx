import React from 'react';

interface DiyaProps {
  className?: string;
  flameDelay?: string;
}

/** Small clay lamp with a flickering flame — used in the background and the footer. */
export function Diya({ className = '', flameDelay = '0s' }: DiyaProps) {
  return (
    <svg viewBox="0 0 72 56" className={className} role="presentation" aria-hidden="true">
      <defs>
        <radialGradient id="diya-halo" cx="50%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="36" cy="20" rx="24" ry="20" fill="url(#diya-halo)" />
      <g
        className="animate-flicker"
        style={{ transformOrigin: '36px 26px', animationDelay: flameDelay }}>
        
        <path d="M36 4c5.4 5.8 8 10.4 8 14.6 0 4.9-3.6 8.4-8 8.4s-8-3.5-8-8.4C28 14.4 30.6 9.8 36 4z" fill="#FFC93C" />
        <path d="M36 12c2.6 3.2 3.8 5.6 3.8 7.8 0 2.6-1.7 4.4-3.8 4.4s-3.8-1.8-3.8-4.4c0-2.2 1.2-4.6 3.8-7.8z" fill="#FFF3C0" />
      </g>
      <path
        d="M8 30h56c-2.4 11.4-13.6 18-28 18S10.4 41.4 8 30z"
        fill="#7A2410" />
      
      <path d="M8 30h56c0 3-1 5.4-2.6 7.6H10.6C9 35.4 8 33 8 30z" fill="#A8380F" />
      <path
        d="M8 30h56"
        stroke="#F2C14E"
        strokeWidth="2.6"
        strokeLinecap="round" />
      
      <path d="M22 40h28" stroke="#F2C14E" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>);

}