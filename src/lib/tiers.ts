import type { Chunk, ChunkTier, Item } from '../types';
import type { ItemProgress } from '../store/progress';

export const TIERS: ChunkTier[] = [1, 2, 3];

export type TierMeta = {
  tier: ChunkTier;
  nameZh: string;
  goalZh: string;
  grammarZh: string;
};

/**
 * 三档阶梯的设计原则：
 * 1 档只求“开口”，句子最短、只用一个句型；
 * 2 档加上修饰与顺序，把句子说完整；
 * 3 档加入从句、被动、比喻与逻辑连接，把话说漂亮。
 * 每档的语法负担只比上一档多一点点，避免一次过载。
 */
export const TIER_META: Record<ChunkTier, TierMeta> = {
  1: {
    tier: 1,
    nameZh: '核心',
    goalZh: '先能开口：最短的句子，一个句型反复用。',
    grammarZh: 'This is… / It is… / It has… / There is…'
  },
  2: {
    tier: 2,
    nameZh: '进阶',
    goalZh: '把话说完整：加上修饰、方位、数量和顺序。',
    grammarZh: '分词作状语 / 介词短语 / 并列句 / 感官动词'
  },
  3: {
    tier: 3,
    nameZh: '高阶',
    goalZh: '把话说漂亮：加入从句、被动、比喻与逻辑。',
    grammarZh: '定语从句 / 被动语态 / 比较与比喻 / 逻辑连接'
  }
};

export function chunksOfTier(item: Item, tier: ChunkTier): Chunk[] {
  return item.chunks.filter((chunk) => chunk.tier === tier);
}

/** 某一档里已标记“会说”的词块数量。 */
export function knownCountOfTier(
  item: Item,
  tier: ChunkTier,
  progress: ItemProgress | undefined
): number {
  const known = new Set(progress?.chunks ?? []);
  return chunksOfTier(item, tier).filter((chunk) => known.has(chunk.id)).length;
}

/**
 * 进阶规则：第 1 档始终开放；更高一档需要上一档“全部会说”，
 * 或者用户自己手动打开（觉得太简单时不强迫重练）。
 */
export function isTierUnlocked(
  item: Item,
  tier: ChunkTier,
  progress: ItemProgress | undefined
): boolean {
  if (tier === 1) return true;
  if (progress?.openTiers.includes(tier)) return true;
  const previous = (tier - 1) as ChunkTier;
  const total = chunksOfTier(item, previous).length;
  if (total === 0) return true;
  return knownCountOfTier(item, previous, progress) >= total;
}

/** 建议当前练哪一档：最低的未完成档；全部完成则停在最高档。 */
export function recommendedTier(item: Item, progress: ItemProgress | undefined): ChunkTier {
  for (const tier of TIERS) {
    const total = chunksOfTier(item, tier).length;
    if (total > 0 && knownCountOfTier(item, tier, progress) < total) return tier;
  }
  return 3;
}
