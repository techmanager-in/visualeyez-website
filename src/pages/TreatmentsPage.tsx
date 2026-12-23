import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck } from 'lucide-react';
import {
  EXTRA_TREATMENT_HUBS,
  IMAGES,
  PageRoute,
  TREATMENT_PROGRAMS,
  TreatmentProgram,
} from '../data/visualEyezData';
import {
  ResilientImage,
  SegmentedTabs,
  ShimmerButton,
} from '../components/ui/kokonut/MotionPrimitives';

interface TreatmentsPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProgram: (program: TreatmentProgram) => void;
  onBookProgram: (programTitle: string) => void;
}

type CategoryFilter = 'all' | TreatmentProgram['category'];

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'vision-therapy', label: 'Vision Therapy' },
  { id: 'neuro-rehab', label: 'Neuro-Rehab' },
  { id: 'low-vision', label: 'Low Vision' },
  { id: 'myopia-lenses', label: 'Myopia & Lenses' },
];

export function TreatmentsPage({
  onNavigate,
  onSelectProgram,
  onBookProgram,
}: TreatmentsPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const allPrograms = [...TREATMENT_PROGRAMS, ...Object.values(EXTRA_TREATMENT_HUBS)];
  const visiblePrograms =
    filter === 'all' ? allPrograms : allPrograms.filter((p) => p.category === filter);

  return (
    <div className="bg-ve-surface">
      {/* Panel 3 Hero ("OUR SERVICES — Advanced Care for Every Vision Need") */}
      <section className="border-b border-ve-border bg-gradient-to-r from-white via-[#f3f8fe] to-ve-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-ve-blue-dark">
                Our Services
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                Advanced Care for Every Vision Need
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted max-w-xl leading-relaxed">
                From vision therapy and neuro-optometric rehabilitation to Ortho-K myopia management and LVPEI-trained low vision optics, explore our specialized services.
              </p>
              <div className="pt-2">
                <SegmentedTabs
                  ariaLabel="Filter clinical services"
                  options={FILTER_OPTIONS}
                  value={filter}
                  onChange={setFilter}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-ve-border bg-white ve-card-shadow">
                <ResilientImage
                  src={IMAGES.heroIris}
                  alt="Advanced eye care services at Visual Eyez India"
                  fallbackTitle="Visual Eyez Services"
                  className="h-56 sm:h-64 w-full object-cover object-right"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 3 — 3×2 Clean Service Card Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePrograms.map((program) => (
                <article
                  key={program.id}
                  className="group overflow-hidden rounded-2xl border border-ve-border bg-white ve-card-shadow flex flex-col justify-between hover:border-ve-blue transition-all"
                >
                  <div>
                    {program.image && (
                      <div
                        onClick={() => onNavigate(program.slug)}
                        className="aspect-[16/10] overflow-hidden bg-ve-surface border-b border-ve-border/60 cursor-pointer"
                      >
                        <ResilientImage
                          src={program.image}
                          alt={program.imageAlt || program.title}
                          fallbackTitle={program.shortTitle}
                          className="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="p-5 space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ve-blue-dark">
                        {program.categoryLabel} · {program.duration}
                      </p>
                      <h2
                        onClick={() => onNavigate(program.slug)}
                        className="font-display text-lg font-bold text-ve-navy group-hover:text-ve-blue-dark cursor-pointer"
                      >
                        {program.shortTitle}
                      </h2>
                      <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed line-clamp-3">
                        {program.subtitle}. {program.summary}
                      </p>
                      <ul className="space-y-1 pt-1 text-xs text-slate-600">
                        {program.protocols.slice(0, 2).map((proto) => (
                          <li key={proto} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-ve-green mt-0.5 shrink-0" />
                            <span>{proto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-ve-border/50">
                    <button
                      type="button"
                      onClick={() => onNavigate(program.slug)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-ve-navy hover:text-ve-blue-dark cursor-pointer"
                    >
                      <span>Learn More →</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProgram(program)}
                        className="text-xs font-semibold text-slate-500 hover:text-ve-navy cursor-pointer"
                      >
                        Quick Info
                      </button>
                      <ShimmerButton
                        variant="primary"
                        onClick={() => onBookProgram(program.title)}
                        className="rounded-full px-3.5 py-1.5 text-xs"
                      >
                        Book
                      </ShimmerButton>
                    </div>
                  </div>
                </article>
            ))}
          </div>

          {/* Panel 3 Bottom Dark Navy Quiz CTA */}
          <div className="rounded-2xl bg-ve-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ve-card-shadow">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                <ClipboardCheck className="h-5 w-5" />
              </span>
              <div className="space-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-bold">
                  Not sure which service is right for you?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  Take our quick self-assessment quiz to find your ideal Visual Eyez care path.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/symptom-check')}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
            >
              <span>Take Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
