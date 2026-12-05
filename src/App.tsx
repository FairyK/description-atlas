import { useEffect, useState } from 'react';
import { AtlasCard } from './components/AtlasCard';
import { CardPanel } from './components/CardPanel';
import { ChunkPanel } from './components/ChunkPanel';
import { DebatePanel } from './components/DebatePanel';
import { LogicPanel, LOGIC_TEMPLATES } from './components/LogicPanel';
import { MatchExercise } from './components/MatchExercise';
import { ProgressPanel } from './components/ProgressPanel';
import { RetellPanel } from './components/RetellPanel';
import { Scaffold } from './components/Scaffold';
import { ThemeBrowser } from './components/ThemeBrowser';
import { ITEMS } from './data/items';
import { THEMES } from './data/themes';
import { recommendedTier } from './lib/tiers';
import {
  STAGES,
  computeStage,
  defaultItemProgress,
  loadProgress,
  markChunk,
  markGate,
  markStuck,
  openTier,
  saveProgress,
  type Gate,
  type ProgressMap
} from './store/progress';
import type { ChunkTier } from './types';

export default function App() {
  const [itemId, setItemId] = useState(ITEMS[0].id);
  const [level, setLevel] = useState<number>(ITEMS[0].level);
  const [hideAtlas, setHideAtlas] = useState(false);
  const [sentences, setSentences] = useState<string[]>([]);
  const [logicTemplate, setLogicTemplate] = useState<string | null>(null);
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [tier, setTier] = useState<ChunkTier>(1);
  const [showCatalog, setShowCatalog] = useState(false);

  const item = ITEMS.find((candidate) => candidate.id === itemId) ?? ITEMS[0];
  const theme = THEMES.find((candidate) => candidate.id === item.themeId);
  const itemProgress = progress[item.id] ?? defaultItemProgress(item.level);
  const stage = computeStage(progress);
  const unlocked = STAGES.indexOf(stage) >= STAGES.indexOf('retell');
  const templateName = LOGIC_TEMPLATES.find((entry) => entry.id === logicTemplate)?.name;
  const reference = item.references[tier];

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    setLevel(item.level);
    setSentences([]);
    setTier(recommendedTier(item, progress[item.id]));
    // 切换条目时重新给出建议档位；进度变化不打断正在练的那一档
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  const handleGate = (gate: Gate, done: boolean) => {
    setProgress((current) => markGate(current, item.id, gate, done));
  };

  const handleStuck = (text: string) => {
    setProgress((current) => markStuck(current, item.id, text));
  };

  const handleChunk = (chunkId: string, known: boolean) => {
    setProgress((current) => markChunk(current, item.id, chunkId, known));
  };

  const handleOpenTier = (next: number) => {
    setProgress((current) => openTier(current, item.id, next));
  };

  return (
    <div className="app">
      <header>
        <h1>描述力图鉴</h1>
        <span className="muted">看图 → 中文复述 → 英文映射 → 知识卡 → 过关</span>
      </header>

      <nav>
        {ITEMS.map((candidate) => (
          <button
            key={candidate.id}
            className={candidate.id === item.id ? 'primary' : undefined}
            onClick={() => {
              setItemId(candidate.id);
              setShowCatalog(false);
            }}
          >
            {candidate.titleZh}
          </button>
        ))}
        <button
          className={showCatalog ? 'primary' : undefined}
          onClick={() => setShowCatalog((value) => !value)}
        >
          {showCatalog ? '收起目录' : '图鉴目录'}
        </button>
        <span className="muted">
          主题：{theme?.domain} / {theme?.nameZh}
        </span>
        <label className="row" style={{ gap: 6 }}>
          <span className="muted">提示强度</span>
          <input
            type="range"
            min={1}
            max={5}
            value={level}
            style={{ width: 120 }}
            onChange={(event) => setLevel(Number(event.target.value))}
          />
          <span className="muted">{level}/5</span>
        </label>
        <button onClick={() => setHideAtlas((value) => !value)}>
          {hideAtlas ? '显示图鉴' : '合上图鉴'}
        </button>
      </nav>

      <main>
        {templateName && <p className="muted">当前骨架：{templateName}</p>}

        {showCatalog && (
          <ThemeBrowser
            currentId={item.id}
            progress={progress}
            onSelect={(nextId) => {
              setItemId(nextId);
              setShowCatalog(false);
            }}
          />
        )}

        {!hideAtlas && <AtlasCard item={item} />}
        <Scaffold level={level} />

        <RetellPanel
          title="① 中文复述（对着图）"
          subtitle={`先说中文。按整体 → 部分 → 功能 → 过程说满 30 秒。当前对照原文为 ${tier} 档。`}
          referenceZh={reference.zh}
          referenceEn={reference.en}
          placeholder="用中文说一遍：它是什么、由什么组成、各部分干什么、怎么变化。"
          gate="withImage"
          gateLabel="对图能说"
          gateDone={itemProgress.gates.withImage}
          onGate={(done) => handleGate('withImage', done)}
          onStuck={handleStuck}
          sentences={sentences}
          onSentencesChange={setSentences}
        />

        <ChunkPanel
          item={item}
          progress={itemProgress}
          onChunk={handleChunk}
          onOpenTier={handleOpenTier}
          tier={tier}
          onTierChange={setTier}
        />

        <RetellPanel
          title="③ 合图复述"
          subtitle="点上面的「合上图鉴」，只看题目说一遍，中英都可以。"
          referenceZh={reference.zh}
          referenceEn={reference.en}
          placeholder="不看图，凭记忆说一遍。"
          gate="noImage"
          gateLabel="合图能说"
          gateDone={itemProgress.gates.noImage}
          onGate={(done) => handleGate('noImage', done)}
          onStuck={handleStuck}
          sentences={sentences}
          onSentencesChange={setSentences}
        />

        <RetellPanel
          title="④ 生成：补一个例子或比喻"
          subtitle="能举例子、打比方、给素材，才算真的有物可谈。"
          referenceZh={reference.zh}
          referenceEn={reference.en}
          placeholder="例如：它像一把收起来的伞，因为……"
          gate="generate"
          gateLabel="有想象和物料"
          gateDone={itemProgress.gates.generate}
          onGate={(done) => handleGate('generate', done)}
          onStuck={handleStuck}
          sentences={sentences}
          onSentencesChange={setSentences}
          variants={item.variants}
        />

        <CardPanel item={item} />
        <MatchExercise
          item={item}
          sentences={sentences}
          onSentencesChange={setSentences}
        />
        <LogicPanel selected={logicTemplate} onSelect={setLogicTemplate} />
        <DebatePanel unlocked={unlocked} />
      </main>

      <aside>
        <ProgressPanel progress={progress} now={Date.now()} />
      </aside>
    </div>
  );
}
