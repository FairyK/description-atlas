import { EnText } from './EnText';
import { ItemDiagram } from './ItemDiagram';
import type { Item } from '../types';

export function AtlasCard({ item }: { item: Item }) {
  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>
          {item.titleZh} · <EnText text={item.titleEn} />
        </h2>
        <span className="pill on">难度 {item.level}/5</span>
      </div>
      <p className="muted">{item.imageNote}</p>

      <ItemDiagram itemId={item.id} fallback={item.imageNote} />

      <h3 style={{ marginTop: 16 }}>部位：中英对照</h3>
      <div className="stack">
        {item.parts.map((part) => (
          <div className="pair" key={part.labelZh}>
            <div className="pair-zh">
              <strong>{part.labelZh}</strong>
              <br />
              {part.noteZh}
            </div>
            <div className="pair-en">
              <EnText text={part.labelEn} />
              <br />
              <EnText text={part.noteEn} />
            </div>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: 16 }}>生长过程</h3>
      <ol style={{ margin: 0, paddingLeft: 20 }}>
        {item.process.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h3 style={{ marginTop: 16 }}>科普</h3>
      <div className="stack">
        {item.science.map((fact) => (
          <div className="pair" key={fact.zh}>
            <div className="pair-zh">{fact.zh}</div>
            <div className="pair-en">
              <EnText text={fact.en} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
