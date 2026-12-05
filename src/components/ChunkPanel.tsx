import { useState } from 'react';
import type { Item } from '../types';
import { PronunciationCard } from './PronunciationCard';

export function ChunkPanel({ item }: { item: Item }) {
  const [active, setActive] = useState(0);
  const chunk = item.chunks[active];

  return (
    <section className="card">
      <h2>英文映射</h2>
      <p className="muted">先说中文，再把中文换成可以整体调用的英文词块。点任意一块看它的口型与舌位。</p>
      <div className="stack">
        {item.chunks.map((candidate, index) => (
          <button
            key={candidate.en}
            className={index === active ? 'primary' : undefined}
            style={{ textAlign: 'left' }}
            onClick={() => setActive(index)}
          >
            {candidate.zh} → {candidate.en}
          </button>
        ))}
      </div>
      {chunk && <PronunciationCard chunk={chunk} />}
    </section>
  );
}
