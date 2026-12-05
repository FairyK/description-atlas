import { useState } from 'react';
import type { Item } from '../types';

export function AtlasCard({ item }: { item: Item }) {
  const [active, setActive] = useState(0);
  const part = item.parts[active];

  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h2>
            {item.titleZh} · {item.titleEn}
          </h2>
          <p className="muted">{item.imageNote}</p>
        </div>
        <span className="pill on">难度 {item.level}/5</span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: 16,
          marginTop: 12
        }}
      >
        <div
          style={{
            background: 'var(--primary-soft)',
            border: '0.5px solid var(--line)',
            borderRadius: 'var(--radius)',
            minHeight: 160,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            padding: 12,
            textAlign: 'center'
          }}
        >
          {item.titleZh}（示意图占位）
        </div>

        <div className="stack">
          {item.parts.map((candidate, index) => (
            <button
              key={candidate.labelZh}
              className={index === active ? 'primary' : undefined}
              style={{ textAlign: 'left' }}
              onClick={() => setActive(index)}
            >
              {candidate.labelZh} · {candidate.labelEn}
            </button>
          ))}
        </div>
      </div>

      {part && (
        <div style={{ marginTop: 12 }}>
          <p>
            <strong>{part.labelZh}</strong>（{part.labelEn}）：{part.noteZh}
          </p>
          <p className="muted">{part.noteEn}</p>
        </div>
      )}

      <h3 style={{ marginTop: 12 }}>生长过程</h3>
      <ol style={{ margin: 0, paddingLeft: 20 }}>
        {item.process.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
