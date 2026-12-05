import { useState } from 'react';

const TEMPLATES = [
  {
    id: 'space',
    name: '空间顺序',
    desc: '从外到内 / 从上到下 / 从左到右',
    example: '从外到内：叶子、玉米粒、玉米芯。'
  },
  {
    id: 'time',
    name: '时间顺序',
    desc: '先……再……最后……',
    example: '先发芽，再抽穗，最后成熟。'
  },
  {
    id: 'partwhole',
    name: '部分—整体',
    desc: '它由……组成',
    example: '它由叶子、玉米粒和玉米芯组成。'
  },
  {
    id: 'cause',
    name: '因果',
    desc: '因为……所以……',
    example: '因为外面有叶子，所以里面的粒是干净的。'
  },
  {
    id: 'problem',
    name: '问题—解决',
    desc: '遇到什么问题 → 怎么解决',
    example: '玉米粒容易被虫吃，所以外面有叶子保护。'
  }
];

const CHECKS = [
  '有没有主语？',
  '顺序是不是只有一条？',
  '连接词说出口了吗？',
  '有没有跳步？'
];

type Props = {
  selected: string | null;
  onSelect: (templateId: string) => void;
};

export function LogicPanel({ selected, onSelect }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <section className="card">
      <h2>表达逻辑</h2>
      <p className="muted">先选一个骨架，再说内容。骨架选好了，顺序就不会乱。</p>

      <div className="stack">
        {TEMPLATES.map((template) => (
          <button
            key={template.id}
            className={selected === template.id ? 'primary' : undefined}
            style={{ textAlign: 'left' }}
            onClick={() => onSelect(template.id)}
          >
            <strong>{template.name}</strong>　{template.desc}
            <br />
            <span className="muted">例：{template.example}</span>
          </button>
        ))}
      </div>

      <h3 style={{ marginTop: 16 }}>清晰检查</h3>
      <div className="stack">
        {CHECKS.map((check) => (
          <label key={check} className="row" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              style={{ width: 'auto' }}
              checked={!!checked[check]}
              onChange={(event) =>
                setChecked((current) => ({ ...current, [check]: event.target.checked }))
              }
            />
            <span>{check}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

export const LOGIC_TEMPLATES = TEMPLATES;
