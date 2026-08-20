import { useCallback, useEffect, useRef, useState } from 'react';
import { drawRewardIndex, rewards, TOTAL_SPINS } from '../data/rewards';
import { Reward } from '../types/reward';

const STORAGE_KEY = 'diwali-dhamaka:spins-left';
export const SPIN_DURATION_MS = 5200;
const FULL_TURNS = 5;

function readStoredSpins(): number {
  if (typeof window === 'undefined') return TOTAL_SPINS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return TOTAL_SPINS;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) return TOTAL_SPINS;
    return Math.min(Math.max(parsed, 0), TOTAL_SPINS);
  } catch {
    return TOTAL_SPINS;
  }
}

export function useSpinGame() {
  const [spinsLeft, setSpinsLeft] = useState<number>(readStoredSpins);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<Reward | null>(null);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(spinsLeft));
    } catch {

      /* storage unavailable — spins simply won't persist */}
  }, [spinsLeft]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const spin = useCallback(() => {
    if (isSpinning || spinsLeft <= 0) return;

    const index = drawRewardIndex();
    const segment = 360 / rewards.length;
    const centre = index * segment + segment / 2;
    // keep the stop point inside the segment, away from the separator lines
    const jitter = (Math.random() - 0.5) * (segment - 18);
    const target = ((360 - (centre + jitter)) % 360 + 360) % 360;

    setRotation((current) => {
      const currentMod = (current % 360 + 360) % 360;
      let delta = target - currentMod;
      if (delta < 0) delta += 360;
      return current + FULL_TURNS * 360 + delta;
    });

    setIsSpinning(true);
    setWinner(null);
    setSpinsLeft((n) => Math.max(0, n - 1));

    timerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setWinner(rewards[index]);
      setCelebrationKey((k) => k + 1);
    }, SPIN_DURATION_MS);
  }, [isSpinning, spinsLeft]);

  const dismissWinner = useCallback(() => setWinner(null), []);

  return {
    rewards,
    spinsLeft,
    isSpinning,
    rotation,
    winner,
    celebrationKey,
    spin,
    dismissWinner
  };
}