export type TimerMode = 'countdown30' | 'countdown60' | 'countup';

export type Timer = {
  start(): void;
  stop(): void;
  reset(): void;
  getSeconds(): number;
  isRunning(): boolean;
  isFinished(): boolean;
  onTick(cb: (seconds: number) => void): () => void;
};

const initialOf = (mode: TimerMode): number =>
  mode === 'countdown30' ? 30 : mode === 'countdown60' ? 60 : 0;

export function createTimer(mode: TimerMode): Timer {
  const initial = initialOf(mode);
  const isCountdown = mode !== 'countup';
  let seconds = initial;
  let running = false;
  let finished = false;
  let handle: ReturnType<typeof setInterval> | null = null;
  const listeners = new Set<(seconds: number) => void>();

  const emit = () => {
    listeners.forEach((cb) => cb(seconds));
  };

  const clear = () => {
    if (handle !== null) {
      clearInterval(handle);
      handle = null;
    }
  };

  const tick = () => {
    if (isCountdown) {
      if (seconds > 0) seconds -= 1;
      if (seconds === 0) {
        finished = true;
        running = false;
        clear();
      }
    } else {
      seconds += 1;
    }
    emit();
  };

  return {
    start() {
      if (running) return;
      if (isCountdown && finished) {
        seconds = initial;
        finished = false;
      }
      running = true;
      handle = setInterval(tick, 1000);
    },
    stop() {
      running = false;
      clear();
    },
    reset() {
      clear();
      running = false;
      finished = false;
      seconds = initial;
      emit();
    },
    getSeconds: () => seconds,
    isRunning: () => running,
    isFinished: () => finished,
    onTick(cb) {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    }
  };
}
