import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MoveHorizontal,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { buildWhatsAppUrl, PageRoute } from '../data/visualEyezData';
import { ShimmerButton } from './ui/kokonut/MotionPrimitives';

export function CallMeBar({
  contextLabel,
  whatsappText,
  onOpenCallback,
  onBookAppointment,
}: {
  contextLabel: string;
  whatsappText: string;
  onOpenCallback: (context: string) => void;
  onBookAppointment: () => void;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ve-border bg-ve-blue-soft/60 p-4">
      <div className="text-xs sm:text-sm text-ve-ink">
        <span className="font-semibold">Want clinical clarity on this result?</span>{' '}
        <span className="text-ve-ink-muted">Speak with our Noida or New Delhi optometry team.</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenCallback(contextLabel)}
          className="inline-flex items-center gap-1.5 rounded-full border border-ve-blue bg-white px-4 py-2 text-xs font-semibold text-ve-blue-dark hover:bg-ve-blue-soft transition-colors cursor-pointer"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call me about this result</span>
        </button>
        <a
          href={buildWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-ve-green px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Ask on WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookAppointment}
          className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
        >
          <span>Book Assessment</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Homepage Interactive Visual Simulator ("Reading Through Their Eyes") */
/* ------------------------------------------------------------------ */

type SimMode = 'double' | 'moving' | 'blur' | 'skipping' | 'crowding';

const SIM_MODES: {
  id: SimMode;
  label: string;
  clinicalCause: string;
  explanation: string;
}[] = [
  {
    id: 'double',
    label: 'Double vision',
    clinicalCause: 'Binocular Convergence / Eye Teaming Deficit',
    explanation:
      'When both eyes drift slightly apart under near work, letters ghost or split into overlapping double text—even if each eye reads 6/6 individually.',
  },
  {
    id: 'moving',
    label: 'Moving words',
    clinicalCause: 'Oculomotor Tracking & Fixation Instability',
    explanation:
      'Unstable micro-fixations make printed lines appear to shimmer, float, or jump horizontally—causing children to lose their place and avoid homework.',
  },
  {
    id: 'blur',
    label: 'Blurs after a while',
    clinicalCause: 'Accommodative Fatigue / Focusing Spasm',
    explanation:
      'Reading starts crisp for the first 10 minutes, then focusing stamina drops and the middle of the paragraph washes into blur.',
  },
  {
    id: 'skipping',
    label: 'Skipping lines',
    clinicalCause: 'Saccadic Eye-Movement Inaccuracy',
    explanation:
      'Inaccurate eye jumps from the end of one line to the start of the next cause missing words, repeating lines, or needing a finger to track.',
  },
  {
    id: 'crowding',
    label: 'Words crowding',
    clinicalCause: 'Visual Crowding & Spatial Suppression',
    explanation:
      'Tight spacing overwhelms binocular visual processing, squeezing adjacent words together and slowing comprehension.',
  },
];

const SAMPLE_LINES = [
  'The solar system orbits around the Sun in steady, predictable paths.',
  'Each planet moves along its own track while spinning on an invisible axis.',
  'When both eyes team smoothly together, reading across these lines feels effortless.',
  'When tracking or focus falters, simple homework pages become exhausting.',
];

export function ReadingSimulator({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [mode, setMode] = useState<SimMode>('double');
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const activeMode = SIM_MODES.find((m) => m.id === mode) ?? SIM_MODES[0];

  const updateFromClientX = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(8, Math.min(92, Math.round(pct))));
  };

  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (draggingRef.current) {
        updateFromClientX(e.clientX);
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

  const renderDistortedLines = () => {
    return SAMPLE_LINES.map((line, i) => {
      if (mode === 'double') {
        return (
          <div key={line} className="relative select-none">
            <p className="text-slate-800">{line}</p>
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 text-ve-blue/65 translate-x-[3.5px] -translate-y-[1px]"
            >
              {line}
            </p>
          </div>
        );
      }
      if (mode === 'moving') {
        return (
          <p
            key={line}
            className="sim-moving-words text-slate-800"
            style={{ animationDelay: `${i * 180}ms` }}
          >
            {line}
          </p>
        );
      }
      if (mode === 'blur') {
        return (
          <p
            key={line}
            className="text-slate-800"
            style={{ filter: i >= 1 ? `blur(${0.8 + i * 0.45}px)` : 'blur(0.4px)' }}
          >
            {line}
          </p>
        );
      }
      if (mode === 'skipping') {
        const offsets = ['translate-x-0', 'translate-x-6 opacity-45', '-translate-x-3', 'translate-x-4 opacity-55'];
        return (
          <p key={line} className={`text-slate-800 ${offsets[i] || ''}`}>
            {line}
          </p>
        );
      }
      // crowding
      return (
        <p key={line} className="text-slate-800 tracking-[-0.075em] leading-[1.12]">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="rounded-2xl border border-ve-border bg-white p-5 sm:p-8 shadow-xs space-y-6">
      {/* 5 Condition Radio Pills */}
      <div
        role="radiogroup"
        aria-label="Choose visual reading distortion"
        className="flex flex-wrap items-center gap-2"
      >
        {SIM_MODES.map((item) => {
          const selected = item.id === mode;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setMode(item.id)}
              className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selected
                  ? 'border-ve-blue bg-ve-blue-dark text-white shadow-xs'
                  : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue hover:bg-ve-blue-soft'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Draggable Split Comparison Viewport */}
      <div
        ref={stageRef}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          draggingRef.current = true;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore if pointer capture is unsupported
          }
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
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
        className="relative overflow-hidden rounded-xl border border-ve-border bg-ve-ivory select-none touch-none cursor-ew-resize min-h-[240px] sm:min-h-[230px]"
      >
        {/* Right Layer (Distorted Patient View) */}
        <div className="pointer-events-none p-5 sm:p-8 space-y-3 text-sm sm:text-base leading-relaxed">
          <div className="flex justify-end">
            <span className="rounded-full bg-ve-magenta-soft border border-ve-magenta/30 px-3 py-0.5 text-[11px] font-bold text-ve-magenta">
              Simulated: {activeMode.label}
            </span>
          </div>
          <div className="space-y-2.5 font-sans">{renderDistortedLines()}</div>
        </div>

        {/* Left Layer (Clear "Your View", clipped to splitPercent) */}
        <div
          className="pointer-events-none absolute inset-0 bg-white p-5 sm:p-8 space-y-3 text-sm sm:text-base leading-relaxed"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <div className="flex justify-start">
            <span className="rounded-full bg-ve-green-soft border border-ve-green/30 px-3 py-0.5 text-[11px] font-bold text-ve-green">
              Your view (Clear 6/6)
            </span>
          </div>
          <div className="space-y-2.5 font-sans">
            {SAMPLE_LINES.map((line) => (
              <p key={line} className="text-ve-ink">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Divider Line & Grab Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Drag reading comparison divider"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={splitPercent}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              e.preventDefault();
              setSplitPercent((s) => Math.max(8, s - 4));
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              e.preventDefault();
              setSplitPercent((s) => Math.min(92, s + 4));
            }
          }}
          style={{ left: `${splitPercent}%` }}
          className="absolute inset-y-0 -translate-x-1/2 flex flex-col items-center justify-center focus:outline-none group"
        >
          <div className="h-full w-0.5 bg-ve-blue-dark shadow-sm" />
          <div className="absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-ve-blue-dark text-white shadow-md group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-ve-blue transition-transform">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Slider Input + Clinical Note */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
        <div className="md:col-span-5 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Drag divider or slide to compare</span>
            <span className="tabular-nums font-semibold text-ve-blue-dark">{splitPercent}%</span>
          </div>
          <input
            type="range"
            min={8}
            max={92}
            value={splitPercent}
            aria-label="Compare clear reading view versus simulated symptom view"
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="w-full accent-[#0075ad] cursor-pointer"
          />
        </div>

        <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-ve-surface border border-ve-border p-3.5">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-ve-blue-dark">{activeMode.clinicalCause}</p>
            <p className="text-xs text-ve-ink-muted leading-relaxed">{activeMode.explanation}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/symptom-check')}
            className="shrink-0 text-xs font-semibold text-ve-ink hover:text-ve-blue-dark underline cursor-pointer"
          >
            Check symptoms →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Homepage 9-Question Interactive Parent Symptom Wizard            */
/* ------------------------------------------------------------------ */

const QUICK_SIGNS = [
  'Skips words, repeats lines, or uses a finger to track while reading',
  'Complains of headaches, tired eyes, or words blurring after 15–20 minutes of study',
  'One eye turns inward or outward briefly when tired or daydreaming',
  'Tilts head, squints, or covers one eye while watching TV or reading',
  'Struggles to copy neatly from the school whiteboard to a notebook',
  'Avoids close reading or takes unusually long on homework despite good oral smarts',
  'Frequently misjudges stairs, ball catches, or bumps into furniture/doorframes',
  'Spectacle minus power has jumped noticeably in the past 12 months',
  'Complains of dizziness, motion discomfort, or glare sensitivity indoors/outdoors',
];

type AnswerVal = 'yes' | 'sometimes' | 'no';

export function QuickSymptomWizard({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerVal>>({});

  const completed = step >= QUICK_SIGNS.length;

  const flaggedSigns = useMemo(
    () =>
      QUICK_SIGNS.filter((_, idx) => answers[idx] === 'yes' || answers[idx] === 'sometimes'),
    [answers]
  );

  const handleAnswer = (val: AnswerVal) => {
    setAnswers((prev) => ({ ...prev, [step]: val }));
    setStep((prev) => prev + 1);
  };

  const resetWizard = () => {
    setAnswers({});
    setStep(0);
  };

  if (completed) {
    const highCount = flaggedSigns.length;
    const whatsappSummary = buildWhatsAppUrl(
      `Hello Visual Eyez India, I completed the 9-question symptom check and flagged ${highCount} of 9 signs:\n` +
        flaggedSigns.map((s, i) => `${i + 1}. ${s}`).join('\n')
    );

    return (
      <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ve-border pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Your Screening Summary
            </p>
            <h3 className="font-display text-2xl font-bold text-ve-ink mt-0.5">
              {highCount >= 3
                ? `${highCount} Functional Vision Signs Flagged — Evaluation Recommended`
                : highCount >= 1
                ? `${highCount} Mild/Intermittent Signs Flagged — Screening Advised`
                : '0 Functional Signs Flagged'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetWizard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ve-border px-3 py-2 text-xs font-semibold text-ve-ink hover:bg-ve-surface cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Start again</span>
          </button>
        </div>

        <p className="text-sm text-ve-ink-muted leading-relaxed">
          {highCount >= 3
            ? 'Multiple signs point toward convergence insufficiency, eye-tracking strain, binocular suppression, or progressive myopia—issues a standard 6/6 chart frequently misses. A 60–90 minute Functional Vision Evaluation at Visual Eyez India can pinpoint the exact root cause.'
            : highCount >= 1
            ? 'Even one or two recurring symptoms can affect reading comfort and stamina. Consider a comprehensive baseline check with Dr. Rajeev Prasad’s team.'
            : 'No major functional vision signs were flagged today. If myopia or spectacle changes remain a concern, an annual check keeps progress on track.'}
        </p>

        {flaggedSigns.length > 0 && (
          <div className="rounded-xl bg-ve-surface border border-ve-border p-4 space-y-2">
            <p className="text-xs font-bold text-ve-ink">Flagged Observations:</p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {flaggedSigns.map((sign) => (
                <li key={sign} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-ve-magenta mt-0.5 shrink-0" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={whatsappSummary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ve-green px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send My Answers on WhatsApp</span>
          </a>
          <ShimmerButton
            variant="secondary"
            onClick={() => onNavigate('/appointment')}
            className="rounded-full"
          >
            <span>Book Evaluation</span>
            <ArrowRight className="h-4 w-4" />
          </ShimmerButton>
          <button
            type="button"
            onClick={() => onNavigate('/symptom-check')}
            className="text-xs font-semibold text-ve-blue-dark hover:text-ve-ink underline px-2 cursor-pointer"
          >
            See detailed clinical surveys →
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((step + 1) / QUICK_SIGNS.length) * 100);

  return (
    <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 shadow-xs space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-ve-blue-dark tabular-nums">
            Question {step + 1} of {QUICK_SIGNS.length}
          </span>
          <span className="text-slate-500 tabular-nums">{progressPct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ve-surface border border-ve-border">
          <div
            className="h-full rounded-full ve-logo-lining transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <p className="font-display text-xl sm:text-2xl font-bold text-ve-ink leading-snug min-h-[64px]">
        {QUICK_SIGNS[step]}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => handleAnswer('yes')}
          className="min-h-[48px] rounded-xl border border-ve-border bg-ve-surface px-4 py-3 text-sm font-semibold text-ve-ink hover:border-ve-magenta hover:bg-ve-magenta-soft hover:text-ve-magenta transition-colors cursor-pointer"
        >
          Yes, often
        </button>
        <button
          type="button"
          onClick={() => handleAnswer('sometimes')}
          className="min-h-[48px] rounded-xl border border-ve-border bg-ve-surface px-4 py-3 text-sm font-semibold text-ve-ink hover:border-ve-orange hover:bg-ve-orange-soft hover:text-ve-orange transition-colors cursor-pointer"
        >
          Sometimes
        </button>
        <button
          type="button"
          onClick={() => handleAnswer('no')}
          className="min-h-[48px] rounded-xl border border-ve-border bg-ve-surface px-4 py-3 text-sm font-semibold text-ve-ink hover:border-ve-green hover:bg-ve-green-soft hover:text-ve-green transition-colors cursor-pointer"
        >
          No / Rarely
        </button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-ve-border/60 text-xs">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((prev) => Math.max(0, prev - 1))}
          className={`inline-flex items-center gap-1 font-semibold ${
            step === 0
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-ve-ink hover:text-ve-blue-dark cursor-pointer'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={resetWizard}
          className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-ve-ink cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Start again</span>
        </button>
      </div>
    </div>
  );
}
