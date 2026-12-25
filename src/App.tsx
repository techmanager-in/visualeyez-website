import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalOverlays } from './components/GlobalOverlays';
import {
  ChristmasThemeOverlay,
  SnellenGiftLetter,
} from './components/ChristmasThemeOverlay';
import { WinterSightCertificateCard } from './components/ChristmasVisualAssets';
import { TreatmentDetailModal } from './components/TreatmentDetailModal';
import { ActivityId } from './components/VisionPlaygroundActivities';
import { HomePage } from './pages/HomePage';
import { VisionPlaygroundPage } from './pages/VisionPlaygroundPage';
import { UnderstandYourVisionPage } from './pages/UnderstandYourVisionPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentHubPage } from './pages/TreatmentHubPage';
import { SurveysAndToolsPage } from './pages/SurveysAndToolsPage';
import { EvaluationAndOutcomesPage } from './pages/EvaluationAndOutcomesPage';
import { AboutAndDoctorsPage } from './pages/AboutAndDoctorsPage';
import { GalleryAndBlogsPage } from './pages/GalleryAndBlogsPage';
import { ResourcesAndLegalPage } from './pages/ResourcesAndLegalPage';
import { LocationsAndContactPage } from './pages/LocationsAndContactPage';
import { PageRoute, TreatmentProgram } from './data/visualEyezData';

const VALID_EXACT_ROUTES: string[] = [
  '/',
  '/about',
  '/doctors',
  '/awards',
  '/academiccontributions',
  '/vision-playground',
  '/understand-your-vision',
  '/treatments',
  '/treatments/amblyopia',
  '/treatments/strabismus',
  '/treatments/myopia-management',
  '/treatments/neuro-rehab',
  '/treatments/low-vision',
  '/treatments/convergence-insufficiency',
  '/treatments/scleral-lenses',
  '/treatments/sports-vision',
  '/symptoms',
  '/evaluation',
  '/clinical-outcomes',
  '/vision-therapy-cost',
  '/telehealth',
  '/symptom-check',
  '/quality-of-life-survey',
  '/neuro-vision-screening',
  '/brain-injury-stroke-vision-questionnaire',
  '/autism-vision-questionnaire',
  '/myopia-vision-simulator',
  '/eye-power-explainer',
  '/faq',
  '/testimonials',
  '/gallery',
  '/blogs',
  '/locations',
  '/contact',
  '/appointment',
  '/privacy',
  '/terms',
  '/medicaldisclaimer',
];

function normalizeRoute(pathname: string): PageRoute {
  if (pathname.startsWith('/blog/') && pathname.length > '/blog/'.length) {
    return pathname as PageRoute;
  }
  if (VALID_EXACT_ROUTES.includes(pathname)) {
    return pathname as PageRoute;
  }
  return '/';
}

