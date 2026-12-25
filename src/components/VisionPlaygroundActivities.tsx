import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Eye,
  MoveHorizontal,
  RotateCcw,
  Snowflake,
  Sparkles,
  Timer,
} from 'lucide-react';
import { IMAGES, PageRoute } from '../data/visualEyezData';
import { SnowflakeReflexChallenge } from './SnowflakeReflexChallenge';

export type ActivityId =
  | 'colour-vision'
  | 'eye-chart'
  | 'optical-illusions'
  | 'blur-comparison'
  | 'focus-shift'
  | 'reaction-game';

export type ActivityCategory =
  | 'all'
  | 'colour'
  | 'experiments'
  | 'illusions'
  | 'focus'
  | 'reaction';

export interface ActivityMeta {
  id: ActivityId;
  category: Exclude<ActivityCategory, 'all'>;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  duration: string;
  clinicalInsight: string;
}

export const PLAYGROUND_ACTIVITIES: ActivityMeta[] = [
  {
    id: 'colour-vision',
    category: 'colour',
    categoryLabel: 'Colour Vision',
    title: 'Colour Vision Challenge',
    shortDescription: 'Decode dotted Ishihara-style colour plates including a festive Christmas Ornament plate.',
    duration: '6 Plates · 1 Min',
    clinicalInsight: 'Evaluates how L, M, and S retinal cone receptors distinguish subtle chromatic contrast.',
  },
  {
    id: 'eye-chart',
    category: 'focus',
    categoryLabel: 'Focus & Clarity',
    title: 'Eye Chart Game',
    shortDescription: 'Read shrinking Snellen & directional optotypes from 6/60 down to 6/6 clarity.',
    duration: '7 Levels · 1 Min',
    clinicalInsight: 'Demonstrates static resolving power—the baseline before checking binocular teaming.',
  },
  {
    id: 'optical-illusions',
    category: 'illusions',
    categoryLabel: 'Optical Illusions',
    title: 'Optical Illusions',
    shortDescription: 'Test interactive brain-perception illusions and reveal the geometry behind them.',
    duration: '4 Illusions · Interactive',
    clinicalInsight: 'Shows how the visual cortex interprets context, edge contrast, and motion adaptation.',
  },
  {
    id: 'blur-comparison',
    category: 'experiments',
    categoryLabel: 'Visual Experiments',
    title: 'Blur Comparison',
    shortDescription: 'Drag a split divider across scenic and classroom views from 0.00 D to -6.00 D.',
    duration: 'Live Slider · Interactive',
    clinicalInsight: 'Visualizes how rising myopia softens distant detail and why early myopia control matters.',
  },
  {
    id: 'focus-shift',
    category: 'focus',
    categoryLabel: 'Focus & Clarity',
    title: 'Focus Shift',
    shortDescription: 'Switch lens focus between near print and far targets and spot crowded symbols.',
    duration: 'Dual Lab · 1 Min',
    clinicalInsight: 'Illustrates accommodative flexibility—how quickly your eye lens shifts between desk and board.',
  },
  {
    id: 'reaction-game',
    category: 'reaction',
    categoryLabel: 'Reaction Games',
    title: 'Reaction Challenge',
    shortDescription: 'Measure your visual-motor response speed in milliseconds across a calibrated grid.',
    duration: '5 Rounds · Milliseconds',
    clinicalInsight: 'Mirrors Sports Vision & saccadic reaction drills used to train athletic hand-eye timing.',
  },
];

/* ================================================================== */
/* 1. COLOUR VISION CHALLENGE (Seeded Canvas Ishihara Plates)         */
/* ================================================================== */

interface PlateSpec {
  number: string;
  choices: string[];
  fgColors: string[];
  bgColors: string[];
  note: string;
  shape?: 'ornament';
  badge?: string;
}

