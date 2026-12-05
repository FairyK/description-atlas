const PROMPTS = [
  { key: '整体', zh: '它是什么？像什么？', en: 'What is it? What does it look like?' },
  { key: '部分', zh: '它由哪几部分组成？', en: 'What parts is it made of?' },
  { key: '功能', zh: '每一部分干什么？', en: 'What does each part do?' },
  { key: '过程', zh: '它怎么变化？', en: 'How does it change over time?' }
];

export function Scaffold({ level }: { level: number }) {
  const showZh = level <= 4;
  const showEn = level <= 2;

  return (
    <section className="card">
      <h2>观察顺序</h2>
      <p className="muted">按这四步说，脑子就不会空白。难度越高，提示越少。</p>
      <div className="stack">
        {PROMPTS.map((prompt) => (
          <div className="row" key={prompt.key}>
            <span className="pill on">{prompt.key}</span>
            {showZh && <span>{prompt.zh}</span>}
            {showEn && <span className="muted">{prompt.en}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
