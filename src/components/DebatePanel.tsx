import { useState } from 'react';
import { CARDS } from '../data/cards';
import { DEBATES } from '../data/debates';

export function DebatePanel({ unlocked }: { unlocked: boolean }) {
  const [openId, setOpenId] = useState<string>(DEBATES[0].id);

  if (!unlocked) {
    return (
      <section className="card">
        <h2>思辨</h2>
        <p className="muted">
          完整的辩论练习在「复述」阶段稳定后解锁。逻辑卡（因果、对比、让步、反驳）从一开始就在描述练习里出现。
        </p>
      </section>
    );
  }

  const debate = DEBATES.find((item) => item.id === openId) ?? DEBATES[0];

  return (
    <section className="card">
      <h2>思辨：经典辩论卡</h2>
      <p className="muted">按「立场 → 理由 → 证据 → 反方 → 反驳 → 结论」拆开看，再自己说一遍。</p>

      <div className="row" style={{ marginBottom: 12 }}>
        {DEBATES.map((item) => (
          <button
            key={item.id}
            className={item.id === debate.id ? 'primary' : undefined}
            onClick={() => setOpenId(item.id)}
          >
            {item.topicZh}
          </button>
        ))}
      </div>

      <div className="stack">
        <p>
          <strong>立场</strong>　{debate.claimZh}
        </p>
        <div>
          <strong>理由</strong>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {debate.reasonsZh.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
        <div>
          <strong>证据</strong>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {debate.evidenceZh.map((evidence) => (
              <li key={evidence}>{evidence}</li>
            ))}
          </ul>
        </div>
        <div>
          <strong>反方会说</strong>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {debate.counterZh.map((counter) => (
              <li key={counter}>{counter}</li>
            ))}
          </ul>
        </div>
        <div>
          <strong>反驳</strong>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {debate.rebuttalZh.map((rebuttal) => (
              <li key={rebuttal}>{rebuttal}</li>
            ))}
          </ul>
        </div>
        <p>
          <strong>结论</strong>　{debate.conclusionZh}
        </p>
        <div className="row">
          {debate.cardIds.map((cardId) => {
            const card = CARDS.find((candidate) => candidate.id === cardId);
            return (
              <span className="pill on" key={cardId}>
                {card?.titleZh ?? cardId}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