function getPageTitle(route: PageRoute): string {
  if (route === '/') return 'Visual Eyez India | Home';
  if (route === '/vision-playground') return 'Visual Eyez India | Vision Playground';
  if (route === '/understand-your-vision') return 'Visual Eyez India | Understand Your Vision';
  if (route.startsWith('/blog/')) return 'Visual Eyez Clinical Article';
  return `Visual Eyez India | ${route.replace(/^\//, '').replace(/-/g, ' ')}`;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [easyReading, setEasyReading] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ve_easy_reading') === 'true';
    } catch {
      return false;
    }
  });
  const [christmasMode, setChristmasMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ve_christmas_mode');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [showSantaHat, setShowSantaHat] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ve_santa_hat');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [foundSnellenLetters, setFoundSnellenLetters] = useState<SnellenGiftLetter[]>(() => {
    try {
      const raw = localStorage.getItem('ve_christmas_hunt');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((x): x is SnellenGiftLetter => x === 'E' || x === 'F' || x === 'P')
        : [];
    } catch {
      return [];
    }
  });
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [selectedProgramModal, setSelectedProgramModal] =
    useState<TreatmentProgram | null>(null);
  const [bookingClinicId, setBookingClinicId] = useState<string>('noida');
  const [bookingProgramTitle, setBookingProgramTitle] = useState<string | undefined>(
    undefined
  );
  const [playgroundActivityId, setPlaygroundActivityId] = useState<ActivityId | undefined>(
    undefined
  );
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackContext, setCallbackContext] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('easy-reading', easyReading);
    try {
      localStorage.setItem('ve_easy_reading', String(easyReading));
    } catch {
      // ignore storage errors
    }
  }, [easyReading]);

  useEffect(() => {
    try {
      localStorage.setItem('ve_christmas_mode', String(christmasMode));
    } catch {
      // ignore storage errors
    }
  }, [christmasMode]);

  useEffect(() => {
    try {
      localStorage.setItem('ve_santa_hat', String(showSantaHat));
    } catch {
      // ignore storage errors
    }
  }, [showSantaHat]);

  useEffect(() => {
    try {
      localStorage.setItem('ve_christmas_hunt', JSON.stringify(foundSnellenLetters));
    } catch {
      // ignore storage errors
    }
  }, [foundSnellenLetters]);

  const handleFindSnellenLetter = (letter: SnellenGiftLetter) => {
    setFoundSnellenLetters((prev) => {
      const next = prev.includes(letter) ? prev : [...prev, letter];
      if (next.length === 3) {
        window.setTimeout(() => setCertificateOpen(true), 220);
      }
      return next;
    });
  };

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== '/vision-playground') {
      setPlaygroundActivityId(undefined);
    }
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchPlaygroundActivity = (activityId: ActivityId) => {
    setPlaygroundActivityId(activityId);
    if (route !== '/vision-playground') {
      window.history.pushState({}, '', '/vision-playground');
      setRoute('/vision-playground');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookWithClinic = (clinicId: string) => {
    setBookingClinicId(clinicId);
    navigate('/appointment');
  };

  const handleBookProgram = (programTitle: string) => {
    setBookingProgramTitle(programTitle);
    navigate('/appointment');
  };

  const handleOpenCallback = (context: string) => {
    setCallbackContext(context);
    setCallbackOpen(true);
  };

  const isTreatmentHub =
    route.startsWith('/treatments/') && route !== '/treatments';
  const isSurveyOrTool =
    route === '/symptom-check' ||
    route === '/quality-of-life-survey' ||
    route === '/neuro-vision-screening' ||
    route === '/brain-injury-stroke-vision-questionnaire' ||
    route === '/autism-vision-questionnaire' ||
    route === '/myopia-vision-simulator' ||
    route === '/eye-power-explainer';

  return (
    <div className="min-h-screen flex flex-col bg-ve-surface text-slate-900">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        easyReading={easyReading}
        onToggleEasyReading={() => setEasyReading((prev) => !prev)}
        christmasMode={christmasMode}
        onToggleChristmasMode={() => setChristmasMode((prev) => !prev)}
        showSantaHat={showSantaHat}
      />

      <ChristmasThemeOverlay
        enabled={christmasMode}
        easyReading={easyReading}
        foundLetters={foundSnellenLetters}
        onOpenCertificate={() => setCertificateOpen(true)}
        onNavigate={navigate}
      />

      {certificateOpen && (
        <WinterSightCertificateCard
          onClose={() => setCertificateOpen(false)}
          onResetHunt={() => {
            setFoundSnellenLetters([]);
            setCertificateOpen(false);
          }}
          onExplorePlayground={() => navigate('/vision-playground')}
        />
      )}

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectProgram={setSelectedProgramModal}
            onBookWithClinic={handleBookWithClinic}
            onOpenCallback={handleOpenCallback}
            onLaunchPlaygroundActivity={handleLaunchPlaygroundActivity}
            christmasMode={christmasMode && !easyReading}
            foundSnellenLetters={foundSnellenLetters}
            onFindSnellenLetter={handleFindSnellenLetter}
            onOpenCertificate={() => setCertificateOpen(true)}
          />
        )}

        {route === '/vision-playground' && (
          <VisionPlaygroundPage
            key={playgroundActivityId || 'default'}
            onNavigate={navigate}
            initialActivityId={playgroundActivityId}
            christmasMode={christmasMode && !easyReading}
            showSantaHat={showSantaHat}
            onToggleSantaHat={() => setShowSantaHat((prev) => !prev)}
          />
        )}

        {route === '/understand-your-vision' && (
          <UnderstandYourVisionPage
            onNavigate={navigate}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {route === '/treatments' && (
          <TreatmentsPage
            onNavigate={navigate}
            onSelectProgram={setSelectedProgramModal}
            onBookProgram={handleBookProgram}
          />
        )}

        {isTreatmentHub && (
          <TreatmentHubPage
            route={route}
            onNavigate={navigate}
            onBookProgram={handleBookProgram}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {isSurveyOrTool && (
          <SurveysAndToolsPage
            route={route}
            onNavigate={navigate}
            onBookProgram={handleBookProgram}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {(route === '/evaluation' ||
          route === '/symptoms' ||
          route === '/clinical-outcomes' ||
          route === '/vision-therapy-cost') && (
          <EvaluationAndOutcomesPage
            route={route}
            onNavigate={navigate}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {(route === '/about' ||
          route === '/doctors' ||
          route === '/awards' ||
          route === '/academiccontributions') && (
          <AboutAndDoctorsPage route={route} onNavigate={navigate} />
        )}

        {(route === '/gallery' ||
          route === '/blogs' ||
          route.startsWith('/blog/')) && (
          <GalleryAndBlogsPage
            route={route}
            onNavigate={navigate}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {(route === '/faq' ||
          route === '/testimonials' ||
          route === '/telehealth' ||
          route === '/privacy' ||
          route === '/terms' ||
          route === '/medicaldisclaimer') && (
          <ResourcesAndLegalPage
            route={route}
            onNavigate={navigate}
            onOpenCallback={handleOpenCallback}
          />
        )}

        {(route === '/locations' ||
          route === '/contact' ||
          route === '/appointment') && (
          <LocationsAndContactPage
            mode={route === '/locations' ? 'locations' : route === '/appointment' ? 'appointment' : 'contact'}
            preselectedClinicId={bookingClinicId}
            preselectedProgram={bookingProgramTitle}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <TreatmentDetailModal
        program={selectedProgramModal}
        onClose={() => setSelectedProgramModal(null)}
        onBookProgram={handleBookProgram}
      />

      <GlobalOverlays
        currentRoute={route}
        pageTitle={getPageTitle(route)}
        onNavigate={navigate}
        callbackOpen={callbackOpen}
        callbackContext={callbackContext}
        onCloseCallback={() => setCallbackOpen(false)}
      />
    </div>
  );
}
