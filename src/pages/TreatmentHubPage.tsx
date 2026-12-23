import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MessageCircle,
  Stethoscope,
} from 'lucide-react';
import {
  ALL_TREATMENT_HUBS,
  buildWhatsAppUrl,
  DR_RAJEEV_CREDENTIALS,
  PageRoute,
} from '../data/visualEyezData';
import { HOME_FAQS } from '../data/visualEyezContent';
import {
  AmblyopiaInteractiveTools,
  MyopiaInteractiveTools,
} from '../components/ClinicalInteractiveTools';
import {
  ResilientImage,
  ShimmerButton,
  SmoothAccordion,
} from '../components/ui/kokonut/MotionPrimitives';

interface TreatmentHubPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onBookProgram: (title: string) => void;
  onOpenCallback: (ctx: string) => void;
}

export function TreatmentHubPage({
  route,
  onNavigate,
  onBookProgram,
  onOpenCallback,
}: TreatmentHubPageProps) {
  const program =
    ALL_TREATMENT_HUBS[route] ?? ALL_TREATMENT_HUBS['/treatments/amblyopia'];

  const isAmblyopia = route === '/treatments/amblyopia';
  const isMyopia = route === '/treatments/myopia-management';

  return (
    <div>
      {/* Hero */}
      <section className="bg-ve-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:text-white cursor-pointer"
                >
                  Home
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => onNavigate('/treatments')}
                  className="hover:text-white cursor-pointer"
                >
                  Treatments
                </button>
                <span>/</span>
                <span className="text-sky-300 font-semibold">{program.shortTitle}</span>
              </div>

              <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-300">
                {program.categoryLabel}
              </span>

              <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                {program.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {program.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ShimmerButton
                  variant="secondary"
                  onClick={() => onBookProgram(program.title)}
                  className="rounded-full px-6 py-3"
                >
                  <span>Book {program.shortTitle} Assessment</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Visual Eyez India, I would like information about ${program.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ve-green px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            {program.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-700 bg-ve-navy-soft aspect-[16/11]">
                  <ResilientImage
                    src={program.image}
                    alt={program.imageAlt || program.title}
                    fallbackTitle={program.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-800 pt-6">
            {program.stats.map((st) => (
              <div key={st.label}>
                <p className="font-display text-xl font-bold text-sky-300">{st.value}</p>
                <p className="text-xs text-slate-400">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinically Reviewed Bar */}
      <section className="border-b border-ve-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ve-blue-soft px-3 py-1 font-bold text-ve-blue-dark">
              <Stethoscope className="h-3.5 w-3.5" />
              Clinically Reviewed
            </span>
            <span className="text-ve-ink">
              Reviewed by <strong>{DR_RAJEEV_CREDENTIALS.name}</strong> ({DR_RAJEEV_CREDENTIALS.credentials})
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/doctors')}
            className="text-xs font-semibold text-ve-blue-dark hover:text-ve-ink cursor-pointer"
          >
            View clinical profile →
          </button>
        </div>
      </section>

      {/* Quick Answer */}
      <section className="py-10 bg-ve-ivory border-b border-ve-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-ve-blue/40 bg-white p-6 sm:p-8 space-y-2 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Quick Answer
            </p>
            <p className="text-base sm:text-lg font-medium text-ve-ink leading-relaxed">
              {program.quickAnswer}
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Interactive Tools (Amblyopia & Myopia Hubs) */}
      {(isAmblyopia || isMyopia) && (
        <section className="py-12 bg-ve-surface border-b border-ve-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-ve-magenta">
                Interactive Clinical Explorers
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ve-ink">
                Try It Yourself — Explore Options &amp; Visual Impact
              </h2>
            </div>

            {isAmblyopia && (
              <AmblyopiaInteractiveTools
                onOpenCallback={onOpenCallback}
                onNavigate={onNavigate}
              />
            )}
            {isMyopia && (
              <MyopiaInteractiveTools
                onOpenCallback={onOpenCallback}
                onNavigate={onNavigate}
              />
            )}
          </div>
        </section>
      )}

      {/* Symptoms, Protocols & Clinical Comparison */}
      <section className="py-12 bg-white border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-ve-magenta">
                Signs &amp; Symptoms We Treat
              </p>
              <h3 className="font-display text-xl font-bold text-ve-ink">
                Who Benefits From This Program
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {program.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5">
                    <span className="text-ve-orange font-bold mt-0.5">·</span>
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ve-border bg-ve-surface p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-ve-green">
                Visual Eyez Protocols
              </p>
              <h3 className="font-display text-xl font-bold text-ve-ink">
                Step-by-Step Clinical Interventions
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {program.protocols.map((proto) => (
                  <li key={proto} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>{proto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-ve-border bg-ve-ivory p-5 space-y-1.5">
              <p className="text-xs font-bold text-slate-500">Typical Routine Approach</p>
              <p className="text-sm text-ve-ink-muted leading-relaxed">
                {program.comparisonConventional}
              </p>
            </div>
            <div className="rounded-xl border border-ve-blue bg-ve-blue-soft/60 p-5 space-y-1.5">
              <p className="text-xs font-bold text-ve-blue-dark">Visual Eyez India Advantage</p>
              <p className="text-sm text-ve-ink leading-relaxed font-medium">
                {program.comparisonVisualEyez}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs + Related Care */}
      <section className="py-12 bg-ve-surface">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ve-ink text-center">
              Frequently Asked Questions
            </h2>
            <SmoothAccordion
              items={HOME_FAQS.slice(0, 4).map((f) => ({
                id: f.id,
                title: f.question,
                content: f.answer,
              }))}
            />
          </div>

          <div className="rounded-2xl border border-ve-border bg-ve-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-sky-300 inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5" />
                <span>Next Step · {program.duration}</span>
              </p>
              <p className="font-display text-xl font-bold">
                Ready for a 60–90 minute evaluation?
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <ShimmerButton
                variant="secondary"
                onClick={() => onBookProgram(program.title)}
                className="rounded-full"
              >
                Book Evaluation
              </ShimmerButton>
              <button
                type="button"
                onClick={() => onOpenCallback(program.title)}
                className="rounded-full border border-slate-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Request Callback
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-bold text-slate-500">Related Programs &amp; Tools:</span>
            {program.relatedSlugs.map((slug) => {
              const target = ALL_TREATMENT_HUBS[slug];
              const fallbackLabels: Record<string, string> = {
                '/symptom-check': '2-Min Symptom Check',
                '/myopia-vision-simulator': 'Myopia Vision Simulator',
                '/eye-power-explainer': 'Eye Power Explainer',
                '/evaluation': '4-Stage Evaluation',
                '/about': 'About Visual Eyez',
                '/contact': 'Contact & Clinics',
                '/brain-injury-stroke-vision-questionnaire': 'Brain Injury & Stroke Survey',
                '/neuro-vision-screening': 'Neuro-Vision Screening',
              };
              const label = target ? target.shortTitle : fallbackLabels[slug] ?? slug.replace('/', '');
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onNavigate(slug)}
                  className="rounded-full border border-ve-border bg-white px-3.5 py-1.5 text-xs font-semibold text-ve-blue-dark hover:bg-ve-blue-soft cursor-pointer"
                >
                  {label} →
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
