import { useState } from 'react';
import type { Item } from '../types';
import { EnText } from './EnText';
import { PronunciationCard } from './PronunciationCard';

export function ChunkPanel({ item }: { item: Item }) {
  const [showBasic, setShowBasic] = useState(true);
  const [activeKey, setActiveKey] = useState(item.chunks[0]?.en ?? '');

  const all = [...item.chunks, ...item.advancedChunks];
  const active = all.find((chunk) => chunk.en === activeKey) ?? all[0];

  const groups = [
    { label: '基础词块', list: item.chunks, visible: showBasic },
    { label: '进阶词块', list: item.advancedChunks, visible: true }
  ];

  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>英文映射</h2>
        <button onClick={() => setShowBasic((value) => !value)}>
          {showBasic ? '隐藏基础词块' : '显示基础词块'}
        </button>
      </div>
      <p className="muted">
        左边中文、右边英文并排对照。点任意一行，看它的口型与舌位。觉得基础词块太简单，可以直接隐藏。
      </p>

      {groups.map((group) =>
        group.visible && group.list.length > 0 ? (
          <div key={group.label} style={{ marginTop: 12 }}>
            <h3>{group.label}</h3>
            <div className="stack">
              {group.list.map((chunk) => (
                <div
                  className="pair"
                  key={chunk.en}
                  onClick={() => setActiveKey(chunk.en)}
                  style={{
                    cursor: 'pointer',
                    borderColor:
                      active?.en === chunk.en ? 'var(--primary)' : 'var(--line)'
                  }}
                >
                  <div className="pair-zh">{chunk.zh}</div>
                  <div className="pair-en">
                    <EnText text={chunk.en} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null
      )}

      {active && <PronunciationCard chunk={active} />}
    </section>
  );
}
