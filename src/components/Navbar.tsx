import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/clinicData';
import { RestriaButton } from './RestriaButton';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenBooking: () => void;
}

const GALINUS_LOGO_PATH = '/assets/aistudio/logo_66bb6200.png';

const SECTION_IDS = ['specialties', 'how-it-works', 'team', 'insurance', 'location'] as const;

export function Navbar({ lang, onToggleLang, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(progress);

      // Determine active section cleanly
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom >= 120) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const navItems = [
    { id: 'specialties', href: '#specialties', label: UI_COPY.nav.specialties[lang] },
    { id: 'how-it-works', href: '#how-it-works', label: UI_COPY.nav.howItWorks[lang] },
    { id: 'team', href: '#team', label: UI_COPY.nav.team[lang] },
    { id: 'insurance', href: '#insurance', label: UI_COPY.nav.insurance[lang] },
    { id: 'location', href: '#location', label: UI_COPY.nav.location[lang] },
  ];

  return (
    <header
      className={`animate-header-drop fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-white/10 bg-[#0d3b42]/92 shadow-xl shadow-[#0b2a33]/20 backdrop-blur-lg'
          : 'bg-gradient-to-b from-[#0d3b42]/80 via-[#0d3b42]/35 to-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 transition-[height] duration-300 sm:gap-4 sm:px-6 lg:gap-8 ${
          scrolled ? 'h-14 sm:h-16' : 'h-15 sm:h-[74px]'
        }`}
      >
        {/* Zone 1: Authentic uploaded Galinus logo on a crisp white plate */}
        <a
          href="#top"
          aria-label={UI_COPY.brand.fullName[lang]}
          className="inline-flex min-w-0 shrink items-center rounded-full bg-white px-2.5 py-1.5 shadow-sm transition-all duration-200 hover:scale-[1.03] hover:shadow-md active:scale-[0.98] sm:px-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6f432]"
        >
          <img
            src={GALINUS_LOGO_PATH}
            alt="Galinus Center for Physiotherapy & Rehabilitation"
            className="h-5 w-auto max-w-[132px] object-contain transition-transform duration-200 sm:h-6.5 sm:max-w-none"
          />
        </a>

        {/* Zone 2: Animated single-line navigation links with active scroll tracking */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-6 text-sm font-medium text-white/90 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-animated shrink-0 whitespace-nowrap py-1.5 transition-colors duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6f432] ${
                  isActive ? 'text-[#c6f432]' : 'hover:text-[#c6f432]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Animated Restria Lime Arrow Button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
            }
            className="group inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 text-xs font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-all duration-200 hover:border-[#c6f432]/75 hover:bg-white/20 active:scale-95 sm:px-3 cursor-pointer"
          >
            <Globe
              className="h-3.5 w-3.5 shrink-0 text-[#c6f432] transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span>{UI_COPY.nav.langToggle[lang]}</span>
          </button>

          <div className="hidden sm:block">
            <RestriaButton
              label={UI_COPY.nav.bookCta[lang]}
              lang={lang}
              variant="lime"
              size="sm"
              onClick={onOpenBooking}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={UI_COPY.nav.menuLabel[lang]}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-200 hover:border-[#c6f432]/60 hover:bg-white/10 active:scale-95 md:hidden cursor-pointer"
          >
            <span
              className={`inline-flex transition-transform duration-200 ${
                mobileMenuOpen ? 'rotate-90' : 'rotate-0'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Razor-thin GPU scroll-progress indicator */}
      <div
        className={`h-[2px] w-full overflow-hidden bg-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <div
          className="header-progress-bar h-full w-full bg-[#c6f432]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Smooth Animated Mobile Menu Drawer */}
      <div className="accordion-panel md:hidden" data-open={mobileMenuOpen ? 'true' : 'false'}>
        <div className="accordion-inner">
          <nav
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
            className="border-t border-white/10 bg-[#0d3b42]/98 px-4 py-4 backdrop-blur-lg"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#c6f432]'
                        : 'text-white/90 hover:bg-white/10 hover:text-[#c6f432]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="mt-3">
                <RestriaButton
                  label={UI_COPY.nav.bookCta[lang]}
                  lang={lang}
                  variant="lime"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full"
                />
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
