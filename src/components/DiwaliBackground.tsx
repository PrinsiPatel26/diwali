import React from 'react';
import { Diya } from './Diya';

const PARTICLES = [
{ left: '6%', delay: '0s', duration: '11s', size: 5 },
{ left: '14%', delay: '2.4s', duration: '9s', size: 3 },
{ left: '23%', delay: '5.1s', duration: '12s', size: 4 },
{ left: '32%', delay: '1.2s', duration: '10s', size: 3 },
{ left: '41%', delay: '6.3s', duration: '13s', size: 5 },
{ left: '50%', delay: '3.6s', duration: '9.5s', size: 3 },
{ left: '59%', delay: '7.2s', duration: '11.5s', size: 4 },
{ left: '68%', delay: '0.8s', duration: '10.5s', size: 3 },
{ left: '77%', delay: '4.4s', duration: '12.5s', size: 5 },
{ left: '86%', delay: '2s', duration: '9.8s', size: 4 },
{ left: '94%', delay: '5.8s', duration: '11.2s', size: 3 }];


const FIREWORKS = [
{ top: '8%', left: '5%', scale: 1, delay: '0s', color: '#FFD24D' },
{ top: '20%', left: '13%', scale: 0.7, delay: '1.6s', color: '#FF7BAC' },
{ top: '6%', left: '86%', scale: 0.9, delay: '0.9s', color: '#7DE3FF' },
{ top: '22%', left: '93%', scale: 0.65, delay: '2.4s', color: '#FFB44C' }];


function Firework({ color }: {color: string;}) {
  const rays = Array.from({ length: 14 }, (_, i) => i * 360 / 14);
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      {rays.map((angle) =>
      <g key={angle} transform={`rotate(${angle} 60 60)`}>
          <line x1="60" y1="34" x2="60" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <circle cx="60" cy="10" r="2.6" fill={color} />
        </g>
      )}
      <circle cx="60" cy="60" r="4" fill="#FFF6D0" />
    </svg>);

}

function Lantern({ color, height, delay }: {color: string;height: number;delay: string;}) {
  return (
    <div className="flex flex-col items-center" style={{ transformOrigin: 'top center' }}>
      <div className="w-px bg-gold-500/60" style={{ height }} />
      <div className="animate-sway" style={{ transformOrigin: 'top center', animationDelay: delay }}>
        <svg viewBox="0 0 60 96" className="w-9 sm:w-11">
          <ellipse cx="30" cy="12" rx="9" ry="4" fill="#D9A21B" />
          <path
            d="M12 20c0-4 8-8 18-8s18 4 18 8v40c0 6-8 10-18 10s-18-4-18-10V20z"
            fill={color}
            stroke="#F2C14E"
            strokeWidth="2" />
          
          <path d="M12 30h36M12 50h36" stroke="#F2C14E" strokeWidth="1.4" opacity="0.7" />
          <ellipse cx="30" cy="70" rx="14" ry="4" fill="#D9A21B" />
          <g stroke="#F2C14E" strokeWidth="1.4" opacity="0.85">
            <line x1="20" y1="74" x2="20" y2="90" />
            <line x1="26" y1="74" x2="26" y2="94" />
            <line x1="34" y1="74" x2="34" y2="94" />
            <line x1="40" y1="74" x2="40" y2="90" />
          </g>
        </svg>
      </div>
    </div>);

}

function GiftBox({ className, body, lid }: {className?: string;body: string;lid: string;}) {
  return (
    <svg viewBox="0 0 80 76" className={className} aria-hidden="true">
      <rect x="10" y="28" width="60" height="44" rx="4" fill={body} />
      <rect x="6" y="18" width="68" height="14" rx="4" fill={lid} />
      <rect x="34" y="18" width="12" height="54" fill="#F2C14E" opacity="0.9" />
      <path d="M40 18c-6-14-22-12-20-2 1.6 7 14 4 20 2z" fill="#F2C14E" />
      <path d="M40 18c6-14 22-12 20-2-1.6 7-14 4-20 2z" fill="#FFD98A" />
    </svg>);

}

