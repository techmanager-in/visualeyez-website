import React, { useState } from 'react';
import { ArrowRight, Eye, RotateCw } from 'lucide-react';
import { PageRoute } from '../data/visualEyezData';
import {
  AmblyopiaInteractiveTools,
  MyopiaInteractiveTools,
  MyopiaVisionSimulatorTool,
} from '../components/ClinicalInteractiveTools';
import { ReadingSimulator } from '../components/HomeInteractiveTools';
import { ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';
import { VisualEyezGuideBooklet } from '../components/VisualEyezCreativeShowcases';

interface UnderstandYourVisionPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenCallback: (ctx: string) => void;
}

type EduTab = 'anatomy' | 'simulators' | 'myopia' | 'binocular' | 'low-vision';

const ANATOMY_PARTS = [
  {
    id: 'cornea',
    name: 'Cornea',
    role: 'Clear front dome providing ~65% of the eye’s focusing power.',
    conditions: 'Keratoconus, corneal astigmatism, and Ortho-K gentle overnight reshaping.',
    programRoute: '/treatments/scleral-lenses' as PageRoute,
    programLabel: 'Explore Scleral & Ortho-K Care',
  },
  {
    id: 'iris',
    name: 'Iris & Pupil',
    role: 'Coloured muscular ring that regulates how much light enters the retina.',
    conditions: 'Light sensitivity (photophobia) after concussion and spectral glare filtering.',
    programRoute: '/treatments/neuro-rehab' as PageRoute,
    programLabel: 'Explore Neuro-Optometric Rehab',
  },
  {
    id: 'lens',
    name: 'Crystalline Lens',
    role: 'Flexible inner lens that changes shape to shift focus between board and book.',
    conditions: 'Accommodative fatigue, focusing spasm, and digital near-work headaches.',
    programRoute: '/treatments/convergence-insufficiency' as PageRoute,
    programLabel: 'Explore Focusing & Reading Care',
  },
  {
    id: 'retina',
    name: 'Retina & Macula',
    role: 'Light-sensitive neural layer converting optical images into electrical signals.',
    conditions: 'High myopia retinal strain, macular degeneration, Stargardt, and RP low vision.',
    programRoute: '/treatments/low-vision' as PageRoute,
    programLabel: 'Explore Low Vision Care',
  },
  {
    id: 'optic-nerve',
    name: 'Optic Nerve & Visual Cortex',
    role: 'Carries visual signals from both eyes to the brain to fuse 3D depth and balance.',
    conditions: 'Amblyopia (lazy eye) suppression, squint, and post-stroke visual midline shift.',
    programRoute: '/treatments/amblyopia' as PageRoute,
    programLabel: 'Explore Binocular Vision Therapy',
  },
];

