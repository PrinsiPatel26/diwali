import { Reward } from '../types/reward';

/**
 * The wheel always renders these 6 segments in order.
 * `weight` drives the draw probability and can be tuned without touching the UI.
 */
export const rewards: Reward[] = [
{
  id: 0,
  label: '5% DISCOUNT',
  shortLabel: '5%',
  subLabel: 'DISCOUNT',
  type: 'discount',
  value: 5,
  color: '#E8541F',
  accent: '#FF8A4C',
  weight: 30
},
{
  id: 1,
  label: 'FREE GIFT FOR 5 PEOPLE',
  shortLabel: 'FREE GIFT',
  subLabel: 'FOR 5 PEOPLE',
  type: 'gift',
  color: '#1D4ED8',
  accent: '#4E86FF',
  weight: 14
},
{
  id: 2,
  label: '10% DISCOUNT',
  shortLabel: '10%',
  subLabel: 'DISCOUNT',
  type: 'discount',
  value: 10,
  color: '#127C46',
  accent: '#2BC177',
  weight: 6
},
{
  id: 3,
  label: 'FREE GIFT FOR 5 PEOPLE',
  shortLabel: 'FREE GIFT',
  subLabel: 'FOR 5 PEOPLE',
  type: 'gift',
  color: '#6D28D9',
  accent: '#A472FF',
  weight: 14
},
{
  id: 4,
  label: '5% DISCOUNT',
  shortLabel: '5%',
  subLabel: 'DISCOUNT',
  type: 'discount',
  value: 5,
  color: '#C2113C',
  accent: '#FF5C7A',
  weight: 30
},
{
  id: 5,
  label: '10% DISCOUNT',
  shortLabel: '10%',
  subLabel: 'DISCOUNT',
  type: 'discount',
  value: 10,
  color: '#B8620B',
  accent: '#FFAE39',
  weight: 6
}];


export const TOTAL_SPINS = 6;

export function drawRewardIndex(pool: Reward[] = rewards): number {
  const total = pool.reduce((sum, r) => sum + r.weight, 0);
  let ticket = Math.random() * total;
  for (let i = 0; i < pool.length; i += 1) {
    ticket -= pool[i].weight;
    if (ticket <= 0) return i;
  }
  return pool.length - 1;
}