import { useEffect, useRef, useState } from 'react';
import { createRecorder, type Recorder } from '../lib/recorder';
import { createTimer, type TimerMode } from '../lib/timer';
import type { Gate } from '../store/progress';
import { EnText } from './EnText';

type Props = {
  title: string;
  subtitle: string;
  referenceZh: string;
  referenceEn?: string;
  placeholder: string;
  gate: Gate;
  gateLabel: string;
  gateDone: boolean;
  onGate: (done: boolean) => void;
  onStuck: (text: string) => void;
  sentences: string[];
  onSentencesChange: (next: string[]) => void;
  variants?: string[];
};

const MODES: { id: TimerMode; label: string }[] = [
  { id: 'countdown30', label: '30 秒倒计时' },
  { id: 'countdown60', label: '60 秒倒计时' },
  { id: 'countup', label: '正向计时' }
];

function splitSentences(text: string): string[] {
  return text
    .split(/[。！？!?\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function RetellPanel({
  title,
  subtitle,
  referenceZh,
  referenceEn,
  placeholder,
  gateLabel,
  gateDone,
  onGate,
  onStuck,
  sentences,
  onSentencesChange,
  variants
}: Props) {
  const [mode, setMode] = useState<TimerMode>('countdown30');
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const [text, setText] = useState('');
  const [showReference, setShowReference] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recorded, setRecorded] = useState<Blob | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const timerRef = useRef(createTimer('countdown30'));
  const recorderRef = useRef<Recorder | null>(null);
  if (recorderRef.current === null) recorderRef.current = createRecorder();
  const [supported, setSupported] = useState(() => recorderRef.current!.isSupported());

  useEffect(() => {
    const timer = createTimer(mode);
    timerRef.current = timer;
    setSeconds(timer.getSeconds());
    setRunning(false);
    const off = timer.onTick((value) => setSeconds(value));
    return () => {
      off();
      timer.stop();
    };
  }, [mode]);

  useEffect(() => {
    return () => {
      recorderRef.current?.dispose();
    };
  }, []);

  const collect = (source: string) => {
    const found = splitSentences(source);
    if (found.length === 0) return;
    const merged = [...sentences];
    for (const sentence of found) {
      if (!merged.includes(sentence)) merged.push(sentence);
    }
    onSentencesChange(merged);
  };

  const handleRecord = async () => {
    const recorder = recorderRef.current!;
    if (!recording) {
      await recorder.start();
      if (!recorder.isSupported()) {
        setSupported(false);
        setNotice('没有拿到麦克风权限，已切换为文字复述，流程不受影响。');
        return;
      }
      setRecording(true);
      return;
    }
    const blob = await recorder.stop();
    setRecording(false);
    setRecorded(blob);
  };

  return (
    <section className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>{title}</h2>
        <span className={gateDone ? 'pill on' : 'pill'}>{gateDone ? `已过关：${gateLabel}` : gateLabel}</span>
      </div>
      <p className="muted">{subtitle}</p>

      {variants && variants.length > 0 && (
        <div className="stack" style={{ marginBottom: 8 }}>
          <h3>变式任务</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {variants.map((variant) => (
              <li key={variant}>{variant}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="row" style={{ marginBottom: 8 }}>
        {MODES.map((option) => (
          <button
            key={option.id}
            className={option.id === mode ? 'primary' : undefined}
            onClick={() => setMode(option.id)}
          >
            {option.label}
          </button>
        ))}
        <span className="pill on" style={{ fontSize: 13 }}>
          {seconds} 秒
        </span>
        <button onClick={() => { timerRef.current.start(); setRunning(true); }} disabled={running}>
          开始
        </button>
        <button onClick={() => { timerRef.current.stop(); setRunning(false); }} disabled={!running}>
          暂停
        </button>
        <button
          onClick={() => {
            timerRef.current.reset();
            setSeconds(timerRef.current.getSeconds());
            setRunning(false);
          }}
        >
          重置
        </button>
      </div>

      <div className="row" style={{ marginBottom: 8 }}>
        <button onClick={handleRecord} disabled={!supported}>
          {recording ? '停止录音' : '录音'}
        </button>
        <button
          onClick={() => recorded && recorderRef.current?.play(recorded)}
          disabled={!recorded}
        >
          回听
        </button>
        {!supported && <span className="muted">当前环境不支持录音，用文字复述即可。</span>}
      </div>

      {notice && <p className="muted">{notice}</p>}

      <textarea
        value={text}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
      />

      <div className="row" style={{ marginTop: 8 }}>
        <button
          className="primary"
          disabled={!text.trim()}
          onClick={() => {
            collect(text);
            onGate(true);
          }}
        >
          这段我说顺了（标记过关）
        </button>
        <button
          disabled={!text.trim()}
          onClick={() => {
            onStuck(text);
            setText('');
          }}
        >
          卡住了，记入复习
        </button>
        <button disabled={!text.trim()} onClick={() => collect(text)}>
          把句子加入匹配
        </button>
        <button onClick={() => setShowReference((value) => !value)}>
          {showReference ? '收起对照原文' : '展开对照原文'}
        </button>
      </div>

      {showReference && (
        <div style={{ marginTop: 8 }}>
          <h3>对照原文（先自己说，再看）</h3>
          <div className="pair">
            <div className="pair-zh">{referenceZh}</div>
            <div className="pair-en">
              {referenceEn ? <EnText text={referenceEn} /> : <span className="muted">（本步只看中文）</span>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
