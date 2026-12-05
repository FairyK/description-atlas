import { CARDS } from '../data/cards';
import type { CardKind, Item } from '../types';
import { EnText } from './EnText';

const GROUPS: { kind: CardKind; label: string }[] = [
  { kind: 'expression', label: '表达手法' },
  { kind: 'logic', label: '表达逻辑' },
  { kind: 'debate', label: '思辨动作' }
];

export function CardPanel({ item }: { item: Item }) {
  const cards = CARDS.filter((card) => item.cardIds.includes(card.id));

  return (
    <section className="card">
      <h2>表达知识卡</h2>
      <p className="muted">这些卡只在这个条目用得上的时候出现，不是让你背的词典。</p>
      {GROUPS.map((group) => {
        const list = cards.filter((card) => card.kind === group.kind);
        if (list.length === 0) return null;
        return (
          <div key={group.kind} style={{ marginTop: 12 }}>
            <h3>{group.label}</h3>
            <div className="stack">
              {list.map((card) => (
                <div
                  key={card.id}
                  style={{ border: '0.5px solid var(--line)', borderRadius: 8, padding: 12 }}
                >
                  <p>
                    <strong>{card.titleZh}</strong>
                  </p>
                  <p>{card.bodyZh}</p>
                  <div className="pair" style={{ background: 'var(--bg)' }}>
                    <div className="pair-zh">例：{card.exampleZh}</div>
                    <div className="pair-en">
                      <EnText text={card.exampleEn} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
