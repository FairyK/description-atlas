import { useState } from 'react';
import { CARDS } from '../data/cards';
import type { Item } from '../types';

type Props = {
  item: Item;
  sentences: string[];
  onSentencesChange: (next: string[]) => void;
};

export function MatchExercise({ item, sentences, onSentencesChange }: Props) {
  const cards = CARDS.filter((card) => item.cardIds.includes(card.id));
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState('');
  const [skipped, setSkipped] = useState(false);

  if (skipped) {
    return (
      <section className="card">
        <h2>匹配练习</h2>
        <p className="muted">已跳过匹配。复述本身不受影响。</p>
      </section>
    );
  }

  const unmatched = sentences.filter((sentence) => !matches[sentence]);

  return (
    <section className="card">
      <h2>匹配练习</h2>
      <p className="muted">把你刚才说的句子，拖到它用到的表达卡上。这不是考试，是让自己看清“我用了哪种表达”。</p>

      {sentences.length === 0 ? (
        <div className="stack">
          <p className="muted">还没有句子。可以补打一句，或者直接跳过。</p>
          <textarea
            value={draft}
            placeholder="例如：它像一把收起来的伞。"
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="row">
            <button
              className="primary"
              disabled={!draft.trim()}
              onClick={() => {
                onSentencesChange([...sentences, draft.trim()]);
                setDraft('');
              }}
            >
              加入这句
            </button>
            <button onClick={() => setSkipped(true)}>跳过匹配</button>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: 16,
            marginTop: 12
          }}
        >
          <div className="stack">
            <h3>我说过的句子</h3>
            {unmatched.length === 0 && <p className="muted">全部句子都已匹配。</p>}
            {unmatched.map((sentence) => (
              <div
                key={sentence}
                draggable
                onDragStart={(event) => event.dataTransfer.setData('text/plain', sentence)}
                style={{
                  border: '0.5px solid var(--line)',
                  borderRadius: 8,
                  padding: 8,
                  cursor: 'grab'
                }}
              >
                {sentence}
              </div>
            ))}
          </div>

          <div className="stack">
            <h3>候选表达卡</h3>
            {cards.map((card) => (
              <div
                key={card.id}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const sentence = event.dataTransfer.getData('text/plain');
                  if (!sentence) return;
                  setMatches((current) => ({ ...current, [sentence]: card.id }));
                }}
                style={{
                  border: '0.5px solid var(--line)',
                  borderRadius: 8,
                  padding: 8,
                  background: 'var(--accent-soft)'
                }}
              >
                <p>
                  <strong>{card.titleZh}</strong>
                </p>
                <p className="muted">{card.bodyZh}</p>
              </div>
            ))}
          </div>

          {Object.keys(matches).length > 0 && (
            <div style={{ gridColumn: '1 / -1' }}>
              <h3>已匹配</h3>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {Object.entries(matches).map(([sentence, cardId]) => {
                  const card = cards.find((candidate) => candidate.id === cardId);
                  return (
                    <li key={sentence}>
                      {sentence} → {card?.titleZh ?? cardId}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
