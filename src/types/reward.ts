export type RewardType = 'discount' | 'gift';

export interface Reward {
  id: number;
  label: string;
  shortLabel: string;
  subLabel: string;
  type: RewardType;
  value?: number;
  color: string;
  accent: string;
  /** Relative weight used for the draw. Independent of the 6 visual segments. */
  weight: number;
}