const ISHIHARA_PLATES: PlateSpec[] = [
  {
    number: '12',
    choices: ['12', '18', '72', 'Unsure'],
    fgColors: ['#e06a3b', '#ee834a', '#d4582e'],
    bgColors: ['#7fa3b8', '#90b3c7', '#6a8fa4', '#a4c2d4'],
    note: 'Control plate: clearly visible across all colour-vision profiles.',
  },
  {
    number: '8',
    choices: ['8', '3', '6', 'Unsure'],
    fgColors: ['#d65c4b', '#e37158', '#c64c3d'],
    bgColors: ['#699c6d', '#7eb078', '#5b8a60', '#96be88'],
    note: 'Classic red-green plate testing medium- and long-wavelength cone contrast.',
  },
  {
    number: '29',
    choices: ['29', '70', '20', 'Unsure'],
    fgColors: ['#d9653c', '#ea7b4f', '#c7532d'],
    bgColors: ['#749c5a', '#8bad6e', '#63884c', '#a3be82'],
    note: 'Distinguishes normal trichromatic sight from red-green protan/deutan shifts.',
  },
  {
    number: '5',
    choices: ['5', '2', '6', 'Unsure'],
    fgColors: ['#5f9968', '#74ad7b', '#4d8556'],
    bgColors: ['#d97455', '#e48868', '#c86346', '#eba080'],
    note: 'Inverted green figure on warm terracotta background.',
  },
  {
    number: '74',
    choices: ['74', '21', '71', 'Unsure'],
    fgColors: ['#679e5e', '#7db272', '#558a4d'],
    bgColors: ['#cc6e47', '#dc8258', '#ba5d39', '#e69b74'],
    note: 'Subtle saturation test; red-green deficiency often perceives 21 or struggles to separate edges.',
  },
  {
    number: 'Ornament',
    shape: 'ornament',
    badge: 'Holiday Bonus Plate · Red-Green',
    choices: ['Ornament', 'Star', 'Tree', 'Unsure'],
    fgColors: ['#d94638', '#ea5b47', '#c2372a'],
    bgColors: ['#569463', '#6dad77', '#467e51', '#88bf8d'],
    note: 'Festive Christmas Ornament shape hidden inside pine-green dots—tests classic holiday red-green cone discrimination.',
  },
];

