import { describe, expect, it } from 'vitest';
import {
  buildReviewQueue,
  computeStage,
  defaultItemProgress,
  loadProgress,
  markChunk,
  markGate,
  markStuck,
  openTier,
  recentStuckTrend,
  type ProgressMap,
  type StorageLike
} from './progress';

const DAY = 86400000;
const NOW = new Date('2026-12-05T10:00:00').getTime();

const fakeStorage = (raw: string | null): StorageLike => ({
  getItem: () => raw,
  setItem: () => undefined
});

describe('loadProgress', () => {
  it('returns an empty map when storage is empty', () => {
    expect(loadProgress(fakeStorage(null))).toEqual({});
  });

  it('returns an empty map when storage holds broken json', () => {
    expect(loadProgress(fakeStorage('{not json'))).toEqual({});
  });

  it('drops entries that fail validation', () => {
    const raw = JSON.stringify({
      corn: defaultItemProgress(),
      broken: { gates: { withImage: 'yes' }, stuck: [], lastSeen: 1, interval: 1, level: 1 }
    });
    expect(Object.keys(loadProgress(fakeStorage(raw)))).toEqual(['corn']);
  });
});

describe('computeStage', () => {
  it('starts at observe with no progress', () => {
    expect(computeStage({})).toBe('observe');
  });

  it('moves to decompose once an item has been seen', () => {
    const progress = markGate({}, 'corn', 'withImage', false, NOW);
    expect(computeStage(progress)).toBe('decompose');
  });

  it('advances with each passed gate', () => {
    let progress: ProgressMap = {};
    progress = markGate(progress, 'corn', 'withImage', true, NOW);
    expect(computeStage(progress)).toBe('retell');

    progress = markGate(progress, 'corn', 'noImage', true, NOW);
    expect(computeStage(progress)).toBe('noimage');

    progress = markGate(progress, 'corn', 'generate', true, NOW);
    expect(computeStage(progress)).toBe('generate');
  });
});

describe('markStuck', () => {
  it('ignores blank text', () => {
    expect(markStuck({}, 'corn', '   ', NOW)).toEqual({});
  });

  it('records a note and resets the interval', () => {
    const progress = markStuck({}, 'corn', '玉米芯不会说', NOW);
    expect(progress.corn.stuck).toHaveLength(1);
    expect(progress.corn.interval).toBe(1);
  });
});

describe('markChunk', () => {
  it('records a known chunk once', () => {
    let progress = markChunk({}, 'corn', 'corn-t1-1', true, NOW);
    progress = markChunk(progress, 'corn', 'corn-t1-1', true, NOW);
    expect(progress.corn.chunks).toEqual(['corn-t1-1']);
  });

  it('removes a chunk when unmarked', () => {
    let progress = markChunk({}, 'corn', 'corn-t1-1', true, NOW);
    progress = markChunk(progress, 'corn', 'corn-t1-1', false, NOW);
    expect(progress.corn.chunks).toEqual([]);
  });
});

describe('openTier', () => {
  it('opens a tier manually and is idempotent', () => {
    let progress = openTier({}, 'corn', 2);
    progress = openTier(progress, 'corn', 2);
    expect(progress.corn.openTiers).toEqual([2]);
  });
});

describe('loadProgress with legacy data', () => {
  it('fills in missing chunk fields instead of dropping the entry', () => {
    const legacy = JSON.stringify({
      corn: {
        gates: { withImage: true, noImage: false, generate: false },
        stuck: [],
        lastSeen: NOW,
        interval: 2,
        level: 1
      }
    });
    const loaded = loadProgress(fakeStorage(legacy));
    expect(loaded.corn.chunks).toEqual([]);
    expect(loaded.corn.openTiers).toEqual([]);
    expect(loaded.corn.gates.withImage).toBe(true);
  });
});

describe('buildReviewQueue', () => {
  it('only returns due items', () => {
    const progress: ProgressMap = {
      fresh: { ...defaultItemProgress(), lastSeen: NOW, interval: 7 },
      due: { ...defaultItemProgress(), lastSeen: NOW - 3 * DAY, interval: 1 }
    };
    expect(buildReviewQueue(progress, NOW)).toEqual(['due']);
  });

  it('interleaves items across themes', () => {
    const progress: ProgressMap = {
      'plant-1': { ...defaultItemProgress(), lastSeen: NOW - 2 * DAY, interval: 1 },
      'plant-2': { ...defaultItemProgress(), lastSeen: NOW - 1 * DAY, interval: 1 },
      'food-1': { ...defaultItemProgress(), lastSeen: NOW - 2 * DAY, interval: 1 }
    };
    const themeOf = (id: string) => id.split('-')[0];
    expect(buildReviewQueue(progress, NOW, themeOf)).toEqual([
      'food-1',
      'plant-1',
      'plant-2'
    ]);
  });
});

describe('recentStuckTrend', () => {
  it('counts notes per day over the last seven days', () => {
    const progress: ProgressMap = {
      corn: {
        ...defaultItemProgress(),
        stuck: [
          { text: 'a', at: NOW },
          { text: 'b', at: NOW - DAY },
          { text: 'c', at: NOW - 10 * DAY }
        ]
      }
    };
    const trend = recentStuckTrend(progress, NOW);
    expect(trend).toHaveLength(7);
    expect(trend[6]).toBe(1);
    expect(trend[5]).toBe(1);
    expect(trend.reduce((a, b) => a + b, 0)).toBe(2);
  });
});
