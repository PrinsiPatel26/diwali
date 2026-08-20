import React from 'react';
import { Reward } from '../types/reward';
import { SPIN_DURATION_MS } from '../hooks/useSpinGame';

interface SpinWheelProps {
  rewards: Reward[];
  rotation: number;
  isSpinning: boolean;
}

const SIZE = 400;
const C = SIZE / 2;
const R = 188;

function point(angleDeg: number, radius: number) {
  const rad = angleDeg * Math.PI / 180;
  return [C + radius * Math.sin(rad), C - radius * Math.cos(rad)] as const;
}

const BULBS = Array.from({ length: 20 }, (_, i) => i * 360 / 20);

export function SpinWheel({ rewards, rotation, isSpinning }: SpinWheelProps) {
  const segment = 360 / rewards.length;

  return (
    <div className="relative mx-auto aspect-square w-[min(88vw,560px)]">
      {/* halo */}
      <div
        className="absolute -inset-8 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,196,71,0.25) 0%, rgba(255,196,71,0) 70%)' }} />
      

      {/* decorative bulbs ring */}
      <div className="absolute -inset-[3.5%]">
        {BULBS.map((angle, i) =>
        <div key={angle} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
            <span
            className="animate-twinkle absolute left-1/2 top-0 block h-[2.2%] w-[2.2%] -translate-x-1/2 rounded-full bg-gold-100"
            style={{
              animationDelay: `${i % 5 * 0.3}s`,
              boxShadow: '0 0 12px 3px rgba(255,214,102,0.85)'
            }} />
          
          </div>
        )}
      </div>

      {/* wheel */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ?
          `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.13, 0.86, 0.18, 1)` :
          'none',
          filter: 'drop-shadow(0 24px 40px rgba(0,0,0,0.55))'
        }}
        role="img"
        aria-label={`Prize wheel with ${rewards.length} segments: ${rewards.map((r) => r.label).join(', ')}`}>
        
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full">
          <defs>
            <pattern id="rangoli" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="2" fill="#ffffff" opacity="0.4" />
              <path d="M15 3 L18.5 15 L15 27 L11.5 15 Z" fill="#ffffff" opacity="0.14" />
              <circle cx="0" cy="0" r="1.4" fill="#ffffff" opacity="0.3" />
              <circle cx="30" cy="30" r="1.4" fill="#ffffff" opacity="0.3" />
            </pattern>
            <radialGradient id="wheelShade" cx="50%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
            </radialGradient>
            <linearGradient id="goldRing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF3C0" />
              <stop offset="40%" stopColor="#F2C14E" />
              <stop offset="100%" stopColor="#A96F08" />
            </linearGradient>
            <linearGradient id="hubGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF8DD" />
              <stop offset="45%" stopColor="#FFD24D" />
              <stop offset="100%" stopColor="#B97C0C" />
            </linearGradient>
          </defs>

          {rewards.map((reward, i) => {
            const start = i * segment;
            const end = start + segment;
            const [x1, y1] = point(start, R);
            const [x2, y2] = point(end, R);
            const d = `M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`;
            const centre = start + segment / 2;
            const flip = centre > 180;
            return (
              <g key={reward.id}>
                <path d={d} fill={reward.color} />
                <path d={d} fill="url(#rangoli)" />
                <path
                  d={d}
                  fill="none"
                  stroke={reward.accent}
                  strokeWidth="1"
                  opacity="0.5" />
                
                <g
                  transform={`rotate(${centre} ${C} ${C}) translate(${C} ${C - 118}) rotate(${flip ? 90 : -90})`}>
                  
                  <text
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Inter, system-ui, sans-serif"
                    style={{ paintOrder: 'stroke' }}
                    stroke="rgba(0,0,0,0.25)"
                    strokeWidth="1.2">
                    
                    <tspan
                      x="0"
                      y="0"
                      fontSize={reward.type === 'discount' ? 42 : 22}
                      fontWeight="800"
                      letterSpacing={reward.type === 'discount' ? '0' : '0.5'}>
                      
                      {reward.shortLabel}
                    </tspan>
                    <tspan
                      x="0"
                      dy={reward.type === 'discount' ? 22 : 20}
                      fontSize={reward.type === 'discount' ? 17 : 15}
                      fontWeight="700"
                      letterSpacing="1.2">
                      
                      {reward.subLabel}
                    </tspan>
                  </text>
                </g>
              </g>);

          })}

          {/* gold separators */}
          {rewards.map((reward, i) => {
            const [x, y] = point(i * segment, R);
            return (
              <line
                key={`sep-${reward.id}`}
                x1={C}
                y1={C}
                x2={x}
                y2={y}
                stroke="url(#goldRing)"
                strokeWidth="3"
                strokeLinecap="round" />);


          })}

          <circle cx={C} cy={C} r={R} fill="url(#wheelShade)" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="url(#goldRing)" strokeWidth="12" />
          <circle cx={C} cy={C} r={R + 8} fill="none" stroke="#8A5A05" strokeWidth="3" opacity="0.8" />
          <circle cx={C} cy={C} r={R - 8} fill="none" stroke="#FFF3C0" strokeWidth="1.4" opacity="0.55" />

          {/* hub */}
          <circle cx={C} cy={C} r="52" fill="#3d0b4a" opacity="0.9" />
          <circle cx={C} cy={C} r="46" fill="url(#hubGold)" stroke="#8A5A05" strokeWidth="2" />
          <circle cx={C} cy={C} r="36" fill="none" stroke="#FFF8DD" strokeWidth="1.6" opacity="0.8" />
          <path
            d="M200 172 l7.6 15.8 17.4 2.5 -12.6 12.2 3 17.3 -15.4-8.2 -15.4 8.2 3-17.3 -12.6-12.2 17.4-2.5z"
            fill="#7A2410" />
          
        </svg>
      </div>

      {/* pointer */}
      <div className="absolute left-1/2 top-[-3.5%] z-20 w-[13%] -translate-x-1/2">
        <svg viewBox="0 0 60 84" className="h-full w-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.6)]">
          <defs>
            <linearGradient id="pointerBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF6E8E" />
              <stop offset="45%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#8E0B2C" />
            </linearGradient>
          </defs>
          <path
            d="M30 82 L6 34 A26 26 0 1 1 54 34 Z"
            fill="url(#pointerBody)"
            stroke="#F2C14E"
            strokeWidth="4"
            strokeLinejoin="round" />
          
          <circle cx="30" cy="28" r="9" fill="#FFF8DD" stroke="#B97C0C" strokeWidth="2.5" />
        </svg>
      </div>
    </div>);

}