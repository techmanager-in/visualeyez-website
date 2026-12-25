import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  Eye,
  Glasses,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_LOCATIONS,
  DR_RAJEEV_CREDENTIALS,
  IMAGES,
  PageRoute,
  TELEHEALTH_CITIES,
  TreatmentProgram,
  TRIAGE_SCENARIOS,
} from '../data/visualEyezData';
import { HOME_FAQS } from '../data/visualEyezContent';
import {
  ActivityId,
  ActivityThumbnail,
  PLAYGROUND_ACTIVITIES,
} from '../components/VisionPlaygroundActivities';
import {
  ResilientImage,
  SegmentedTabs,
  ShimmerButton,
  SmoothAccordion,
} from '../components/ui/kokonut/MotionPrimitives';
import { VisualEyezProgramDeck } from '../components/VisualEyezCreativeShowcases';
import { SnellenGiftBadge } from '../components/ChristmasVisualAssets';
import type { SnellenGiftLetter } from '../components/ChristmasThemeOverlay';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProgram: (program: TreatmentProgram) => void;
  onBookWithClinic: (clinicId: string) => void;
  onOpenCallback: (context: string) => void;
  onLaunchPlaygroundActivity: (activityId: ActivityId) => void;
  christmasMode?: boolean;
  foundSnellenLetters?: SnellenGiftLetter[];
  onFindSnellenLetter?: (letter: SnellenGiftLetter) => void;
  onOpenCertificate?: () => void;
}

const SPECIALIZATIONS = [
  {
    title: 'Vision Therapy',
    route: '/treatments/amblyopia' as PageRoute,
    icon: Eye,
  },
  {
    title: 'Neuro-Optometric Rehabilitation',
    route: '/treatments/neuro-rehab' as PageRoute,
    icon: Brain,
  },
  {
    title: 'Low Vision Care',
    route: '/treatments/low-vision' as PageRoute,
    icon: Glasses,
  },
  {
    title: 'Myopia Management',
    route: '/treatments/myopia-management' as PageRoute,
    icon: Activity,
  },
  {
    title: 'Specialty Contact Lenses',
    route: '/treatments/scleral-lenses' as PageRoute,
    icon: Stethoscope,
  },
  {
    title: 'Sports Vision',
    route: '/treatments/sports-vision' as PageRoute,
    icon: Trophy,
  },
];

const FEATURED_EXPERIENCE_IDS: ActivityId[] = [
  'colour-vision',
  'eye-chart',
  'optical-illusions',
  'reaction-game',
];