export function DiwaliBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'radial-gradient(120% 80% at 50% 8%, #5c1263 0%, #2c0839 45%, #12031a 100%)'
        }} />
      
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: 'radial-gradient(70% 100% at 50% 100%, rgba(154,32,86,0.45) 0%, rgba(18,3,26,0) 70%)' }} />
      

      {/* soft glow behind the wheel */}
      <div
        className="animate-haze absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,196,71,0.22) 0%, rgba(255,196,71,0) 68%)' }} />
      

      {/* rangoli ring behind the wheel */}
      <svg
        viewBox="0 0 400 400"
        className="absolute left-1/2 top-1/2 h-[92vmin] w-[92vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.13]">
        
        {Array.from({ length: 24 }, (_, i) =>
        <ellipse
          key={i}
          cx="200"
          cy="88"
          rx="12"
          ry="42"
          fill="none"
          stroke="#FFD24D"
          strokeWidth="1.4"
          transform={`rotate(${i * 15} 200 200)`} />

        )}
        <circle cx="200" cy="200" r="150" fill="none" stroke="#FFD24D" strokeWidth="1.2" strokeDasharray="6 10" />
      </svg>

      {/* fairy lights along the top */}
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-24 w-full">
        <path d="M0 8 Q 150 74 300 16 T 600 16 T 900 16 T 1200 8" fill="none" stroke="#F2C14E" strokeWidth="1.6" opacity="0.6" />
        {Array.from({ length: 30 }, (_, i) => {
          const x = 20 + i * 40;
          const y = 18 + Math.abs(Math.sin(i * 0.9)) * 34;
          const colors = ['#FFD24D', '#FF7BAC', '#7DE3FF', '#8CF3A8'];
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4.5"
              fill={colors[i % colors.length]}
              className="animate-twinkle"
              style={{ animationDelay: `${i % 7 * 0.28}s` }} />);


        })}
      </svg>

      {/* hanging lanterns */}
      <div className="absolute left-[3%] top-0 hidden sm:flex sm:gap-10 md:left-[5%]">
        <Lantern color="#C2113C" height={54} delay="0s" />
        <Lantern color="#6D28D9" height={96} delay="0.8s" />
      </div>
      <div className="absolute right-[3%] top-0 hidden sm:flex sm:gap-10 md:right-[5%]">
        <Lantern color="#6D28D9" height={92} delay="0.4s" />
        <Lantern color="#C2113C" height={50} delay="1.2s" />
      </div>

      {/* fireworks */}
      {FIREWORKS.map((fw, i) =>
      <div
        key={i}
        className="animate-burst absolute hidden h-32 w-32 md:block"
        style={{ top: fw.top, left: fw.left, transform: `scale(${fw.scale})`, animationDelay: fw.delay }}>
        
          <Firework color={fw.color} />
        </div>
      )}

      {/* floating golden particles */}
      {PARTICLES.map((p, i) =>
      <span
        key={i}
        className="animate-float absolute bottom-0 rounded-full bg-gold-200"
        style={{
          left: p.left,
          width: p.size,
          height: p.size,
          animationDelay: p.delay,
          animationDuration: p.duration,
          boxShadow: '0 0 10px rgba(255,214,102,0.9)'
        }} />

      )}

      {/* ground: diyas, gifts, petals */}
      <div className="absolute inset-x-0 bottom-0 h-40">
        <GiftBox className="absolute bottom-4 left-[2%] w-14 sm:w-20" body="#C2113C" lid="#8E0B2C" />
        <GiftBox className="absolute bottom-3 right-[2%] w-12 sm:w-16" body="#1D4ED8" lid="#12329B" />
        <Diya className="absolute bottom-6 left-[16%] w-12 sm:w-16" flameDelay="0s" />
        <Diya className="absolute bottom-2 left-[34%] w-10 sm:w-14" flameDelay="0.5s" />
        <Diya className="absolute bottom-4 right-[34%] w-10 sm:w-14" flameDelay="0.9s" />
        <Diya className="absolute bottom-7 right-[16%] w-12 sm:w-16" flameDelay="1.3s" />
        {Array.from({ length: 14 }, (_, i) =>
        <span
          key={i}
          className="absolute bottom-0 h-2 w-2 rounded-full"
          style={{
            left: `${4 + i * 7}%`,
            backgroundColor: i % 3 === 0 ? '#FF7BAC' : i % 3 === 1 ? '#FFD24D' : '#FF8A4C',
            opacity: 0.75,
            transform: `translateY(-${i % 4 * 6}px)`
          }} />

        )}
      </div>
    </div>);

}