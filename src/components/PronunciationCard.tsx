import { useState } from 'react';
import type { Chunk } from '../types';
import { isSpeechSupported, speak } from '../lib/speech';
import { EnText } from './EnText';

function MouthDiagram() {
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="口腔侧视示意">
      <title>口腔侧视示意</title>
      <rect x="6" y="6" width="108" height="108" rx="10" fill="#fffdf8" stroke="#ddd6c4" strokeWidth="1" />
      <path d="M26 40 H66" stroke="#1f4e3d" strokeWidth="2" fill="none" />
      <path d="M26 34 V46" stroke="#1f4e3d" strokeWidth="2" fill="none" />
      <path d="M26 80 Q52 66 88 80" stroke="#d9822b" strokeWidth="2" fill="none" />
      <text x="60" y="104" textAnchor="middle" fontSize="11" fill="#6b665c">
        口腔侧视示意
      </text>
    </svg>
  );
}

export function PronunciationCard({ chunk }: { chunk: Chunk }) {
  const [speechOk] = useState(() => isSpeechSupported());

  return (
    <div className="card" style={{ marginTop: 12, background: 'var(--bg)' }}>
      <h3>发音：口型与舌位</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 140px', gap: 12 }}>
        <div>
          <p>
            <strong>英文</strong>
          </p>
          <p>
            <EnText text={chunk.en} />
          </p>
          <p className="muted">整句音标：{chunk.pronEn.ipa}</p>
          <p>口型：{chunk.pronEn.mouth}</p>
          <p>舌位：{chunk.pronEn.tongue}</p>
          <p>常见错：{chunk.pronEn.commonError}</p>
          <button onClick={() => speak(chunk.en, 'en-US')} disabled={!speechOk}>
            朗读英文
          </button>

          <hr style={{ border: 'none', borderTop: '0.5px solid var(--line)', margin: '12px 0' }} />

          <p>
            <strong>中文</strong>　{chunk.zh}
          </p>
          <p className="muted">
            拼音：{chunk.pronZh.pinyin}　{chunk.pronZh.ipa}
          </p>
          <p>口型：{chunk.pronZh.mouth}</p>
          <p>舌位：{chunk.pronZh.tongue}</p>
          <p>常见错：{chunk.pronZh.commonError}</p>
          <button onClick={() => speak(chunk.zh, 'zh-CN')} disabled={!speechOk}>
            朗读中文
          </button>

          {!speechOk && (
            <p className="muted">当前浏览器不支持语音合成，请照上面的口型与舌位自己练。</p>
          )}
        </div>
        <MouthDiagram />
      </div>
    </div>
  );
}