function drawPlateMask(plate: PlateSpec, size: number): Uint8ClampedArray {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#fff';

  if (plate.shape === 'ornament') {
    const cx = size / 2;
    const cy = size * 0.56;
    const r = size * 0.255;

    // Hanging loop ring
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = size * 0.032;
    ctx.beginPath();
    ctx.arc(cx, size * 0.175, size * 0.052, 0, Math.PI * 2);
    ctx.stroke();

    // Ornament crown cap
    ctx.fillRect(cx - size * 0.075, size * 0.22, size * 0.15, size * 0.085);

    // Classic round Christmas bauble body
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.font = `800 ${Math.round(size * (plate.number.length > 1 ? 0.48 : 0.56))}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(plate.number, size / 2, size / 2 + 4);
  }

  return ctx.getImageData(0, 0, size, size).data;
}

function IshiharaCanvas({ plate, seed }: { plate: PlateSpec; seed: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 256;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, size, size);
    const mask = drawPlateMask(plate, size);

    // Deterministic pseudo-random generator
    let s = (seed + 1) * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    const circles: { x: number; y: number; r: number }[] = [];
    const center = size / 2;
    const maxRadius = size / 2 - 6;

    for (let attempt = 0; attempt < 2600 && circles.length < 520; attempt++) {
      const r = 3.2 + rand() * 5.8;
      const angle = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * (maxRadius - r);
      const x = center + Math.cos(angle) * dist;
      const y = center + Math.sin(angle) * dist;

      let overlaps = false;
      for (const c of circles) {
        const dx = c.x - x;
        const dy = c.y - y;
        if (dx * dx + dy * dy < (c.r + r + 1.4) * (c.r + r + 1.4)) {
          overlaps = true;
          break;
        }
      }
      if (overlaps) continue;
      circles.push({ x, y, r });

      const px = Math.min(size - 1, Math.max(0, Math.round(x)));
      const py = Math.min(size - 1, Math.max(0, Math.round(y)));
      const isFg = mask[(py * size + px) * 4] > 128;
      const palette = isFg ? plate.fgColors : plate.bgColors;
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [plate, seed]);

  return (
    <canvas
      ref={canvasRef}
      width={256}
      height={256}
      aria-label="Ishihara colour vision test plate"
      className="mx-auto h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-white shadow-inner border border-ve-border"
    />
  );
}

export function ColourVisionActivity({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);

  const finished = idx >= ISHIHARA_PLATES.length;
  const answeredIndices = Object.keys(answers).map(Number);
  const totalAttempted = answeredIndices.length;
  const score = answeredIndices.filter((i) => answers[i] === ISHIHARA_PLATES[i]?.number).length;

  const choose = (choice: string) => {
    const plate = ISHIHARA_PLATES[idx];
    const correct = choice === plate.number;
    setAnswers((prev) => ({ ...prev, [idx]: choice }));
    setLastFeedback(
      correct
        ? `Correct (${plate.number}). ${plate.note}`
        : `You selected ${choice}; plate shows ${plate.number}. ${plate.note}`
    );
    setIdx((prev) => prev + 1);
  };

  const reset = () => {
    setIdx(0);
    setAnswers({});
    setLastFeedback(null);
  };

  if (finished) {
    const allCorrect = totalAttempted > 0 && score === totalAttempted;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-ve-border bg-ve-blue-soft/60 p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-ve-ink">
              Score: {score} / {totalAttempted || ISHIHARA_PLATES.length} Plates Correct
            </h3>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-ve-border bg-white px-4 py-2 text-xs font-semibold text-ve-ink hover:bg-ve-surface cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry Challenge</span>
            </button>
          </div>
          <p className="text-sm text-ve-ink-muted leading-relaxed">
            {allCorrect
              ? `All ${totalAttempted} ${totalAttempted === 1 ? 'plate' : 'plates'} read accurately—consistent with normal red-green colour differentiation on this screen.`
              : 'One or more plates were missed or uncertain. Screen brightness and night-shift filters can affect colour plates; for an official clinical Ishihara & Farnsworth D-15 test, visit Visual Eyez India.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500">
            Educational demonstration only—not a formal occupational colour-vision certificate.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/appointment')}
            className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-ve-navy-soft cursor-pointer"
          >
            <span>Book Clinical Colour Test</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  const currentPlate = ISHIHARA_PLATES[idx];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-5 flex flex-col items-center space-y-2">
        <IshiharaCanvas plate={currentPlate} seed={idx + 1} />
        <p className="text-xs font-semibold text-slate-500 tabular-nums">
          Plate {idx + 1} of {ISHIHARA_PLATES.length}
        </p>
      </div>

      <div className="md:col-span-7 space-y-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              {currentPlate.badge ?? 'Ishihara-Style Plate Challenge'}
            </p>
            {idx < ISHIHARA_PLATES.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  setIdx(ISHIHARA_PLATES.length - 1);
                  setLastFeedback(null);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Snowflake className="h-3 w-3 text-red-600" />
                <span>Try Holiday Ornament Plate</span>
              </button>
            )}
          </div>
          <h3 className="font-display text-xl font-bold text-ve-ink">
            {currentPlate.shape === 'ornament'
              ? 'Which festive shape do you see inside the red-green dots?'
              : 'Which number do you see inside the dotted circle?'}
          </h3>
          <p className="text-xs text-ve-ink-muted">
            View at normal arm’s length without night-light/amber screen filters turned on.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {currentPlate.choices.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              className="rounded-xl border border-ve-border bg-ve-surface py-3 text-base font-bold text-ve-ink hover:border-ve-navy hover:bg-ve-navy hover:text-white transition-colors cursor-pointer"
            >
              {c}
            </button>
          ))}
        </div>

        {lastFeedback && (
          <div className="rounded-xl border border-ve-border bg-ve-surface p-3.5 text-xs text-ve-ink-muted">
            {lastFeedback}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================== */
/* 2. EYE CHART GAME (Snellen / Tumbling-E Acuity Challenge)          */
/* ================================================================== */

const SNELLEN_LEVELS = [
  { level: '6/60', fontSize: 58, target: 'E', options: ['E', 'F', 'P', 'L'] },
  { level: '6/36', fontSize: 42, target: 'F', options: ['E', 'F', 'T', 'P'] },
  { level: '6/24', fontSize: 30, target: 'T', options: ['T', 'L', 'Z', 'F'] },
  { level: '6/18', fontSize: 22, target: 'P', options: ['P', 'R', 'D', 'O'] },
  { level: '6/12', fontSize: 16, target: 'Z', options: ['Z', 'N', 'E', 'L'] },
  { level: '6/9', fontSize: 12, target: 'D', options: ['D', 'O', 'P', 'C'] },
  { level: '6/6', fontSize: 9.5, target: 'C', options: ['C', 'O', 'D', 'E'] },
];

export function EyeChartActivity({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [step, setStep] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [bestLevel, setBestLevel] = useState('—');

  const done = step >= SNELLEN_LEVELS.length;
  const current = SNELLEN_LEVELS[step];

  const pickLetter = (letter: string) => {
    if (letter === current.target) {
      setCorrectCount((c) => c + 1);
      setBestLevel(current.level);
    }
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setCorrectCount(0);
    setBestLevel('—');
  };

  if (done) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-ve-border bg-ve-blue-soft/60 p-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-ve-ink">
              Reached {bestLevel} · {correctCount} / {SNELLEN_LEVELS.length} Correct
            </h3>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-ve-border bg-white px-4 py-2 text-xs font-semibold text-ve-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Play Again</span>
            </button>
          </div>
          <p className="text-sm text-ve-ink-muted leading-relaxed">
            Remember: <strong>Your vision is more than 6/6.</strong> Even with crisp distance acuity, many children and professionals experience convergence fatigue, skipping lines, or lazy eye suppression that only a 60–90 minute functional assessment detects.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/evaluation')}
          className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          <span>See What a 60–90 Min Evaluation Checks</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <span>Level {step + 1} of {SNELLEN_LEVELS.length} · Snellen Line {current.level}</span>
        <span>Hold screen at normal reading distance (~45 cm)</span>
      </div>

      <div className="rounded-2xl border border-ve-border bg-white py-10 px-6 text-center shadow-inner flex flex-col items-center justify-center min-h-[170px]">
        <p
          className="font-mono font-extrabold text-ve-navy tracking-widest select-none leading-none"
          style={{ fontSize: `${current.fontSize}px` }}
        >
          {current.target}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-ve-ink">Select the letter shown above:</p>
        <div className="grid grid-cols-4 gap-2.5">
          {current.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => pickLetter(opt)}
              className="rounded-xl border border-ve-border bg-ve-surface py-3 text-base font-bold text-ve-ink hover:border-ve-navy hover:bg-ve-navy hover:text-white transition-colors cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* 3. OPTICAL ILLUSIONS LAB                                           */
/* ================================================================== */

export function OpticalIllusionsActivity() {
  const [illusionTab, setIllusionTab] = useState<'muller' | 'ebbinghaus' | 'hermann' | 'spiral'>('muller');
  const [revealMuller, setRevealMuller] = useState(false);
  const [revealEbbinghaus, setRevealEbbinghaus] = useState(false);
  const [spiralSpinning, setSpiralSpinning] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'muller', label: '1. Müller-Lyer Lines' },
          { id: 'ebbinghaus', label: '2. Ebbinghaus Circles' },
          { id: 'hermann', label: '3. Hermann Contrast Grid' },
          { id: 'spiral', label: '4. Motion Aftereffect' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setIllusionTab(tab.id as typeof illusionTab)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
              illusionTab === tab.id
                ? 'border-ve-navy bg-ve-navy text-white'
                : 'border-ve-border bg-ve-surface text-ve-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {illusionTab === 'muller' && (
        <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Which horizontal shaft is longer?
              </h3>
              <p className="text-xs text-ve-ink-muted">
                Toggle the guide lines to prove both shafts have the exact same length.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealMuller((r) => !r)}
              className="rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {revealMuller ? 'Hide Alignment Proof' : 'Reveal Alignment Proof'}
            </button>
          </div>

          <svg viewBox="0 0 420 150" className="w-full max-w-md mx-auto bg-white rounded-xl border border-ve-border p-3">
            {revealMuller && (
              <>
                <line x1="110" y1="18" x2="110" y2="132" stroke="#0095d9" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="310" y1="18" x2="310" y2="132" stroke="#0095d9" strokeWidth="1.5" strokeDasharray="4 3" />
              </>
            )}
            {/* Top line: outward fins */}
            <line x1="110" y1="45" x2="310" y2="45" stroke="#0b2545" strokeWidth="3.5" strokeLinecap="round" />
            <polyline points="128,31 110,45 128,59" fill="none" stroke="#0b2545" strokeWidth="3" strokeLinecap="round" />
            <polyline points="292,31 310,45 292,59" fill="none" stroke="#0b2545" strokeWidth="3" strokeLinecap="round" />

            {/* Bottom line: inward fins */}
            <line x1="110" y1="105" x2="310" y2="105" stroke="#0b2545" strokeWidth="3.5" strokeLinecap="round" />
            <polyline points="92,91 110,105 92,119" fill="none" stroke="#0b2545" strokeWidth="3" strokeLinecap="round" />
            <polyline points="328,91 310,105 328,119" fill="none" stroke="#0b2545" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      )}

      {illusionTab === 'ebbinghaus' && (
        <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Which blue center circle is larger?
              </h3>
              <p className="text-xs text-ve-ink-muted">
                Hide the surrounding context rings to verify both center circles are identical.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealEbbinghaus((r) => !r)}
              className="rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {revealEbbinghaus ? 'Show Surrounding Rings' : 'Hide Surrounding Rings'}
            </button>
          </div>

          <svg viewBox="0 0 420 180" className="w-full max-w-md mx-auto bg-white rounded-xl border border-ve-border">
            <circle cx="120" cy="90" r="14" fill="#0095d9" />
            <circle cx="300" cy="90" r="14" fill="#0095d9" />
            {!revealEbbinghaus && (
              <>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <circle
                    key={`big-${deg}`}
                    cx={120 + Math.cos((deg * Math.PI) / 180) * 48}
                    cy={90 + Math.sin((deg * Math.PI) / 180) * 48}
                    r="20"
                    fill="#0b2545"
                  />
                ))}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <circle
                    key={`sm-${deg}`}
                    cx={300 + Math.cos((deg * Math.PI) / 180) * 29}
                    cy={90 + Math.sin((deg * Math.PI) / 180) * 29}
                    r="7"
                    fill="#0b2545"
                  />
                ))}
              </>
            )}
          </svg>
        </div>
      )}

      {illusionTab === 'hermann' && (
        <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-ve-ink">
              Hermann Contrast Grid (Lateral Inhibition)
            </h3>
            <p className="text-xs text-ve-ink-muted">
              Look across the white intersections: faint grey spots flicker in peripheral vision, yet disappear wherever you look directly!
            </p>
          </div>
          <div className="mx-auto w-fit rounded-xl bg-white p-3 border border-ve-border">
            <div className="grid grid-cols-5 gap-2.5 bg-white p-1">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className="h-9 w-9 sm:h-11 sm:w-11 bg-ve-navy rounded-xs" />
              ))}
            </div>
          </div>
        </div>
      )}

      {illusionTab === 'spiral' && (
        <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-4 text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-left">
            <div>
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Motion Cortex Adaptation
              </h3>
              <p className="text-xs text-ve-ink-muted">
                Stare at the center dot while spinning for 8–10 seconds, then press Stop—your visual cortex briefly perceives reverse drift.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSpiralSpinning((s) => !s)}
              className="rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {spiralSpinning ? 'Stop Rotation' : 'Start Gentle Spin'}
            </button>
          </div>

          <div className="flex justify-center py-2">
            <svg
              viewBox="0 0 200 200"
              className={`h-48 w-48 transition-transform ${
                spiralSpinning ? 'animate-[spin_2.2s_linear_infinite]' : ''
              }`}
            >
              {[18, 34, 50, 66, 82].map((r, i) => (
                <circle
                  key={r}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="none"
                  stroke={i % 2 === 0 ? '#0b2545' : '#0095d9'}
                  strokeWidth="6"
                  strokeDasharray="18 10"
                />
              ))}
              <circle cx="100" cy="100" r="5" fill="#dc1e83" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/* 4. BLUR COMPARISON LAB (Split Slider Myopia/Astigmatism)           */
/* ================================================================== */

export function BlurComparisonActivity() {
  const [dioptre, setDioptre] = useState(-2.5);
  const [split, setSplit] = useState(50);
  const [astig, setAstig] = useState(false);
  const [viewMode, setViewMode] = useState<'scenic' | 'classroom'>('scenic');
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const blurPx = Math.abs(dioptre) * 0.95;

  const updateSplitFromClientX = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(5, Math.min(95, Math.round(pct))));
  };

  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (draggingRef.current) {
        updateSplitFromClientX(e.clientX);
      }
    };
    const handleWindowPointerUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, []);

  const renderSceneContent = (blurred: boolean) => {
    const blurStyle = blurred
      ? {
          filter: `blur(${blurPx.toFixed(1)}px)`,
          transform: astig ? 'scaleX(1.03) skewX(1.2deg)' : 'none',
        }
      : undefined;

    if (viewMode === 'classroom') {
      return (
        <div
          className="h-full w-full bg-gradient-to-br from-[#0f2f24] via-[#133b2d] to-[#0b251c] p-6 sm:p-10 flex flex-col justify-center items-center text-center text-white select-none"
          style={blurStyle}
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-emerald-200/80 font-semibold">
            Classroom Board · 4 Metres Distance
          </p>
          <p className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-white">
            7 × 8 = 56 &nbsp;|&nbsp; 3/4 + 1/8 = 7/8
          </p>
          <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 max-w-md">
            Chapter 5: Light Refraction · Notice how sharp fractions and small diagrams soften with rising minus power.
          </p>
        </div>
      );
    }

    return (
      <img
        src={IMAGES.cardBlurScenic}
        alt={
          blurred
            ? 'Blurred scenic mountain lake distance view simulation'
            : 'Clear 6/6 mountain lake reference view'
        }
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="h-full w-full object-cover select-none pointer-events-none"
        style={blurStyle}
      />
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-ve-border bg-ve-surface p-1">
          {(
            [
              { id: 'scenic', label: 'Scenic Distance View' },
              { id: 'classroom', label: 'Classroom Board View' },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setViewMode(v.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === v.id
                  ? 'bg-ve-navy text-white'
                  : 'text-ve-ink hover:text-ve-blue-dark'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-ve-ink-muted">
          Drag the divider handle across the image or use the sliders below
        </span>
      </div>

      <div
        ref={stageRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore if pointer capture is unsupported
          }
          updateSplitFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateSplitFromClientX(e.clientX);
          }
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          } catch {
            // Ignore
          }
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative overflow-hidden rounded-2xl border border-ve-border h-60 sm:h-72 select-none touch-none cursor-ew-resize bg-ve-navy"
      >
        {/* Right: Blurred View */}
        <div className="relative h-full w-full overflow-hidden">
          {renderSceneContent(true)}
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-ve-navy/85 px-3 py-1 text-[11px] font-bold text-white">
            Simulated {dioptre.toFixed(2)} D
          </span>
        </div>

        {/* Left: Clear 6/6 View */}
        <div
          className="pointer-events-none absolute inset-0 h-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {renderSceneContent(false)}
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ve-navy shadow-xs">
            Clear 6/6 Vision
          </span>
        </div>

        {/* Divider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Drag split comparison divider"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={split}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              e.preventDefault();
              setSplit((s) => Math.max(5, s - 5));
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              e.preventDefault();
              setSplit((s) => Math.min(95, s + 5));
            }
          }}
          style={{ left: `${split}%` }}
          className="absolute inset-y-0 -translate-x-1/2 flex items-center justify-center focus:outline-none group"
        >
          <div className="h-full w-0.5 bg-white shadow" />
          <div className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-ve-navy text-white border-2 border-white shadow-md group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-ve-blue transition-transform">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-4 space-y-1.5 text-xs">
          <div className="flex justify-between font-semibold">
            <label htmlFor="blur-split-range">Split Comparison</label>
            <span className="text-ve-blue-dark tabular-nums">{split}%</span>
          </div>
          <input
            id="blur-split-range"
            type="range"
            min={5}
            max={95}
            step={1}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="w-full accent-[#0b2545] cursor-pointer"
          />
        </div>

        <div className="md:col-span-4 space-y-1.5 text-xs">
          <div className="flex justify-between font-semibold">
            <label htmlFor="blur-dioptre-range">Myopia Power</label>
            <span className="text-ve-blue-dark tabular-nums">{dioptre.toFixed(2)} D</span>
          </div>
          <input
            id="blur-dioptre-range"
            type="range"
            min={-6}
            max={0}
            step={0.25}
            value={dioptre}
            onChange={(e) => setDioptre(Number(e.target.value))}
            className="w-full accent-[#0075ad] cursor-pointer"
          />
        </div>

        <label className="md:col-span-4 flex items-center gap-2 rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-xs font-semibold text-ve-ink cursor-pointer">
          <input
            type="checkbox"
            checked={astig}
            onChange={(e) => setAstig(e.target.checked)}
            className="h-4 w-4 accent-[#0b2545]"
          />
          <span>Add Astigmatism Stretch</span>
        </label>
      </div>
    </div>
  );
}

/* ================================================================== */
/* 5. FOCUS SHIFT & ACCOMMODATION LAB                                 */
/* ================================================================== */

export function FocusShiftActivity() {
  const [focusPlane, setFocusPlane] = useState<'near' | 'far'>('near');
  const [round, setRound] = useState(0);
  const [hits, setHits] = useState(0);

  const ROUNDS = [
    { gridSize: 12, oddIdx: 7, normal: 'E', odd: 'F' },
    { gridSize: 16, oddIdx: 11, normal: 'O', odd: 'Q' },
    { gridSize: 20, oddIdx: 14, normal: 'C', odd: 'G' },
  ];

  const challengeDone = round >= ROUNDS.length;
  const activeRound = ROUNDS[round];

  const pickCell = (idx: number) => {
    if (idx === activeRound.oddIdx) setHits((h) => h + 1);
    setRound((r) => r + 1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Part A: Near vs Far Lens Accommodation */}
      <div className="rounded-2xl border border-ve-border bg-ve-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-ve-blue-dark">Part A · Lens Accommodation</p>
            <h3 className="font-display text-lg font-bold text-ve-ink">
              Shift Focus: Near Book vs Far Board
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['near', 'far'] as const).map((plane) => (
              <button
                key={plane}
                type="button"
                onClick={() => setFocusPlane(plane)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  focusPlane === plane
                    ? 'bg-ve-navy text-white'
                    : 'bg-white border border-ve-border text-ve-ink'
                }`}
              >
                Focus {plane === 'near' ? 'Near (35 cm)' : 'Far (6 m)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-ve-border bg-white p-4 text-center space-y-1">
            <p className="text-[11px] font-bold text-slate-400">Near Notebook (35 cm)</p>
            <p
              className="font-display text-sm font-bold text-ve-ink transition-all duration-300"
              style={{ filter: focusPlane === 'near' ? 'blur(0px)' : 'blur(2.8px)' }}
            >
              “Optics focus light smoothly onto the macula.”
            </p>
          </div>
          <div className="rounded-xl border border-ve-border bg-ve-navy p-4 text-center space-y-1 text-white">
            <p className="text-[11px] font-bold text-sky-300">Classroom Board (6 m)</p>
            <p
              className="font-display text-sm font-bold transition-all duration-300"
              style={{ filter: focusPlane === 'far' ? 'blur(0px)' : 'blur(2.8px)' }}
            >
              CHAPTER 4: LIGHT &amp; FOCUS
            </p>
          </div>
        </div>
        <p className="text-xs text-ve-ink-muted leading-relaxed">
          Slow near-to-far focusing causes classroom copying delays and frontal headaches—trained clinically via accommodative rock therapy.
        </p>
      </div>

      {/* Part B: Crowded Target Discrimination */}
      <div className="rounded-2xl border border-ve-border bg-ve-surface p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-ve-magenta">Part B · Saccadic Scan</p>
            <h3 className="font-display text-lg font-bold text-ve-ink">
              Spot the Different Symbol
            </h3>
          </div>
          {challengeDone && (
            <button
              type="button"
              onClick={() => {
                setRound(0);
                setHits(0);
              }}
              className="rounded-full border border-ve-border bg-white px-3 py-1 text-xs font-semibold cursor-pointer"
            >
              Restart
            </button>
          )}
        </div>

        {challengeDone ? (
          <div className="rounded-xl border border-ve-border bg-white p-6 text-center space-y-2">
            <Sparkles className="h-6 w-6 text-ve-blue mx-auto" />
            <p className="font-display text-xl font-bold text-ve-ink">
              {hits} / {ROUNDS.length} Found Accurately
            </p>
            <p className="text-xs text-ve-ink-muted">
              Fast, accurate scanning across crowded letters is essential for fluent school and workplace reading.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-ve-ink-muted">
              Round {round + 1} of {ROUNDS.length}: Click the single <strong>“{activeRound.odd}”</strong> hidden among “{activeRound.normal}”.
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {Array.from({ length: activeRound.gridSize }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => pickCell(idx)}
                  className="rounded-lg border border-ve-border bg-white py-2.5 font-mono text-base font-bold text-ve-ink hover:border-ve-blue hover:bg-ve-blue-soft cursor-pointer"
                >
                  {idx === activeRound.oddIdx ? activeRound.odd : activeRound.normal}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================== */
/* 6. REACTION CHALLENGE (Visual-Motor Speed Test in ms)              */
/* ================================================================== */

export function ReactionChallengeActivity({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [mode, setMode] = useState<'grid' | 'snowflakes'>('grid');
  const TOTAL_ROUNDS = 5;
  const [status, setStatus] = useState<'idle' | 'waiting' | 'active' | 'done'>('idle');
  const [targetCell, setTargetCell] = useState<number | null>(null);
  const [times, setTimes] = useState<number[]>([]);
  const [earlyTap, setEarlyTap] = useState(false);
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleNextTarget = () => {
    setEarlyTap(false);
    setTargetCell(null);
    setStatus('waiting');
    const delay = 700 + Math.random() * 1400;
    timerRef.current = window.setTimeout(() => {
      setTargetCell(Math.floor(Math.random() * 12));
      startTimeRef.current = performance.now();
      setStatus('active');
    }, delay);
  };

  const startTest = () => {
    setTimes([]);
    scheduleNextTarget();
  };

  const handleCellClick = (cellIdx: number) => {
    if (status === 'waiting') {
      setEarlyTap(true);
      return;
    }
    if (status !== 'active' || cellIdx !== targetCell) return;

    const elapsed = Math.round(performance.now() - startTimeRef.current);
    const nextTimes = [...times, elapsed];
    setTimes(nextTimes);
    setTargetCell(null);

    if (nextTimes.length >= TOTAL_ROUNDS) {
      setStatus('done');
    } else {
      scheduleNextTarget();
    }
  };

  const avgMs = useMemo(
    () => (times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0),
    [times]
  );
  const fastestMs = useMemo(() => (times.length ? Math.min(...times) : 0), [times]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ve-border pb-4">
        <div className="inline-flex rounded-full border border-ve-border bg-ve-surface p-1">
          <button
            type="button"
            onClick={() => setMode('grid')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'grid' ? 'bg-ve-navy text-white' : 'text-ve-ink hover:text-ve-blue-dark'
            }`}
          >
            Standard Grid (5 Rounds)
          </button>
          <button
            type="button"
            onClick={() => setMode('snowflakes')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'snowflakes'
                ? 'bg-ve-navy text-white'
                : 'text-ve-blue-dark hover:bg-sky-50'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5 text-sky-400" />
            <span>Catch Falling Snowflakes (15s)</span>
          </button>
        </div>
        <span className="text-xs text-ve-ink-muted">
          Peripheral reaction timing for Sports Vision
        </span>
      </div>

      {mode === 'snowflakes' ? (
        <SnowflakeReflexChallenge onNavigate={onNavigate} />
      ) : (
        <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ve-blue-soft px-3 py-1 text-xs font-bold text-ve-blue-dark tabular-nums">
            <Timer className="h-3.5 w-3.5" />
            Round {Math.min(times.length + (status === 'done' ? 0 : 1), TOTAL_ROUNDS)} / {TOTAL_ROUNDS}
          </span>
          {earlyTap && (
            <span className="text-xs font-semibold text-ve-magenta">
              Wait for the blue target to illuminate!
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={startTest}
          className="rounded-full bg-ve-navy px-5 py-2 text-xs font-semibold text-white hover:bg-ve-navy-soft cursor-pointer"
        >
          {status === 'idle' ? 'Start 5-Round Test' : 'Restart Test'}
        </button>
      </div>

      {status === 'done' ? (
        <div className="rounded-2xl border border-ve-border bg-ve-blue-soft/60 p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white border border-ve-border p-4">
              <p className="text-xs text-slate-500 font-semibold">Average Visual Reaction</p>
              <p className="font-display text-2xl font-bold text-ve-navy tabular-nums mt-1">
                {avgMs} ms
              </p>
            </div>
            <div className="rounded-xl bg-white border border-ve-border p-4">
              <p className="text-xs text-slate-500 font-semibold">Fastest Response</p>
              <p className="font-display text-2xl font-bold text-ve-blue-dark tabular-nums mt-1">
                {fastestMs} ms
              </p>
            </div>
            <div className="rounded-xl bg-white border border-ve-border p-4">
              <p className="text-xs text-slate-500 font-semibold">All 5 Rounds</p>
              <p className="text-xs font-mono font-semibold text-ve-ink mt-2">
                {times.map((t) => `${t}ms`).join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-ve-ink-muted">
              Visual Eyez Sports Vision programs train peripheral awareness, saccadic speed, and dynamic hand-eye timing.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/treatments/sports-vision')}
              className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <span>Explore Sports Vision</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 rounded-2xl border border-ve-border bg-ve-surface p-4">
          {Array.from({ length: 12 }).map((_, idx) => {
            const isTarget = status === 'active' && targetCell === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={status === 'idle'}
                onClick={() => handleCellClick(idx)}
                className={`h-16 sm:h-20 rounded-xl border text-xs font-bold transition-all ${
                  isTarget
                    ? 'border-ve-blue bg-ve-blue text-white shadow-md scale-[1.02] cursor-pointer'
                    : status === 'idle'
                    ? 'border-ve-border bg-white/70 text-slate-300'
                    : 'border-ve-border bg-white text-slate-400 hover:border-slate-300 cursor-pointer'
                }`}
              >
                {isTarget ? (
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    TAP
                  </span>
                ) : (
                  '·'
                )}
              </button>
            );
          })}
        </div>
      )}
        </>
      )}
    </div>
  );
}

/* ================================================================== */
/* ACTIVITY THUMBNAIL GRAPHICS (Clean vector visuals for cards)       */
/* ================================================================== */

export function ActivityThumbnail({ id }: { id: ActivityId }) {
  if (id === 'colour-vision') {
    return (
      <div className="h-40 overflow-hidden bg-[#f5f9fe]">
        <img
          src={IMAGES.cardIshihara}
          alt="Ishihara colour vision test plate preview"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (id === 'eye-chart') {
    return (
      <div className="flex h-40 items-center justify-center bg-[#f5f9fe]">
        <div className="rounded-xl border border-ve-border bg-white px-8 py-3.5 text-center font-mono font-extrabold text-ve-navy leading-tight shadow-xs">
          <p className="text-2xl tracking-widest">E</p>
          <p className="text-base tracking-widest">F P</p>
          <p className="text-xs tracking-widest">T O Z</p>
          <p className="text-[10px] tracking-widest text-slate-500">L P E D</p>
        </div>
      </div>
    );
  }

  if (id === 'optical-illusions') {
    return (
      <div className="h-40 overflow-hidden bg-[#f5f9fe]">
        <img
          src={IMAGES.cardIllusion}
          alt="Concentric geometric optical illusion preview"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (id === 'blur-comparison') {
    return (
      <div className="relative flex h-40 overflow-hidden bg-ve-surface">
        <div className="w-1/2 overflow-hidden">
          <img src={IMAGES.cardBlurScenic} alt="Clear mountain view preview" className="h-full w-full object-cover" />
        </div>
        <div className="w-1/2 overflow-hidden">
          <img
            src={IMAGES.cardBlurScenic}
            alt="Blurred myopia mountain view preview"
            className="h-full w-full object-cover blur-[2.6px]"
          />
        </div>
        <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white shadow" />
      </div>
    );
  }

  if (id === 'focus-shift') {
    return (
      <div className="h-40 overflow-hidden bg-[#f5f9fe]">
        <img
          src={IMAGES.cardFocusShift}
          alt="Optical lens light-focusing illustration"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  // reaction-game
  return (
    <div className="h-40 overflow-hidden bg-ve-surface">
      <img
        src={IMAGES.sportsVision}
        alt="Sports vision and reaction challenge preview"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
