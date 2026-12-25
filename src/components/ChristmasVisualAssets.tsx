import React, { useState } from 'react';
import { Award, CheckCircle2, Gift, Printer, Sparkles, X } from 'lucide-react';

/**
 * High-craft layered vector Santa Hat with realistic velvet shading gradients,
 * plush fur cuff, stitched highlights, and soft ambient shadow.
 */
export function SantaHatAccent({
  size = 'sm',
  removable = false,
  onRemove,
  className = '',
}: {
  size?: 'sm' | 'lg';
  removable?: boolean;
  onRemove?: () => void;
  className?: string;
}) {
  const dimensions = size === 'sm' ? 'h-8 w-9' : 'h-16 w-20 sm:h-20 sm:w-24';

  return (
    <div className={`relative inline-block select-none ${className}`}>
      <svg
        viewBox="0 0 120 96"
        className={`${dimensions} drop-shadow-[0_6px_10px_rgba(11,37,69,0.28)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="santa-velvet" x1="18%" y1="12%" x2="88%" y2="85%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="48%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id="santa-fold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="santa-fur" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="santa-pom" cx="38%" cy="34%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </radialGradient>
        </defs>

        {/* Soft ambient shadow under brim */}
        <ellipse cx="52" cy="75" rx="38" ry="8" fill="#0b2545" fillOpacity="0.18" />

        {/* Back drooping tail of hat */}
        <path
          d="M68 24 C90 22, 102 36, 98 54 C92 52, 84 48, 76 42 Z"
          fill="url(#santa-fold)"
        />

        {/* Main plush red crown */}
        <path
          d="M20 64 C24 32, 46 12, 74 14 C88 15, 97 26, 96 42 C85 32, 75 34, 72 48 C70 55, 76 62, 82 64 Z"
          fill="url(#santa-velvet)"
        />

        {/* Soft fabric sheen highlight */}
        <path
          d="M32 54 C35 34, 48 22, 66 20"
          fill="none"
          stroke="#fecaca"
          strokeOpacity="0.45"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Subtle golden stitch trim above cuff */}
        <path
          d="M21 61 Q51 55 82 62"
          fill="none"
          stroke="#fde68a"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Fluffy pom-pom */}
        <circle cx="98" cy="52" r="11.5" fill="url(#santa-pom)" />
        <circle cx="94" cy="48" r="3" fill="#ffffff" fillOpacity="0.85" />

        {/* Plush white fur brim */}
        <path
          d="M14 66 C14 58, 25 56, 51 56 C77 56, 88 58, 88 66 C88 74, 77 77, 51 77 C25 77, 14 74, 14 66 Z"
          fill="url(#santa-fur)"
          stroke="#e2e8f0"
          strokeWidth="1"
        />
        {/* Fluffy brim highlight puffs */}
        <circle cx="24" cy="64" r="6" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="42" cy="62" r="6.5" fill="#ffffff" fillOpacity="0.75" />
        <circle cx="61" cy="62.5" r="6" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="77" cy="64.5" r="5.5" fill="#ffffff" fillOpacity="0.65" />
      </svg>

      {removable && onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Hide Santa Hat"
          aria-label="Hide Santa Hat accent"
          className="pointer-events-auto absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-ve-border bg-white/95 text-ve-navy shadow-sm hover:bg-red-50 hover:text-red-600 cursor-pointer"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}

/**
 * Clickable Christmas ornament badge hiding one Snellen optotype letter (E, F, or P)
 * for Santa's Eye-Chart Gift Hunt on the Homepage.
 */
export function SnellenGiftBadge({
  letter,
  found,
  onFind,
  accentColor,
}: {
  letter: 'E' | 'F' | 'P';
  found: boolean;
  onFind: (letter: 'E' | 'F' | 'P', e: React.MouseEvent) => void;
  accentColor: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => onFind(letter, e)}
      title={
        found
          ? `Snellen Gift "${letter}" spotted!`
          : `Santa's Eye-Chart Gift Hunt: Tap hidden Snellen letter "${letter}"`
      }
      aria-label={`Hidden Snellen gift letter ${letter}${found ? ' (already found)' : ''}`}
      className={`group relative inline-flex h-11 w-11 flex-col items-center justify-center rounded-full border-2 transition-all cursor-pointer shadow-md ${
        found
          ? 'border-emerald-400 bg-emerald-50 text-emerald-700 scale-95'
          : 'border-amber-300 bg-white/95 text-ve-navy hover:scale-110 hover:border-red-400 hover:shadow-lg'
      }`}
    >
      {/* Ornament gold cap & hook */}
      <span
        aria-hidden="true"
        className="absolute -top-2 h-2 w-3 rounded-t-sm bg-gradient-to-b from-amber-300 to-amber-500 border border-amber-600/40"
      />
      <span
        aria-hidden="true"
        className="absolute -top-3.5 h-2 w-2 rounded-full border border-amber-400"
      />
      <span
        className="font-mono text-base font-extrabold leading-none"
        style={{ color: found ? '#047857' : accentColor }}
      >
        {letter}
      </span>
      <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 leading-none mt-0.5">
        {found ? 'Found' : '6/6'}
      </span>
    </button>
  );
}

