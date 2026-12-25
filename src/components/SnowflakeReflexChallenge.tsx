import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Award, RotateCcw, Snowflake, Timer } from 'lucide-react';
import { PageRoute } from '../data/visualEyezData';

interface ActiveFlakeTarget {
  id: number;
  xPct: number;
  yPct: number;
  speedPctPerSec: number;
  sizePx: number;
  spawnedAt: number;
}

interface CatchFlash {
  id: number;
  xPct: number;
  yPct: number;
  ms: number;
}

const GAME_DURATION_MS = 15000;

export function SnowflakeReflexChallenge({
  onNavigate,
  onAfterNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
  onAfterNavigate?: () => void;
}) {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_MS);
  const [targets, setTargets] = useState<ActiveFlakeTarget[]>([]);
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [flashes, setFlashes] = useState<CatchFlash[]>([]);

  const nextIdRef = useRef(1);
  const endTimeRef = useRef(0);
  const lastFrameRef = useRef(0);
  const rafRef = useRef(0);

  const createFlake = (yStart?: number): ActiveFlakeTarget => {
    const id = nextIdRef.current++;
    return {
      id,
      xPct: 10 + Math.random() * 80,
      yPct: yStart ?? 8 + Math.random() * 35,
      speedPctPerSec: 18 + Math.random() * 14,
      sizePx: 34 + (id % 3) * 4,
      spawnedAt: performance.now(),
    };
  };

  useEffect(() => {
    if (phase !== 'playing') return;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const remaining = Math.max(0, endTimeRef.current - now);
      setTimeLeftMs(remaining);

      if (remaining <= 0) {
        setPhase('done');
        setTargets([]);
        return;
      }

      setTargets((prev) =>
        prev.map((f) => {
          const nextY = f.yPct + f.speedPctPerSec * dt;
          if (nextY > 90) {
            return createFlake(8);
          }
          return { ...f, yPct: nextY };
        })
      );

      rafRef.current = window.requestAnimationFrame(loop);
    };

    lastFrameRef.current = performance.now();
    rafRef.current = window.requestAnimationFrame(loop);

    return () => window.cancelAnimationFrame(rafRef.current);
  }, [phase]);

  const startGame = () => {
    setReactionTimes([]);
    setFlashes([]);
    setTimeLeftMs(GAME_DURATION_MS);
    setTargets([createFlake(12), createFlake(28), createFlake(44)]);
    endTimeRef.current = performance.now() + GAME_DURATION_MS;
    setPhase('playing');
  };

  const catchFlake = (target: ActiveFlakeTarget) => {
    if (phase !== 'playing') return;
    const ms = Math.max(95, Math.round(performance.now() - target.spawnedAt));
    setReactionTimes((prev) => [...prev, ms]);

    const flashId = Date.now() + Math.random();
    setFlashes((prev) => [
      ...prev.slice(-5),
      { id: flashId, xPct: target.xPct, yPct: target.yPct, ms },
    ]);
    window.setTimeout(() => {
      setFlashes((prev) => prev.filter((fl) => fl.id !== flashId));
    }, 650);

    setTargets((prev) =>
      prev.map((f) => (f.id === target.id ? createFlake(8 + Math.random() * 25) : f))
    );
  };

  const avgMs = useMemo(
    () =>
      reactionTimes.length
        ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
        : 0,
    [reactionTimes]
  );
  const bestMs = useMemo(
    () => (reactionTimes.length ? Math.min(...reactionTimes) : 0),
    [reactionTimes]
  );

  const badgeTier =
    reactionTimes.length === 0
      ? 'Snow Spotter'
      : avgMs <= 520
      ? 'Gold Reindeer Reflex'
      : avgMs <= 820
      ? 'Silver Star Reflex'
      : 'Swift Winter Reflex';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-ve-navy tabular-nums">
            <Timer className="h-3.5 w-3.5 text-ve-blue-dark" />
            {(timeLeftMs / 1000).toFixed(1)}s Left
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 tabular-nums">
            <Snowflake className="h-3.5 w-3.5 text-amber-600" />
            Caught: {reactionTimes.length}
          </span>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white hover:bg-ve-navy-soft cursor-pointer"
        >
          {phase === 'idle' ? (
            <>
              <Snowflake className="h-3.5 w-3.5 text-sky-300" />
              <span>Start 15s Snowflake Sprint</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart 15s Sprint</span>
            </>
          )}
        </button>
      </div>

      {phase === 'done' ? (
        <div className="rounded-2xl border border-ve-border bg-gradient-to-br from-[#f3f8fe] via-white to-amber-50/70 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-900">
                <Award className="h-3.5 w-3.5 text-amber-600" />
                Holiday Reflex Time Badge · {badgeTier}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ve-navy">
                {reactionTimes.length > 0
                  ? `${avgMs} ms Avg Holiday Reflex`
                  : 'Time Up — Try Catching the Snowflakes!'}
              </h3>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Snowflakes Caught
              </p>
              <p className="font-display text-2xl font-extrabold text-ve-blue-dark">
                {reactionTimes.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-ve-border bg-white p-3">
              <p className="text-[11px] text-slate-500 font-semibold">Average Speed</p>
              <p className="font-display text-lg font-bold text-ve-navy tabular-nums">
                {reactionTimes.length ? `${avgMs} ms` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-ve-border bg-white p-3">
              <p className="text-[11px] text-slate-500 font-semibold">Fastest Catch</p>
              <p className="font-display text-lg font-bold text-ve-blue-dark tabular-nums">
                {reactionTimes.length ? `${bestMs} ms` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-ve-border bg-white p-3">
              <p className="text-[11px] text-slate-500 font-semibold">Tier Earned</p>
              <p className="font-display text-xs sm:text-sm font-bold text-emerald-700 mt-1">
                {badgeTier}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-ve-ink-muted max-w-md">
              Peripheral target detection and fast saccadic shifts power athletic timing in our <strong>Sports Vision</strong> program.
            </p>
            <button
              type="button"
              onClick={() => {
                onAfterNavigate?.();
                onNavigate('/treatments/sports-vision');
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white hover:bg-ve-navy-soft cursor-pointer"
            >
              <span>Explore Sports Vision</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative h-60 sm:h-68 overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-b from-[#071830] via-[#0b2545] to-[#133b6b] select-none">
          {/* Decorative starry sky specks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 18% 24%, #fff 1px, transparent 1px), radial-gradient(circle at 78% 18%, #bae6fd 1.5px, transparent 1.5px), radial-gradient(circle at 52% 65%, #fff 1px, transparent 1px), radial-gradient(circle at 86% 74%, #fde68a 1.5px, transparent 1.5px)',
            }}
          />

          {phase === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
              <Snowflake className="h-10 w-10 text-sky-300 animate-pulse" />
              <div className="space-y-1">
                <p className="font-display text-lg font-bold">
                  Catch the Falling Snowflakes (15s)
                </p>
                <p className="text-xs text-sky-100/85 max-w-sm">
                  Tap glowing falling snowflakes across your peripheral field as fast as you can to earn your Holiday Reflex Time badge!
                </p>
              </div>
              <button
                type="button"
                onClick={startGame}
                className="rounded-full bg-white px-5 py-2 text-xs font-bold text-ve-navy hover:bg-sky-100 cursor-pointer"
              >
                Start 15s Challenge →
              </button>
            </div>
          )}

          {phase === 'playing' &&
            targets.map((flake) => (
              <button
                key={flake.id}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  catchFlake(flake);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    catchFlake(flake);
                  }
                }}
                aria-label="Catch falling snowflake target"
                style={{
                  left: `${flake.xPct}%`,
                  top: `${flake.yPct}%`,
                  width: `${flake.sizePx}px`,
                  height: `${flake.sizePx}px`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-sky-200/80 bg-sky-400/25 text-white shadow-[0_0_14px_rgba(125,211,252,0.75)] backdrop-blur-xs hover:scale-115 active:scale-90 transition-transform cursor-pointer"
              >
                <Snowflake className="h-5 w-5 text-white drop-shadow" />
              </button>
            ))}

          {flashes.map((fl) => (
            <span
              key={fl.id}
              aria-hidden="true"
              style={{ left: `${fl.xPct}%`, top: `${fl.yPct}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-extrabold text-amber-300 drop-shadow animate-bounce"
            >
              {fl.ms}ms!
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
