import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  Snowflake,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  IMAGES,
  PageRoute,
  PRIMARY_PHONE,
} from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from './ui/kokonut/MotionPrimitives';
import { SantaHatAccent } from './ChristmasVisualAssets';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  easyReading: boolean;
  onToggleEasyReading: () => void;
  christmasMode: boolean;
  onToggleChristmasMode: () => void;
  showSantaHat: boolean;
}

type DropdownKey = 'about' | 'services' | 'playground' | 'understand' | null;

export function Navbar({
  currentRoute,
  onNavigate,
  easyReading,
  onToggleEasyReading,
  christmasMode,
  onToggleChristmasMode,
  showSantaHat,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNav = (route: PageRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const toggleMenu = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="Visual Eyez India Home"
          className="relative inline-flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-ve-blue rounded"
        >
          {christmasMode && !easyReading && showSantaHat && (
            <SantaHatAccent
              size="sm"
              className="pointer-events-none absolute -top-2.5 -left-2 -rotate-12 z-10"
            />
          )}
          <ResilientImage
            src={IMAGES.logoLightBg}
            alt="Visual Eyez India — Complete Vision & Eye Care Solutions"
            fallbackTitle="Visual Eyez India"
            className="h-7 sm:h-8 xl:h-9 w-auto max-w-[165px] sm:max-w-none object-contain"
          />
        </a>

        {/* Desktop Nav Matching New 6-Panel Architecture */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              currentRoute === '/'
                ? 'bg-ve-blue-soft text-ve-navy'
                : 'text-ve-ink hover:bg-ve-surface'
            }`}
          >
            Home
          </button>

          {/* About Us */}
          <div className="relative shrink-0">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              onClick={() => toggleMenu('about')}
              className={`whitespace-nowrap inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                ['/about', '/doctors', '/awards', '/academiccontributions'].includes(currentRoute)
                  ? 'bg-ve-blue-soft text-ve-navy'
                  : 'text-ve-ink hover:bg-ve-surface'
              }`}
            >
              <span>About Us</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
            </button>
            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-ve-border bg-white p-2 shadow-xl z-50">
                {[
                  { route: '/about' as PageRoute, label: 'About Visual Eyez India' },
                  { route: '/doctors' as PageRoute, label: 'Dr. Rajeev Prasad & Team' },
                  { route: '/awards' as PageRoute, label: 'Awards & WCO Legacy' },
                  { route: '/academiccontributions' as PageRoute, label: 'Research & Workshops' },
                  { route: '/testimonials' as PageRoute, label: 'Patient Testimonials' },
                  { route: '/gallery' as PageRoute, label: 'Clinic & Summit Gallery' },
                ].map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Services */}
          <div className="relative shrink-0">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() => toggleMenu('services')}
              className={`whitespace-nowrap inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                currentRoute.startsWith('/treatments') ||
                ['/evaluation', '/symptoms', '/clinical-outcomes', '/vision-therapy-cost'].includes(currentRoute)
                  ? 'bg-ve-blue-soft text-ve-navy'
                  : 'text-ve-ink hover:bg-ve-surface'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            {openDropdown === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[620px] rounded-2xl border border-ve-border bg-white p-5 shadow-xl z-50 grid grid-cols-2 gap-5">
                <div className="space-y-1">
                  <p className="px-2 text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                    Core Clinical Services
                  </p>
                  {[
                    { route: '/treatments' as PageRoute, label: 'All Services Overview' },
                    { route: '/treatments/amblyopia' as PageRoute, label: 'Vision Therapy & Lazy Eye' },
                    { route: '/treatments/neuro-rehab' as PageRoute, label: 'Neuro-Optometric Rehabilitation' },
                    { route: '/treatments/low-vision' as PageRoute, label: 'Low Vision Care (LVPEI)' },
                    { route: '/treatments/myopia-management' as PageRoute, label: 'Myopia Management & Ortho-K' },
                    { route: '/treatments/scleral-lenses' as PageRoute, label: 'Specialty Contact Lenses' },
                    { route: '/treatments/sports-vision' as PageRoute, label: 'Sports Vision' },
                  ].map((item) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleNav(item.route)}
                      className="block w-full rounded-xl px-2.5 py-1.5 text-left text-sm font-medium text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-1 rounded-xl bg-ve-surface p-3 border border-ve-border">
                  <p className="px-2 text-xs font-bold uppercase tracking-wider text-ve-navy">
                    Evaluation &amp; Support
                  </p>
                  {[
                    { route: '/evaluation' as PageRoute, label: '60–90 Min Evaluation Process' },
                    { route: '/symptoms' as PageRoute, label: 'Symptoms & Red Flags' },
                    { route: '/clinical-outcomes' as PageRoute, label: 'Documented Clinical Outcomes' },
                    { route: '/vision-therapy-cost' as PageRoute, label: 'Pricing & Written Plans' },
                    { route: '/telehealth' as PageRoute, label: 'Pan-India Telehealth' },
                    { route: '/faq' as PageRoute, label: 'Vision Care FAQs' },
                  ].map((item) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleNav(item.route)}
                      className="block w-full rounded-xl px-2.5 py-1.5 text-left text-sm font-medium text-ve-ink hover:bg-white cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Vision Playground */}
          <button
            type="button"
            onClick={() => handleNav('/vision-playground')}
            className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              currentRoute === '/vision-playground'
                ? 'bg-ve-blue-soft text-ve-navy'
                : 'text-ve-ink hover:bg-ve-surface'
            }`}
          >
            Vision Playground
          </button>

          {/* Understand Your Vision */}
          <div className="relative shrink-0">
            <button
              type="button"
              aria-expanded={openDropdown === 'understand'}
              onClick={() => toggleMenu('understand')}
              className={`whitespace-nowrap inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                [
                  '/understand-your-vision',
                  '/symptom-check',
                  '/myopia-vision-simulator',
                  '/eye-power-explainer',
                  '/quality-of-life-survey',
                  '/neuro-vision-screening',
                  '/brain-injury-stroke-vision-questionnaire',
                  '/autism-vision-questionnaire',
                  '/blogs',
                ].includes(currentRoute) || currentRoute.startsWith('/blog/')
                  ? 'bg-ve-blue-soft text-ve-navy'
                  : 'text-ve-ink hover:bg-ve-surface'
              }`}
            >
              <span>Understand Your Vision</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openDropdown === 'understand' ? 'rotate-180' : ''}`} />
            </button>
            {openDropdown === 'understand' && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-ve-border bg-white p-2 shadow-xl z-50">
                {[
                  { route: '/understand-your-vision' as PageRoute, label: 'Eye Anatomy & Simulators Hub' },
                  { route: '/symptom-check' as PageRoute, label: '2-Min Self-Assessment Screener' },
                  { route: '/myopia-vision-simulator' as PageRoute, label: 'Myopia Blur Simulator' },
                  { route: '/eye-power-explainer' as PageRoute, label: 'Eye Power Explainer (SPH / CYL)' },
                  { route: '/quality-of-life-survey' as PageRoute, label: 'Quality of Life Survey' },
                  { route: '/neuro-vision-screening' as PageRoute, label: 'Neuro-Vision Screening' },
                  { route: '/blogs' as PageRoute, label: 'Clinical Blog & Guides' },
                ].map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              currentRoute === '/contact' || currentRoute === '/locations'
                ? 'bg-ve-blue-soft text-ve-navy'
                : 'text-ve-ink hover:bg-ve-surface'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-pressed={christmasMode}
            title={christmasMode ? 'Turn off Christmas Snow & Santa Theme' : 'Turn on Christmas Snow & Santa Theme'}
            onClick={onToggleChristmasMode}
            className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border text-xs transition-colors cursor-pointer ${
              christmasMode && !easyReading
                ? 'border-sky-300 bg-sky-50 text-sky-600 shadow-xs'
                : 'border-ve-border bg-ve-surface text-slate-400 hover:border-ve-blue hover:text-ve-blue-dark'
            }`}
          >
            <Snowflake className={`h-4 w-4 ${christmasMode && !easyReading ? 'animate-[spin_10s_linear_infinite]' : ''}`} />
          </button>

          <button
            type="button"
            aria-pressed={easyReading}
            title="Toggle Easy Reading Mode (larger text & reduced motion)"
            onClick={onToggleEasyReading}
            className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              easyReading
                ? 'border-ve-navy bg-ve-navy text-white'
                : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue hover:bg-ve-blue-soft'
            }`}
          >
            Aa
          </button>

          <div className="hidden sm:block">
            <ShimmerButton
              variant="primary"
              onClick={() => handleNav('/appointment')}
              className="rounded-full px-3.5 py-2 text-xs xl:text-[13px]"
            >
              Book Appointment →
            </ShimmerButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ve-border text-ve-ink hover:bg-ve-blue-soft xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Visual Eyez Logo Spectrum Stripe (+ subtle festive twinkle in Christmas mode) */}
      <div
        aria-hidden="true"
        className={`relative h-[2.5px] w-full ${
          christmasMode && !easyReading
            ? 'bg-gradient-to-r from-red-600 via-emerald-500 via-amber-400 to-sky-500'
            : 've-logo-lining'
        }`}
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-ve-border bg-white px-4 py-5 xl:hidden">
          <nav aria-label="Mobile navigation" className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {[
                { route: '/' as PageRoute, label: 'Home' },
                { route: '/about' as PageRoute, label: 'About Us' },
                { route: '/treatments' as PageRoute, label: 'Our Services' },
                { route: '/vision-playground' as PageRoute, label: 'Vision Playground' },
                { route: '/understand-your-vision' as PageRoute, label: 'Understand Vision' },
                { route: '/symptom-check' as PageRoute, label: 'Symptom Check' },
                { route: '/gallery' as PageRoute, label: 'Gallery' },
                { route: '/contact' as PageRoute, label: 'Contact & Clinics' },
              ].map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-sm font-semibold cursor-pointer ${
                    currentRoute === item.route
                      ? 'border-ve-navy bg-ve-blue-soft text-ve-navy'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-2 border-t border-ve-border pt-3">
              <ShimmerButton
                variant="primary"
                onClick={() => handleNav('/appointment')}
                className="w-full py-3 rounded-full"
              >
                Book Appointment →
              </ShimmerButton>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ve-border bg-ve-surface py-2.5 text-xs font-semibold text-ve-ink"
                >
                  <Phone className="h-3.5 w-3.5 text-ve-blue-dark" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Visual Eyez India, I would like to book an evaluation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ve-green py-2.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