export function UnderstandYourVisionPage({
  onNavigate,
  onOpenCallback,
}: UnderstandYourVisionPageProps) {
  const [tab, setTab] = useState<EduTab>('anatomy');
  const [partId, setPartId] = useState('cornea');
  const [eyeAngle, setEyeAngle] = useState(0);
  const [lvMode, setLvMode] = useState<'macular' | 'tunnel' | 'glare'>('macular');

  const activePart = ANATOMY_PARTS.find((p) => p.id === partId) ?? ANATOMY_PARTS[0];

  return (
    <div className="bg-ve-surface">
      {/* Hero ("See the World Differently" with Labeled Eye Anatomy Diagram) */}
      <section className="border-b border-ve-border bg-gradient-to-br from-white via-[#f3f8fe] to-ve-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-ve-blue-dark">
                Education &amp; Exploration
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}
              >
                See the World Differently
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
                Explore how your eyes work and understand different vision conditions through interactive tools built by Visual Eyez India.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <ShimmerButton
                  variant="primary"
                  onClick={() => onNavigate('/vision-playground')}
                  className="rounded-full px-6 py-3"
                >
                  <span>Open Vision Playground</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/appointment')}
                  className="rounded-full border border-ve-border bg-white px-5 py-3 text-sm font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
                >
                  Book Evaluation
                </button>
              </div>
            </div>

            {/* Labeled Eye Cross-Section Vector Diagram */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-ve-border bg-white p-5 ve-card-shadow">
                <svg viewBox="0 0 460 220" className="w-full h-auto" aria-label="Labeled human eye cross-section">
                  {/* Outer Sclera */}
                  <ellipse cx="230" cy="110" rx="108" ry="88" fill="#ffffff" stroke="#0b2545" strokeWidth="3" />
                  {/* Retina Inner Layer */}
                  <path
                    d="M170 36 A88 80 0 1 1 170 184"
                    fill="none"
                    stroke="#f48221"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Optic Nerve Exit */}
                  <path d="M332 95 L385 88 L385 132 L332 125 Z" fill="#fef2e6" stroke="#f48221" strokeWidth="2.5" />
                  {/* Cornea Bulge */}
                  <path d="M128 66 Q94 110 128 154" fill="#ebf4fc" stroke="#0095d9" strokeWidth="3.5" />
                  {/* Iris */}
                  <line x1="138" y1="68" x2="138" y2="92" stroke="#0095d9" strokeWidth="6" strokeLinecap="round" />
                  <line x1="138" y1="128" x2="138" y2="152" stroke="#0095d9" strokeWidth="6" strokeLinecap="round" />
                  {/* Crystalline Lens */}
                  <ellipse cx="162" cy="110" rx="13" ry="30" fill="#dbeefd" stroke="#0075ad" strokeWidth="2" />

                  {/* Interactive Clickable Labels */}
                  {[
                    { id: 'cornea', label: 'Cornea', lx: 38, ly: 52, tx: 112, ty: 88 },
                    { id: 'iris', label: 'Iris', lx: 38, ly: 110, tx: 135, ty: 85 },
                    { id: 'lens', label: 'Lens', lx: 38, ly: 168, tx: 158, ty: 125 },
                    { id: 'retina', label: 'Retina', lx: 375, ly: 52, tx: 300, ty: 65 },
                    { id: 'optic-nerve', label: 'Optic Nerve', lx: 365, ly: 168, tx: 358, ty: 115 },
                  ].map((item) => {
                    const active = partId === item.id;
                    return (
                      <g
                        key={item.id}
                        onClick={() => {
                          setTab('anatomy');
                          setPartId(item.id);
                        }}
                        className="cursor-pointer"
                      >
                        <line
                          x1={item.lx + (item.lx < 200 ? 48 : 0)}
                          y1={item.ly}
                          x2={item.tx}
                          y2={item.ty}
                          stroke={active ? '#0095d9' : '#94a3b8'}
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <rect
                          x={item.lx - 8}
                          y={item.ly - 13}
                          width={item.id === 'optic-nerve' ? 86 : 64}
                          height={24}
                          rx="12"
                          fill={active ? '#0b2545' : '#ebf4fc'}
                          stroke={active ? '#0b2545' : '#bcd6ef'}
                        />
                        <text
                          x={item.lx + (item.id === 'optic-nerve' ? 35 : 24)}
                          y={item.ly + 3}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill={active ? '#ffffff' : '#0b2545'}
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* 5 Topic Tabs */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Vision education topics">
            {[
              { id: 'anatomy', label: 'Eye Anatomy' },
              { id: 'simulators', label: 'Vision Simulators' },
              { id: 'myopia', label: 'Myopia Explorer' },
              { id: 'binocular', label: 'Binocular Vision' },
              { id: 'low-vision', label: 'Low Vision' },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id as EduTab)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'border-ve-navy bg-ve-navy text-white'
                      : 'border-ve-border bg-white text-ve-ink hover:border-ve-blue hover:bg-ve-blue-soft'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Topic Workspace */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {tab === 'anatomy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-ve-border bg-white p-6 sm:p-10 ve-card-shadow">
              <div className="lg:col-span-5 flex flex-col items-center space-y-4">
                <div
                  className="relative flex h-56 w-56 items-center justify-center rounded-full border-4 border-ve-blue-soft bg-gradient-to-br from-white to-ve-blue-soft shadow-inner transition-transform duration-75"
                  style={{ transform: `perspective(600px) rotateY(${eyeAngle}deg)` }}
                >
                  <div className="h-28 w-28 rounded-full border-4 border-ve-blue bg-sky-200/70 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-ve-navy flex items-center justify-center">
                      <div className="h-3.5 w-3.5 rounded-full bg-white translate-x-1.5 -translate-y-1.5" />
                    </div>
                  </div>
                </div>
                <div className="w-full max-w-xs space-y-1 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-ve-blue-dark">
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>Drag slider to rotate eye angle ({eyeAngle}°)</span>
                  </div>
                  <input
                    type="range"
                    min={-35}
                    max={35}
                    value={eyeAngle}
                    aria-label="Rotate 3D eye orientation"
                    onChange={(e) => setEyeAngle(Number(e.target.value))}
                    className="w-full accent-[#0b2545] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ve-navy">
                    Explore the Anatomy of Your Eye
                  </h2>
                  <p className="text-sm text-ve-ink-muted">
                    Select any anatomical structure below to learn how it supports clear sight.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ANATOMY_PARTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPartId(p.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                        partId === p.id
                          ? 'border-ve-navy bg-ve-navy text-white'
                          : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-ve-border bg-ve-blue-soft/60 p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-ve-navy">
                    {activePart.name}
                  </h3>
                  <p className="text-sm text-ve-ink leading-relaxed">
                    <strong>How it works:</strong> {activePart.role}
                  </p>
                  <p className="text-sm text-ve-ink-muted leading-relaxed">
                    <strong>Related Visual Eyez Care:</strong> {activePart.conditions}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(activePart.programRoute)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ve-navy px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <span>{activePart.programLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'simulators' && (
            <div className="space-y-8">
              <MyopiaVisionSimulatorTool
                onOpenCallback={onOpenCallback}
                onNavigate={onNavigate}
              />
              <ReadingSimulator onNavigate={onNavigate} />
            </div>
          )}

          {tab === 'myopia' && (
            <MyopiaInteractiveTools
              onOpenCallback={onOpenCallback}
              onNavigate={onNavigate}
            />
          )}

          {tab === 'binocular' && (
            <AmblyopiaInteractiveTools
              onOpenCallback={onOpenCallback}
              onNavigate={onNavigate}
            />
          )}

          {tab === 'low-vision' && (
            <div className="rounded-3xl border border-ve-border bg-white p-6 sm:p-8 ve-card-shadow space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                    LVPEI-Trained Low Vision Care
                  </p>
                  <h2 className="font-display text-2xl font-bold text-ve-navy">
                    How Low Vision Conditions Affect Daily Reading
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'macular', label: 'Central Macular Spot' },
                    { id: 'tunnel', label: 'Peripheral Tunnel Vision' },
                    { id: 'glare', label: 'Severe Outdoor Glare' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setLvMode(m.id as typeof lvMode)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                        lvMode === m.id
                          ? 'border-ve-navy bg-ve-navy text-white'
                          : 'border-ve-border bg-ve-surface text-ve-ink'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-ve-border bg-ve-surface p-8 text-center min-h-[200px] flex flex-col items-center justify-center">
                <p className="font-display text-xl sm:text-2xl font-bold text-ve-navy max-w-lg">
                  Visual Eyez Low Vision Optics: Bioptic Telescopes, Microscopic Readers &amp; Spectral Filters
                </p>
                {lvMode === 'macular' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-28 w-28 rounded-full bg-slate-900/75 blur-md"
                  />
                )}
                {lvMode === 'tunnel' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at center, transparent 18%, rgba(11, 37, 69, 0.92) 48%)',
                    }}
                  />
                )}
                {lvMode === 'glare' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-white/70 backdrop-blur-[1.5px]"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-ve-ink-muted flex items-center gap-2">
                  <Eye className="h-4 w-4 text-ve-blue-dark shrink-0" />
                  <span>
                    Custom optical magnification and eccentric viewing training restore independent reading and mobility.
                  </span>
                </p>
                <ShimmerButton
                  variant="primary"
                  onClick={() => onNavigate('/treatments/low-vision')}
                  className="rounded-full"
                >
                  Explore Low Vision Program →
                </ShimmerButton>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Illustrated Interactive Guidebook (Kokonut UI PageFlip) */}
      <section className="py-12 border-t border-ve-border bg-ve-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <VisualEyezGuideBooklet onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
