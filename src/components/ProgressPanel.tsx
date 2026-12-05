import { ITEMS } from '../data/items';
import { TIER_META, TIERS, chunksOfTier, knownCountOfTier } from '../lib/tiers';
import {
  STAGES,
  STAGE_LABEL,
  buildReviewQueue,
  computeStage,
  defaultItemProgress,
  passedGateCount,
  recentStuckTrend,
  type ProgressMap
} from '../store/progress';

const themeOf = (itemId: string) =>
  ITEMS.find((item) => item.id === itemId)?.themeId ?? itemId;

type Props = {
  progress: ProgressMap;
  now: number;
};

export function ProgressPanel({ progress, now }: Props) {
  const stage = computeStage(progress);
  const currentIndex = STAGES.indexOf(stage);
  const trend = recentStuckTrend(progress, now);
  const queue = buildReviewQueue(progress, now, themeOf);
  const maxTrend = Math.max(1, ...trend);

  return (
    <>
      <section className="card">
        <h2>成长阶段</h2>
        <div className="stack">
          {STAGES.map((item, index) => (
            <div className="row" key={item}>
              <span className={index <= currentIndex ? 'pill on' : 'pill'}>
                {STAGE_LABEL[item]}
              </span>
              {index === currentIndex && <span className="muted">当前</span>}
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 8 }}>
          已过关次数：{passedGateCount(progress)}
        </p>
      </section>

      <section className="card">
        <h2>表达阶梯</h2>
        {ITEMS.map((item) => {
          const itemProgress = progress[item.id] ?? defaultItemProgress(item.level);
          return (
            <div key={item.id} style={{ marginBottom: 10 }}>
              <p style={{ margin: '0 0 4px' }}>
                <strong>{item.titleZh}</strong>
              </p>
              {TIERS.map((tier) => {
                const total = chunksOfTier(item, tier).length;
                const done = knownCountOfTier(item, tier, itemProgress);
                const ratio = total === 0 ? 0 : done / total;
                return (
                  <div className="row" key={tier} style={{ gap: 6, marginBottom: 4 }}>
                    <span className="muted" style={{ width: 52 }}>
                      {tier} 档{TIER_META[tier].nameZh}
                    </span>
                    <div
                      style={{
                        flex: 1,
                        height: 8,
                        background: 'var(--line)',
                        borderRadius: 4,
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.round(ratio * 100)}%`,
                          height: '100%',
                          background: ratio === 1 ? 'var(--primary)' : 'var(--accent)'
                        }}
                      />
                    </div>
                    <span className="muted" style={{ width: 34, textAlign: 'right' }}>
                      {done}/{total}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
        <p className="muted">上一档全部会说，下一档自动打开。</p>
      </section>

      <section className="card">
        <h2>近 7 天卡点</h2>
        <div className="row" style={{ alignItems: 'flex-end', gap: 6 }}>
          {trend.map((value, index) => (
            <div key={index} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 18,
                  height: Math.round((value / maxTrend) * 48) + 4,
                  background: value > 0 ? 'var(--accent)' : 'var(--line)',
                  borderRadius: 4
                }}
              />
              <span className="muted" style={{ fontSize: 11 }}>
                {value}
              </span>
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 8 }}>
          卡点变少，说明表达在变顺。
        </p>
      </section>

      <section className="card">
        <h2>复习队列</h2>
        {queue.length === 0 ? (
          <p className="muted">暂时没有到期的条目。</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {queue.map((itemId) => {
              const item = ITEMS.find((candidate) => candidate.id === itemId);
              return <li key={itemId}>{item?.titleZh ?? itemId}</li>;
            })}
          </ul>
        )}
        <p className="muted" style={{ marginTop: 8 }}>
          队列按层取条目，并跨主题交错，避免只在熟悉的话题里会说。
        </p>
      </section>
    </>
  );
}
