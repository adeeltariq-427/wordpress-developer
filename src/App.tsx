import {useEffect, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {MessageCircle} from 'lucide-react';
import {AboutEducation} from './components/AboutEducation';
import {Contact} from './components/Contact';
import {CvModal} from './components/CvModal';
import {Experience} from './components/Experience';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {Services} from './components/Services';
import {Skills} from './components/Skills';
import {portfolioConfig} from './config/portfolio';
import {buildWhatsappUrl} from './utils/portfolioHelpers';

const THEME_STORAGE_KEY = 'at-portfolio-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [themeReady, setThemeReady] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);

  // Sync theme from the pre-hydration <head> script without causing SSR hydration mismatch
  useEffect(() => {
    const initialDark = document.documentElement.classList.contains('dark');
    setIsDark(initialDark);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark, themeReady]);

  // Populate canonical / og:url dynamically if no static site URL was set at build time
  useEffect(() => {
    const pageUrl = `${window.location.origin}${window.location.pathname}`;
    if (!document.querySelector('link[rel="canonical"]')) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = pageUrl;
      document.head.appendChild(link);
    }
    if (!document.querySelector('meta[property="og:url"]')) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.content = pageUrl;
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const sectionIds = portfolioConfig.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadCv = () => {
    if (portfolioConfig.cv.isUploaded) {
      const link = document.createElement('a');
      link.href = portfolioConfig.cv.filePath;
      link.download = portfolioConfig.cv.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setCvModalOpen(true);
  };

  const floatingWhatsappUrl = buildWhatsappUrl(
    portfolioConfig.personal.whatsappNumber,
    portfolioConfig.contact.whatsappGreeting,
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] portfolio-canvas-gradient transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-solid)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-on-solid)]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onDownloadCv={handleDownloadCv}
        />

        <main id="main-content">
          <Hero onDownloadCv={handleDownloadCv} />
          <AboutEducation />
          <Skills />
          <Experience />
          <Services />
          <Projects />
          <Contact />
        </main>

        <Footer />

        {/* Compact Floating WhatsApp Button */}
        <a
          href={floatingWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Adeel Tarique on WhatsApp"
          className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-solid)] text-[var(--accent-on-solid)] shadow-lg shadow-black/25 transition-transform duration-150 hover:scale-105 hover:bg-[var(--accent-solid-hover)] sm:right-7 sm:bottom-7"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
