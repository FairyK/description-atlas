import { describe, expect, it } from 'vitest';
import { ITEMS } from '../data/items';
import { defaultItemProgress } from '../store/progress';
import {
  chunksOfTier,
  isTierUnlocked,
  knownCountOfTier,
  recommendedTier,
  TIERS
} from './tiers';

const corn = ITEMS[0];

describe('tiers', () => {
  it('splits chunks into three tiers', () => {
    for (const tier of TIERS) {
      expect(chunksOfTier(corn, tier).length).toBeGreaterThan(0);
    }
    expect(chunksOfTier(corn, 1).length + chunksOfTier(corn, 2).length + chunksOfTier(corn, 3).length).toBe(
      corn.chunks.length
    );
  });

  it('keeps tier 1 always open and locks higher tiers at first', () => {
    const progress = defaultItemProgress();
    expect(isTierUnlocked(corn, 1, progress)).toBe(true);
    expect(isTierUnlocked(corn, 2, progress)).toBe(false);
    expect(isTierUnlocked(corn, 3, progress)).toBe(false);
  });

  it('unlocks the next tier once the previous one is fully known', () => {
    const tier1 = chunksOfTier(corn, 1).map((chunk) => chunk.id);
    const progress = { ...defaultItemProgress(), chunks: tier1 };
    expect(knownCountOfTier(corn, 1, progress)).toBe(tier1.length);
    expect(isTierUnlocked(corn, 2, progress)).toBe(true);
    expect(isTierUnlocked(corn, 3, progress)).toBe(false);
  });

  it('lets the learner open a tier manually', () => {
    const progress = { ...defaultItemProgress(), openTiers: [2] };
    expect(isTierUnlocked(corn, 2, progress)).toBe(true);
  });

  it('recommends the lowest unfinished tier', () => {
    expect(recommendedTier(corn, defaultItemProgress())).toBe(1);
    const tier1 = chunksOfTier(corn, 1).map((chunk) => chunk.id);
    expect(recommendedTier(corn, { ...defaultItemProgress(), chunks: tier1 })).toBe(2);
    const all = corn.chunks.map((chunk) => chunk.id);
    expect(recommendedTier(corn, { ...defaultItemProgress(), chunks: all })).toBe(3);
  });
});
