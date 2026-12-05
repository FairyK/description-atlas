export type Stage = 'observe' | 'decompose' | 'retell' | 'noimage' | 'generate';
export type Gate = 'withImage' | 'noImage' | 'generate';

export type StuckNote = { text: string; at: number };

export type ItemProgress = {
  gates: Record<Gate, boolean>;
  stuck: StuckNote[];
  lastSeen: number;
  interval: number;
  level: number;
  /** 已标记“会说”的词块 id */
  chunks: string[];
  /** 用户手动提前打开的难度档 */
  openTiers: number[];
};

export type ProgressMap = Record<string, ItemProgress>;

export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

const KEY = 'description-atlas-progress-v1';
const DAY = 86400000;
const INTERVALS = [1, 2, 4, 7, 15, 30];

export const STAGES: Stage[] = ['observe', 'decompose', 'retell', 'noimage', 'generate'];

export const STAGE_LABEL: Record<Stage, string> = {
  observe: '观察',
  decompose: '拆解',
  retell: '复述',
  noimage: '脱离图',
  generate: '生成'
};

export function defaultItemProgress(level = 1): ItemProgress {
  return {
    gates: { withImage: false, noImage: false, generate: false },
    stuck: [],
    lastSeen: 0,
    interval: 1,
    level,
    chunks: [],
    openTiers: []
  };
}

function nextInterval(current: number): number {
  const index = INTERVALS.indexOf(current);
  if (index === -1) return INTERVALS[0];
  return INTERVALS[Math.min(index + 1, INTERVALS.length - 1)];
}

function resolveStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window === 'undefined' || !window.localStorage) return null;
  return window.localStorage;
}

function isItemProgress(value: unknown): value is ItemProgress {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  const gates = candidate.gates as Record<string, unknown> | undefined;
  if (!gates || typeof gates !== 'object') return false;
  if (
    typeof gates.withImage !== 'boolean' ||
    typeof gates.noImage !== 'boolean' ||
    typeof gates.generate !== 'boolean'
  ) {
    return false;
  }
  if (!Array.isArray(candidate.stuck)) return false;
  return (
    typeof candidate.lastSeen === 'number' &&
    typeof candidate.interval === 'number' &&
    typeof candidate.level === 'number'
  );
}

function normalize(value: ItemProgress): ItemProgress {
  return {
    ...value,
    chunks: Array.isArray(value.chunks) ? value.chunks : [],
    openTiers: Array.isArray(value.openTiers) ? value.openTiers : []
  };
}

export function loadProgress(storage?: StorageLike): ProgressMap {
  const store = resolveStorage(storage);
  if (!store) return {};
  try {
    const raw = store.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return {};
    const out: ProgressMap = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (isItemProgress(value)) out[id] = normalize(value);
    }
    return out;
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap, storage?: StorageLike): void {
  const store = resolveStorage(storage);
  if (!store) return;
  try {
    store.setItem(KEY, JSON.stringify(progress));
  } catch {
    // 存储已满或被禁用时静默放弃，界面仍可继续使用
  }
}

export function markGate(
  progress: ProgressMap,
  itemId: string,
  gate: Gate,
  done: boolean,
  now = Date.now()
): ProgressMap {
  const previous = progress[itemId] ?? defaultItemProgress();
  return {
    ...progress,
    [itemId]: {
      ...previous,
      gates: { ...previous.gates, [gate]: done },
      interval: done ? nextInterval(previous.interval) : 1,
      lastSeen: now
    }
  };
}

export function markStuck(
  progress: ProgressMap,
  itemId: string,
  text: string,
  now = Date.now()
): ProgressMap {
  const trimmed = text.trim();
  if (!trimmed) return progress;
  const previous = progress[itemId] ?? defaultItemProgress();
  return {
    ...progress,
    [itemId]: {
      ...previous,
      stuck: [...previous.stuck, { text: trimmed, at: now }],
      interval: 1,
      lastSeen: now
    }
  };
}

/** 标记某个词块“会说 / 还不会”。只记录自评，不判对错。 */
export function markChunk(
  progress: ProgressMap,
  itemId: string,
  chunkId: string,
  known: boolean,
  now = Date.now()
): ProgressMap {
  const previous = progress[itemId] ?? defaultItemProgress();
  const chunks = known
    ? previous.chunks.includes(chunkId)
      ? previous.chunks
      : [...previous.chunks, chunkId]
    : previous.chunks.filter((id) => id !== chunkId);

  return {
    ...progress,
    [itemId]: {
      ...previous,
      chunks,
      lastSeen: now
    }
  };
}

/** 用户觉得当前档太简单，手动提前打开更高一档。 */
export function openTier(progress: ProgressMap, itemId: string, tier: number): ProgressMap {
  const previous = progress[itemId] ?? defaultItemProgress();
  if (previous.openTiers.includes(tier)) return progress;
  return {
    ...progress,
    [itemId]: {
      ...previous,
      openTiers: [...previous.openTiers, tier]
    }
  };
}

export function computeStage(progress: ProgressMap): Stage {
  let best = 0;
  for (const item of Object.values(progress)) {
    const passed =
      (item.gates.withImage ? 1 : 0) +
      (item.gates.noImage ? 1 : 0) +
      (item.gates.generate ? 1 : 0);

    let index = 0;
    if (passed === 3) index = 4;
    else if (item.gates.withImage && item.gates.noImage) index = 3;
    else if (item.gates.withImage) index = 2;
    else if (item.lastSeen > 0) index = 1;

    if (index > best) best = index;
  }
  return STAGES[best];
}

export function passedGateCount(progress: ProgressMap): number {
  return Object.values(progress).reduce(
    (sum, item) =>
      sum +
      (item.gates.withImage ? 1 : 0) +
      (item.gates.noImage ? 1 : 0) +
      (item.gates.generate ? 1 : 0),
    0
  );
}

export function buildReviewQueue(
  progress: ProgressMap,
  now: number,
  themeOf: (itemId: string) => string = (itemId) => itemId
): string[] {
  const due = Object.entries(progress)
    .filter(([, item]) => item.lastSeen > 0 && now >= item.lastSeen + item.interval * DAY)
    .sort(
      (a, b) =>
        a[1].lastSeen + a[1].interval * DAY - (b[1].lastSeen + b[1].interval * DAY)
    );

  const groups = new Map<string, string[]>();
  for (const [id] of due) {
    const theme = themeOf(id);
    const list = groups.get(theme) ?? [];
    list.push(id);
    groups.set(theme, list);
  }

  const themes = [...groups.keys()].sort();
  const queue: string[] = [];
  let taken = true;
  while (taken) {
    taken = false;
    for (const theme of themes) {
      const next = groups.get(theme)?.shift();
      if (next !== undefined) {
        queue.push(next);
        taken = true;
      }
    }
  }
  return queue;
}

export function recentStuckTrend(progress: ProgressMap, now: number): number[] {
  const days = new Array<number>(7).fill(0);
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const base = startOfToday.getTime();

  for (const item of Object.values(progress)) {
    for (const note of item.stuck) {
      const offset = Math.floor((base + DAY - note.at) / DAY);
      if (offset >= 0 && offset < 7) days[6 - offset] += 1;
    }
  }
  return days;
}