/**
 * Playful "20-20-20 Winter Sight Champion" printable certificate unlocked once
 * all 3 Snellen letters (E, F, P) are discovered.
 */
export function WinterSightCertificateCard({
  onClose,
  onResetHunt,
  onExplorePlayground,
}: {
  onClose: () => void;
  onResetHunt: () => void;
  onExplorePlayground: () => void;
}) {
  const [explorerName, setExplorerName] = useState('Super Eye Explorer');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="20-20-20 Winter Sight Champion Certificate"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-ve-border bg-white p-5 sm:p-7 shadow-2xl space-y-5">
        <button
          type="button"
          aria-label="Close certificate"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-ve-border bg-ve-surface text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Ornate Visual Eyez Certificate Frame */}
        <div className="relative overflow-hidden rounded-2xl border-4 border-[#0b2545] bg-gradient-to-br from-[#f8fbff] via-white to-[#eef6fd] p-6 sm:p-8 text-center space-y-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-amber-400/80"
          />

          <div className="relative flex flex-col items-center space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-900">
              <Award className="h-4 w-4 text-amber-600" />
              Official Holiday Award · Visual Eyez India
            </span>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy tracking-tight">
              20-20-20 Winter Sight Champion
            </h2>

            <p className="text-xs sm:text-sm text-ve-ink-muted max-w-md">
              Awarded for spotting all three hidden Snellen Eye-Chart Gifts (
              <strong className="font-mono text-ve-navy">E · F · P</strong>) and practicing healthy holiday eye habits!
            </p>
          </div>

          <div className="relative mx-auto max-w-sm space-y-1.5">
            <label
              htmlFor="champion-name-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
            >
              Presented To (Tap to customize name)
            </label>
            <input
              id="champion-name-input"
              type="text"
              maxLength={32}
              value={explorerName}
              onChange={(e) => setExplorerName(e.target.value)}
              className="w-full rounded-xl border border-ve-border bg-white px-4 py-2 text-center font-display text-xl font-extrabold text-ve-blue-dark focus:border-ve-blue focus:outline-none"
            />
          </div>

          <div className="relative grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto">
            {(['E', 'F', 'P'] as const).map((ltr) => (
              <div
                key={ltr}
                className="rounded-xl border border-emerald-200 bg-emerald-50/70 py-2 px-3 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-mono text-sm font-extrabold text-ve-navy">
                  Snellen “{ltr}”
                </span>
              </div>
            ))}
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-ve-border/80 pt-3 text-[11px] text-ve-ink-muted">
            <span className="inline-flex items-center gap-1 font-semibold text-ve-navy">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              20-20-20 Rule: Every 20 mins, look 20 ft away for 20 sec!
            </span>
            <span className="font-semibold text-ve-blue-dark">
              Dr. Rajeev Prasad · Visual Eyez India
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-ve-border bg-ve-surface px-4 py-2 text-xs font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onResetHunt}
              className="rounded-full px-3 py-2 text-xs font-semibold text-slate-500 hover:text-ve-navy cursor-pointer"
            >
              Replay Hunt
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onExplorePlayground();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-ve-navy-soft cursor-pointer"
          >
            <Gift className="h-3.5 w-3.5 text-amber-300" />
            <span>Play Vision Playground →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
