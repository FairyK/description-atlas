import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTimer } from './timer';

describe('createTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down from 30 and finishes', () => {
    const timer = createTimer('countdown30');
    expect(timer.getSeconds()).toBe(30);

    timer.start();
    vi.advanceTimersByTime(1000);
    expect(timer.getSeconds()).toBe(29);

    vi.advanceTimersByTime(29000);
    expect(timer.getSeconds()).toBe(0);
    expect(timer.isFinished()).toBe(true);
    expect(timer.isRunning()).toBe(false);
  });

  it('counts down from 60', () => {
    const timer = createTimer('countdown60');
    expect(timer.getSeconds()).toBe(60);

    timer.start();
    vi.advanceTimersByTime(60000);
    expect(timer.getSeconds()).toBe(0);
    expect(timer.isFinished()).toBe(true);
  });

  it('counts up and never finishes', () => {
    const timer = createTimer('countup');
    expect(timer.getSeconds()).toBe(0);

    timer.start();
    vi.advanceTimersByTime(3000);
    expect(timer.getSeconds()).toBe(3);
    expect(timer.isFinished()).toBe(false);
    expect(timer.isRunning()).toBe(true);
  });

  it('reset restores the initial value and stops running', () => {
    const timer = createTimer('countdown30');
    timer.start();
    vi.advanceTimersByTime(5000);
    timer.reset();

    expect(timer.getSeconds()).toBe(30);
    expect(timer.isRunning()).toBe(false);
    expect(timer.isFinished()).toBe(false);
  });

  it('notifies subscribers and can unsubscribe', () => {
    const timer = createTimer('countup');
    const seen: number[] = [];
    const off = timer.onTick((s) => seen.push(s));

    timer.start();
    vi.advanceTimersByTime(2000);
    off();
    vi.advanceTimersByTime(2000);

    expect(seen).toEqual([1, 2]);
  });
});
