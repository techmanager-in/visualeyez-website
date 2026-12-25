import React, { useRef, useState } from 'react';
import { ArrowRight, Play, Sparkles, X } from 'lucide-react';
import { IMAGES, PageRoute } from '../data/visualEyezData';
import {
  ActivityCategory,
  ActivityId,
  ActivityThumbnail,
  BlurComparisonActivity,
  ColourVisionActivity,
  EyeChartActivity,
  FocusShiftActivity,
  OpticalIllusionsActivity,
  PLAYGROUND_ACTIVITIES,
  ReactionChallengeActivity,
} from '../components/VisionPlaygroundActivities';
import { ResilientImage, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';
import { SantaHatAccent } from '../components/ChristmasVisualAssets';

interface VisionPlaygroundPageProps {
  onNavigate: (route: PageRoute) => void;
  initialActivityId?: ActivityId;
  christmasMode?: boolean;
  showSantaHat?: boolean;
  onToggleSantaHat?: () => void;
}

const CATEGORY_TABS: { id: ActivityCategory; label: string }[] = [
  { id: 'all', label: 'All Activities' },
  { id: 'colour', label: 'Colour Vision' },
  { id: 'experiments', label: 'Visual Experiments' },
  { id: 'illusions', label: 'Optical Illusions' },
  { id: 'focus', label: 'Focus & Clarity' },
  { id: 'reaction', label: 'Reaction Games' },
];

export function VisionPlaygroundPage({
  onNavigate,
  initialActivityId,
  christmasMode = false,
  showSantaHat = true,
  onToggleSantaHat,
}: VisionPlaygroundPageProps) {
  const [category, setCategory] = useState<ActivityCategory>('all');
  const [activeActivityId, setActiveActivityId] = useState<ActivityId | null>(
    initialActivityId ?? null
  );
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleActivities =
    category === 'all'
      ? PLAYGROUND_ACTIVITIES
      : PLAYGROUND_ACTIVITIES.filter((a) => a.category === category);

  const activeActivity =
    PLAYGROUND_ACTIVITIES.find((a) => a.id === activeActivityId) ?? null;

  const launchActivity = (id: ActivityId) => {
    setActiveActivityId(id);
    window.setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="bg-ve-surface">
      {/* Section A – Hero ("Test Your Visual Skills") */}
      <section className="border-b border-ve-border bg-gradient-to-br from-white via-[#f3f8fe] to-ve-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-ve-blue-dark">
                Vision Playground · Visual Eyez India
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
              >
                Test Your Visual Skills
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed max-w-xl">
                Explore interactive challenges and discover more about how your eyes see the world. Built by Visual Eyez India’s optometry team for children, parents, and adults.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ShimmerButton
                  variant="primary"
                  onClick={() =>
                    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="rounded-full px-6 py-3"
                >
                  <span>Explore Activities</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/understand-your-vision')}
                  className="rounded-full border border-ve-border bg-white px-5 py-3 text-sm font-semibold text-ve-navy hover:border-ve-blue hover:bg-ve-blue-soft transition-colors cursor-pointer"
                >
                  Understand Your Vision →
                </button>
              </div>
            </div>

            {/* Studio 3D Eyeglasses & Optical Prism Visual (+ Removable Santa Hat Accent) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-2">
              <div className="relative w-full max-w-md ve-subtle-float">
                {christmasMode && showSantaHat && (
                  <SantaHatAccent
                    size="lg"
                    removable
                    onRemove={onToggleSantaHat}
                    className="absolute -top-7 -right-3 rotate-12 z-20"
                  />
                )}
                <div className="overflow-hidden rounded-3xl border border-ve-border bg-white ve-card-shadow">
                  <ResilientImage
                    src={IMAGES.playgroundHero}
                    alt="Modern optical eyeglasses and crystal lens prism illustration for Vision Playground"
                    fallbackTitle="Test Your Visual Skills"
                    className="h-60 sm:h-64 w-full object-cover"
                  />
                </div>
              </div>
              {christmasMode && !showSantaHat && onToggleSantaHat && (
                <button
                  type="button"
                  onClick={onToggleSantaHat}
                  className="text-[11px] font-semibold text-ve-blue-dark hover:underline cursor-pointer"
                >
                  + Restore Festive Santa Hat
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section B – Activity Categories & Active Interactive Stage */}
      <section ref={gridRef} className="py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter Vision Playground activities"
              className="flex flex-wrap gap-2"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'border-ve-navy bg-ve-navy text-white'
                        : 'border-ve-border bg-white text-ve-ink hover:border-ve-blue hover:bg-ve-blue-soft'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Showing {visibleActivities.length} of {PLAYGROUND_ACTIVITIES.length} activities
            </span>
          </div>

          {/* Active Interactive Activity Workspace */}
          {activeActivity && (
            <div
              ref={stageRef}
              className="scroll-mt-24 rounded-3xl border border-ve-blue/40 bg-white p-6 sm:p-8 ve-card-shadow space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ve-border pb-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ve-blue-soft px-3 py-1 text-xs font-bold text-ve-blue-dark">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeActivity.categoryLabel} · {activeActivity.duration}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ve-navy">
                    {activeActivity.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-ve-ink-muted">
                    {activeActivity.clinicalInsight}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close active activity"
                  onClick={() => setActiveActivityId(null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ve-border bg-ve-surface px-3.5 py-2 text-xs font-semibold text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  <span>Close Activity</span>
                </button>
              </div>

              {activeActivity.id === 'colour-vision' && (
                <ColourVisionActivity onNavigate={onNavigate} />
              )}
              {activeActivity.id === 'eye-chart' && (
                <EyeChartActivity onNavigate={onNavigate} />
              )}
              {activeActivity.id === 'optical-illusions' && <OpticalIllusionsActivity />}
              {activeActivity.id === 'blur-comparison' && <BlurComparisonActivity />}
              {activeActivity.id === 'focus-shift' && <FocusShiftActivity />}
              {activeActivity.id === 'reaction-game' && (
                <ReactionChallengeActivity onNavigate={onNavigate} />
              )}
            </div>
          )}

          {/* Section C – 6 Interactive Activity Cards (3×2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleActivities.map((act) => {
              const isSelected = activeActivityId === act.id;
              return (
                <div
                  key={act.id}
                  className={`group overflow-hidden rounded-2xl border bg-white ve-card-shadow flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-ve-blue ring-2 ring-ve-blue/20'
                      : 'border-ve-border hover:border-ve-blue'
                  }`}
                >
                  <div>
                    <div className="border-b border-ve-border/70">
                      <ActivityThumbnail id={act.id} />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-ve-blue-dark">
                        <span>{act.categoryLabel}</span>
                        <span className="text-slate-400 font-medium normal-case">{act.duration}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-ve-navy">
                        {act.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed">
                        {act.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => launchActivity(act.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ve-navy px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-ve-navy-soft transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>{isSelected ? 'Currently Active' : 'Play Now →'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Education Link Banner (from Panel 4 mockup) */}
          <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ve-card-shadow">
            <div className="space-y-1">
              <h2 className="font-display text-lg sm:text-xl font-bold text-ve-navy">
                Learn More About How Your Eyes Work
              </h2>
              <p className="text-xs sm:text-sm text-ve-ink-muted">
                Explore interactive eye anatomy, binocular vision, and myopia simulators in our education hub.
              </p>
            </div>
            <ShimmerButton
              variant="primary"
              onClick={() => onNavigate('/understand-your-vision')}
              className="rounded-full shrink-0"
            >
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4" />
            </ShimmerButton>
          </div>
        </div>
      </section>
    </div>
  );
}
