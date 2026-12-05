import { useState } from 'react';
import { ITEMS } from '../data/items';
import { THEMES } from '../data/themes';
import { TIER_META, TIERS, chunksOfTier, knownCountOfTier } from '../lib/tiers';
import { defaultItemProgress, type ProgressMap } from '../store/progress';
import { EnText } from './EnText';

type Props = {
  currentId: string;
  onSelect: (itemId: string) => void;
  progress: ProgressMap;
};

/** 按「域 → 主题 → 条目」三级组织，未填充的主题明确标出，不假装有内容。 */
export function ThemeBrowser({ currentId, onSelect, progress }: Props) {
  const [domain, setDomain] = useState<string>('全部');

  const domains = [...new Set(THEMES.map((theme) => theme.domain))];
  const visibleThemes = THEMES.filter(
    (theme) => domain === '全部' || theme.domain === domain
  );

  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>图鉴目录</h2>
        <span className="muted">
          已有 {ITEMS.length} 个条目 · {THEMES.length} 个主题待填充
        </span>
      </div>
      <p className="muted">
        按领域挑选今天要练的条目。已练过的条目会显示三档进度。
      </p>

      <div className="row" style={{ marginBottom: 12 }}>
        <button
          className={domain === '全部' ? 'primary' : undefined}
          onClick={() => setDomain('全部')}
        >
          全部领域
        </button>
        {domains.map((name) => (
          <button
            key={name}
            className={domain === name ? 'primary' : undefined}
            onClick={() => setDomain(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {visibleThemes.map((theme) => {
        const items = ITEMS.filter((item) => item.themeId === theme.id);
        return (
          <div key={theme.id} style={{ marginBottom: 14 }}>
            <h3>
              {theme.domain} / {theme.nameZh}
              {items.length === 0 && <span className="muted">　待填充</span>}
            </h3>
            {items.length > 0 && (
              <div className="stack">
                {items.map((item) => {
                  const itemProgress = progress[item.id] ?? defaultItemProgress(item.level);
                  const current = item.id === currentId;
                  return (
                    <button
                      key={item.id}
                      className={current ? 'primary' : undefined}
                      style={{ textAlign: 'left' }}
                      onClick={() => onSelect(item.id)}
                    >
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <span>
                          <strong>{item.titleZh}</strong>　<EnText text={item.titleEn} />
                        </span>
                        <span className="pill">难度 {item.level}/5</span>
                      </div>
                      <div className="row" style={{ marginTop: 4, gap: 10 }}>
                        {TIERS.map((tier) => {
                          const total = chunksOfTier(item, tier).length;
                          const done = knownCountOfTier(item, tier, itemProgress);
                          return (
                            <span key={tier} className="muted" style={{ fontSize: 12 }}>
                              {tier} 档{TIER_META[tier].nameZh} {done}/{total}
                            </span>
                          );
                        })}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