export function HomePage({
  onNavigate,
  onBookWithClinic,
  onOpenCallback,
  onLaunchPlaygroundActivity,
  christmasMode = false,
  foundSnellenLetters = [],
  onFindSnellenLetter,
  onOpenCertificate,
}: HomePageProps) {
  const [activeTriageId, setActiveTriageId] = useState(TRIAGE_SCENARIOS[0].id);
  const [selectedClinicId, setSelectedClinicId] = useState<string>('noida');

  const activeTriage =
    TRIAGE_SCENARIOS.find((t) => t.id === activeTriageId) ?? TRIAGE_SCENARIOS[0];
  const activeClinic =
    CLINIC_LOCATIONS.find((c) => c.id === selectedClinicId) ?? CLINIC_LOCATIONS[0];

  const previewActivities = FEATURED_EXPERIENCE_IDS.map((id) =>
    PLAYGROUND_ACTIVITIES.find((a) => a.id === id)
  ).filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="bg-ve-surface">
      {/* 1. Panel 1 Hero: Clean Soft-Blue Hero with Dr. Rajeev Prasad Clinical Photo */}
      <section className="relative overflow-hidden border-b border-ve-border bg-gradient-to-r from-[#f3f8fe] via-[#f7fafe] to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-10 lg:py-14">
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
              >
                Where Better Vision Begins.
              </h1>

              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed max-w-lg">
                Discover how your eyes and brain work together with our interactive vision experiences—and non-surgical care led by Dr. Rajeev Prasad (FLVPEI).
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ShimmerButton
                  variant="primary"
                  onClick={() => onNavigate('/vision-playground')}
                  className="rounded-full px-6 py-3 text-sm sm:text-base"
                >
                  <span>Explore Vision Playground</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>

                <button
                  type="button"
                  onClick={() => onNavigate('/understand-your-vision')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ve-border bg-white px-5 py-2.5 text-sm font-semibold text-ve-navy hover:border-ve-blue hover:bg-ve-blue-soft transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4 text-ve-blue-dark" />
                  <span>Learn More</span>
                </button>
              </div>

              {christmasMode && onFindSnellenLetter && (
                <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-amber-300/80 bg-white/95 px-3.5 py-2 text-xs shadow-xs">
                  <span className="font-bold text-ve-navy">
                    Santa’s Gift Hunt ({foundSnellenLetters.length}/3):
                  </span>
                  <div className="flex items-center gap-1">
                    {(['E', 'F', 'P'] as const).map((ltr) => {
                      const found = foundSnellenLetters.includes(ltr);
                      return (
                        <span
                          key={ltr}
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[11px] font-extrabold ${
                            found
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-100 text-slate-400 border border-slate-200'
                          }`}
                        >
                          {ltr}
                        </span>
                      );
                    })}
                  </div>
                  {foundSnellenLetters.length === 3 && onOpenCertificate ? (
                    <button
                      type="button"
                      onClick={onOpenCertificate}
                      className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-amber-600 cursor-pointer"
                    >
                      Claim Certificate →
                    </button>
                  ) : (
                    <span className="text-ve-ink-muted">Spot 3 hidden letters on this page!</span>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-ve-border/80 bg-white ve-card-shadow">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Dr. Rajeev Prasad examining a young patient at Visual Eyez India clinic"
                  fallbackTitle="Dr. Rajeev Prasad — Visual Eyez India"
                  className="h-64 sm:h-80 lg:h-[370px] w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ve-navy/80 via-ve-navy/10 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-2 text-white">
                  <p className="text-xs sm:text-sm font-semibold text-sky-300">
                    Dr. Rajeev Prasad · MC.Optom · FLVPEI
                  </p>
                  {christmasMode && onFindSnellenLetter && (
                    <SnellenGiftBadge
                      letter="E"
                      found={foundSnellenLetters.includes('E')}
                      onFind={(ltr) => onFindSnellenLetter(ltr)}
                      accentColor="#dc2626"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Panel 1 — Our Specializations (6 Clean Icon Cards) */}
      <section className="py-10 lg:py-12 bg-white border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-ve-blue-dark">
              Our Specializations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
              Comprehensive Eye Care Solutions
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SPECIALIZATIONS.map((spec) => {
              const Icon = spec.icon;
              return (
                <button
                  key={spec.title}
                  type="button"
                  onClick={() => onNavigate(spec.route)}
                  className="group rounded-2xl border border-ve-border bg-white p-5 text-center ve-card-shadow hover:border-ve-blue hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center gap-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ve-blue-soft text-ve-navy group-hover:bg-ve-navy group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold text-ve-navy leading-snug">
                    {spec.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Panel 1 — Interactive Experiences ("Test. Learn. Explore.") */}
      <section className="py-12 lg:py-14 bg-ve-surface border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="text-center space-y-1.5 max-w-xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-widest text-ve-blue-dark">
              Interactive Experiences
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
              Test. Learn. Explore.
            </h2>
            <p className="text-xs sm:text-sm text-ve-ink-muted">
              Engaging visual challenges to discover more about how your eyes and brain work together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewActivities.map((act) => (
              <div
                key={act.id}
                className="overflow-hidden rounded-2xl border border-ve-border bg-white ve-card-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="border-b border-ve-border/70">
                    <ActivityThumbnail id={act.id} />
                  </div>
                  <div className="p-4 text-center space-y-1">
                    <h3 className="font-display text-base font-bold text-ve-navy">{act.title}</h3>
                    <p className="text-xs text-ve-ink-muted">{act.duration}</p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => onLaunchPlaygroundActivity(act.id)}
                    className="w-full rounded-full bg-ve-navy py-2 text-xs font-semibold text-white hover:bg-ve-navy-soft transition-colors cursor-pointer"
                  >
                    Play Now →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 4. Panel 1 — Bottom Assessment Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-ve-border bg-ve-navy text-white ve-card-shadow grid grid-cols-1 md:grid-cols-12 items-center">
            {christmasMode && onFindSnellenLetter && (
              <div className="absolute top-3 right-3 z-10">
                <SnellenGiftBadge
                  letter="F"
                  found={foundSnellenLetters.includes('F')}
                  onFind={(ltr) => onFindSnellenLetter(ltr)}
                  accentColor="#0075ad"
                />
              </div>
            )}
            <div className="md:col-span-4 h-36 md:h-full overflow-hidden">
              <ResilientImage
                src={IMAGES.sportsVision}
                alt="Visual Eyez India functional vision screening"
                fallbackTitle="Visual Eyez Assessment"
                className="h-full w-full object-cover object-top opacity-90"
              />
            </div>
            <div className="md:col-span-8 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Something Doesn’t Feel Right With Your Vision?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Take a quick self-assessment and find the right care path.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/symptom-check')}
                className="shrink-0 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-ve-navy hover:bg-ve-blue-soft transition-colors cursor-pointer"
              >
                Start Assessment →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. Interactive Program Throw Deck (Kokonut UI CardStack) */}
      <section className="py-12 bg-ve-surface border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VisualEyezProgramDeck
            onNavigate={onNavigate}
            onBookProgram={(programTitle) => onOpenCallback(programTitle)}
          />
        </div>
      </section>

      {/* 5. Interactive Triage Selector ("What Brings You to Us Today?") */}
      <section className="py-12 bg-white border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Care Navigator
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
              What Brings You to Us Today?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {TRIAGE_SCENARIOS.map((item) => {
                const selected = item.id === activeTriageId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTriageId(item.id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      selected
                        ? 'border-ve-navy bg-ve-navy text-white'
                        : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue'
                    }`}
                  >
                    <span>{item.tabLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-ve-border bg-ve-surface p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-white border border-ve-border px-3 py-1 text-xs font-bold text-ve-blue-dark">
                  {activeTriage.tabLabel}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ve-navy">
                  {activeTriage.headline}
                </h3>
                <p className="text-sm text-ve-ink-muted leading-relaxed">
                  {activeTriage.summary}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 border-t border-ve-border pt-4">
                {activeTriage.assessedChecks.map((chk) => (
                  <li key={chk} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <ShimmerButton
                  variant="primary"
                  onClick={() => onNavigate(activeTriage.recommendedRoute)}
                  className="rounded-full"
                >
                  <span>{activeTriage.recommendedLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <a
                  href={buildWhatsAppUrl(activeTriage.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ve-green px-4 py-2.5 text-xs sm:text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clinical Leadership Spotlight (Dr. Rajeev Prasad) */}
      <section className="py-12 bg-ve-surface border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl border border-ve-border bg-white p-6 sm:p-8 ve-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {christmasMode && onFindSnellenLetter && (
              <div className="absolute top-4 right-4 z-10">
                <SnellenGiftBadge
                  letter="P"
                  found={foundSnellenLetters.includes('P')}
                  onFind={(ltr) => onFindSnellenLetter(ltr)}
                  accentColor="#12a150"
                />
              </div>
            )}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-ve-blue-soft/40 aspect-[4/4] max-h-[340px] mx-auto">
                <ResilientImage
                  src={IMAGES.founder}
                  alt="Dr. Rajeev Prasad, Founder & Chief Optometrist at Visual Eyez India"
                  fallbackTitle="Dr. Rajeev Prasad"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                  Clinical Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
                  {DR_RAJEEV_CREDENTIALS.name}
                </h2>
                <p className="text-sm font-semibold text-ve-blue-dark">
                  {DR_RAJEEV_CREDENTIALS.credentials} · {DR_RAJEEV_CREDENTIALS.role}
                </p>
              </div>
              <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                {DR_RAJEEV_CREDENTIALS.bio}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-ve-navy">
                <span className="inline-flex items-center gap-1.5">
                  <Stethoscope className="h-4 w-4 text-ve-blue-dark" />
                  President-Elect, World Council of Optometry
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-ve-orange" />
                  2× Optometrist of the Year · LVPEI Fellow
                </span>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <ShimmerButton variant="primary" onClick={() => onNavigate('/about')} className="rounded-full">
                  Know More →
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onOpenCallback('Consultation with Dr. Rajeev Prasad Team')}
                  className="rounded-full border border-ve-border bg-ve-surface px-5 py-2.5 text-xs sm:text-sm font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
                >
                  Request Callback
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Clinics & Pan-India Telehealth + FAQs */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl border border-ve-border bg-ve-surface p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ve-border pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                  Our Four Centres &amp; Online Care
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
                  Visit Noida, New Delhi, Jamshedpur, Patna or Telehealth
                </h2>
              </div>
              <SegmentedTabs
                ariaLabel="Select clinic centre"
                value={selectedClinicId}
                onChange={setSelectedClinicId}
                options={CLINIC_LOCATIONS.map((c) => ({ id: c.id, label: c.shortCity }))}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-2">
                <h3 className="font-display text-xl font-bold text-ve-navy">{activeClinic.name}</h3>
                <p className="flex items-start gap-2 text-sm text-ve-ink-muted">
                  <MapPin className="h-4 w-4 text-ve-blue-dark mt-1 shrink-0" />
                  <span>{activeClinic.address}</span>
                </p>
                <p className="flex items-center gap-2 text-sm font-semibold text-ve-navy tabular-nums">
                  <Phone className="h-4 w-4 text-ve-green shrink-0" />
                  <span>{activeClinic.phone} · {activeClinic.hours}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {TELEHEALTH_CITIES.slice(0, 5).map((city) => (
                    <span key={city} className="rounded-full bg-white border border-ve-border px-2.5 py-0.5 text-[11px] font-medium text-ve-ink-muted">
                      Online: {city}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-2.5">
                <ShimmerButton
                  variant="primary"
                  onClick={() => onBookWithClinic(activeClinic.id)}
                  className="w-full rounded-full"
                >
                  Book at {activeClinic.shortCity} →
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/locations')}
                  className="rounded-full border border-ve-border bg-white py-2.5 text-xs font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
                >
                  All Locations &amp; Maps
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ve-navy text-center">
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
        </div>
      </section>
    </div>
  );
}
