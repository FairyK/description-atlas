export type Level = 1 | 2 | 3 | 4 | 5;

export type Theme = {
  id: string;
  domain: string;
  nameZh: string;
};

export type Part = {
  labelZh: string;
  labelEn: string;
  noteZh: string;
  noteEn: string;
};

export type Pronunciation = {
  ipa: string;
  mouth: string;
  tongue: string;
  commonError: string;
};

export type ZhPronunciation = Pronunciation & {
  pinyin: string;
};

export type ChunkTier = 1 | 2 | 3;

export type Chunk = {
  id: string;
  tier: ChunkTier;
  zh: string;
  en: string;
  pronEn: Pronunciation;
  pronZh: ZhPronunciation;
};

export type ScienceFact = {
  zh: string;
  en: string;
};

export type Reference = {
  zh: string;
  en: string;
};

export type Item = {
  id: string;
  themeId: string;
  level: Level;
  titleZh: string;
  titleEn: string;
  imageNote: string;
  parts: Part[];
  process: string[];
  chunks: Chunk[];
  science: ScienceFact[];
  variants: string[];
  cardIds: string[];
  references: Record<ChunkTier, Reference>;
};

export type CardKind = 'expression' | 'logic' | 'debate';

export type Card = {
  id: string;
  kind: CardKind;
  titleZh: string;
  bodyZh: string;
  exampleZh: string;
  exampleEn: string;
};

export type Debate = {
  id: string;
  topicZh: string;
  claimZh: string;
  reasonsZh: string[];
  evidenceZh: string[];
  counterZh: string[];
  rebuttalZh: string[];
  conclusionZh: string;
  cardIds: string[];
};
