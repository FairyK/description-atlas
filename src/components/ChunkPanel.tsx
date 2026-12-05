import { useEffect, useState } from 'react';
import type { Chunk, ChunkTier, Item } from '../types';
import {
  TIER_META,
  TIERS,
  chunksOfTier,
  isTierUnlocked,
  knownCountOfTier,
  recommendedTier
} from '../lib/tiers';
import type { ItemProgress } from '../store/progress';
import { EnText } from './EnText';
import { PronunciationCard } from './PronunciationCard';

type Props = {
  item: Item;
  progress: ItemProgress;
  onChunk: (chunkId: string, known: boolean) => void;
  onOpenTier: (tier: number) => void;
  tier: ChunkTier;
  onTierChange: (tier: ChunkTier) => void;
};

export function ChunkPanel({
  item,
  progress,
  onChunk,
  onOpenTier,
  tier,
  onTierChange
}: Props) {
  const [mode, setMode] = useState<'list' | 'flash'>('list');
  const [activeId, setActiveId] = useState<string>('');
  const [flipped, setFlipped] = useState(false);
  const [queue, setQueue] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);

  const list = chunksOfTier(item, tier);
  const known = new Set(progress.chunks);
  const active = list.find((chunk) => chunk.id === activeId) ?? list[0];

  useEffect(() => {
    setActiveId(chunksOfTier(item, tier)[0]?.id ?? '');
  }, [item.id, tier]);

  useEffect(() => {
    setQueue(chunksOfTier(item, tier).map((chunk) => chunk.id));
    setCursor(0);
    setFlipped(false);
  }, [item.id, tier, mode]);

  const current = list.find((chunk) => chunk.id === queue[cursor]);
  const recommended = recommendedTier(item, progress);

  const advance = (knownNow: boolean) => {
    if (!current) return;
    onChunk(current.id, knownNow);
    if (!knownNow) setQueue((ids) => [...ids, current.id]);
    setFlipped(false);
    setCursor((value) => value + 1);
  };

  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>中英表达阶梯</h2>
        <div className="row">
          <button
            className={mode === 'list' ? 'primary' : undefined}
            onClick={() => setMode('list')}
          >
            对照表
          </button>
          <button
            className={mode === 'flash' ? 'primary' : undefined}
            onClick={() => setMode('flash')}
          >
            速记卡
          </button>
        </div>
      </div>
      <p className="muted">
        左边中文、右边英文并排对照。先在「核心」档把最短的句子说熟，再逐档加修饰和逻辑。
        觉得太简单可以直接打开下一档。
      </p>

      <div className="row" style={{ marginTop: 8 }}>
        {TIERS.map((candidate) => {
          const unlocked = isTierUnlocked(item, candidate, progress);
          const total = chunksOfTier(item, candidate).length;
          const done = knownCountOfTier(item, candidate, progress);
          return (
            <button
              key={candidate}
              className={candidate === tier ? 'primary' : undefined}
              onClick={() => unlocked && onTierChange(candidate)}
              disabled={!unlocked}
              title={unlocked ? TIER_META[candidate].goalZh : '上一档全部会说后自动打开'}
            >
              {candidate} 档 · {TIER_META[candidate].nameZh}（{done}/{total}）
              {!unlocked && ' 🔒'}
            </button>
          );
        })}
        {recommended !== tier && (
          <span className="muted">建议先练 {recommended} 档</span>
        )}
      </div>

      <div className="tier-note">
        <strong>
          {tier} 档 · {TIER_META[tier].nameZh}
        </strong>
        <p className="muted" style={{ margin: '4px 0 0' }}>
          目标：{TIER_META[tier].goalZh}
          <br />
          句型：{TIER_META[tier].grammarZh}
        </p>
      </div>

      {!isTierUnlocked(item, tier, progress) && (
        <div className="row" style={{ marginTop: 8 }}>
          <span className="muted">这一档还没解锁：先把上一档的句子都说会。</span>
          <button onClick={() => onOpenTier(tier)}>太简单了，直接打开</button>
        </div>
      )}

      {mode === 'list' ? (
        <div className="stack" style={{ marginTop: 12 }}>
          {list.map((chunk) => (
            <div
              className="pair chunk-row"
              key={chunk.id}
              onClick={() => setActiveId(chunk.id)}
              style={{
                borderColor: active?.id === chunk.id ? 'var(--primary)' : 'var(--line)'
              }}
            >
              <div className="pair-zh">{chunk.zh}</div>
              <div className="pair-en">
                <EnText text={chunk.en} />
              </div>
              <label
                className="chunk-check"
                onClick={(event) => event.stopPropagation()}
              >
                <input
                  type="checkbox"
                  style={{ width: 'auto' }}
                  checked={known.has(chunk.id)}
                  onChange={(event) => onChunk(chunk.id, event.target.checked)}
                />
                <span className="muted">会说</span>
              </label>
            </div>
          ))}
        </div>
      ) : (
        <div className="flash" style={{ marginTop: 12 }}>
          {current ? (
            <>
              <p className="muted">
                第 {cursor + 1} / {queue.length} 张 · 看到中文先自己说英文，再翻面核对
              </p>
              <div className="flash-card" onClick={() => setFlipped((value) => !value)}>
                <div className="flash-zh">{current.zh}</div>
                {flipped ? (
                  <div className="flash-en">
                    <EnText text={current.en} />
                  </div>
                ) : (
                  <div className="flash-hint muted">点卡片翻面看英文</div>
                )}
              </div>
              <div className="row" style={{ marginTop: 8 }}>
                <button onClick={() => setFlipped((value) => !value)}>
                  {flipped ? '收起英文' : '翻面'}
                </button>
                <button className="primary" onClick={() => advance(true)}>
                  说对了，下一张
                </button>
                <button onClick={() => advance(false)}>没说出来，再来一次</button>
              </div>
            </>
          ) : (
            <div className="stack">
              <p>这一档过完了。</p>
              <div className="row">
                <button
                  onClick={() => {
                    setQueue(list.map((chunk) => chunk.id));
                    setCursor(0);
                    setFlipped(false);
                  }}
                >
                  再来一轮
                </button>
                {tier < 3 && (
                  <button className="primary" onClick={() => onTierChange((tier + 1) as ChunkTier)}>
                    进入 {(tier + 1) as ChunkTier} 档
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'list' && active && <PronunciationCard chunk={active} />}
    </section>
  );
}

export type { Chunk };
