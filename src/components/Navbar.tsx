import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  promoVisible: boolean;
  onDismissPromo: () => void;
  onOpenTestDrive: (vehicle?: string) => void;
  onOpenOffer: () => void;
}

export function Navbar({
  promoVisible,
  onDismissPromo,
  onOpenTestDrive,
  onOpenOffer,
}: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.showcase, href: '#showcase' },
    { label: t.nav.campaigns, href: '#campaigns' },
    { label: t.nav.spotlights, href: '#spotlights' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.configurator, href: '#configurator' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-50">
      {/* Slim Dismissible Top Promo Ribbon */}
      {promoVisible && (
        <div className="bg-[#0E1118]/95 backdrop-blur-md border-b border-[#D4AF37]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onOpenOffer}
              className="flex items-center gap-2.5 text-left text-xs text-[#E8E9EC] hover:text-[#E5C65C] transition-colors truncate cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              <span className="font-medium text-[#D4AF37] whitespace-nowrap shrink-0">
                {t.promo.tag}
              </span>
              <span className="text-white/25 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="truncate">{t.promo.text}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 hidden sm:block" />
            </button>

            <button
              type="button"
              onClick={onDismissPromo}
              aria-label={t.promo.dismissAria}
              className="p-1 text-white/50 hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Glassmorphic 3-Zone Navigation Bar */}
      <div className="px-4 sm:px-6 pt-3">
        <header
          className={`max-w-7xl mx-auto flex items-center justify-between gap-6 px-5 sm:px-6 h-14 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-nav shadow-[0_12px_40px_rgba(0,0,0,0.45)] border-white/12'
              : 'bg-[#090B10]/55 backdrop-blur-xl border border-white/10'
          }`}
        >
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#showcase"
            className="font-display text-lg font-semibold tracking-[0.14em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded-sm"
          >
            MERIDIAN
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label={t.nav.primaryNavAria}
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#B8C0CC]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Compact RU/EN toggle + primary CTA + mobile menu trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={t.nav.langSwitchAria}
              className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.06] border border-white/[0.12] shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('ru')}
                aria-pressed={lang === 'ru'}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'ru'
                    ? 'bg-[#D4AF37] text-[#090B10]'
                    : 'text-[#B8C0CC] hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#D4AF37] text-[#090B10]'
                    : 'text-[#B8C0CC] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenTestDrive()}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C65C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
            >
              {t.nav.bookTestDrive}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 p-4 rounded-2xl glass-nav shadow-2xl animate-modal-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 text-sm font-medium text-[#D6DBE3] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTestDrive();
                }}
                className="mt-2 w-full py-3 rounded-lg text-sm font-semibold bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] transition-colors cursor-pointer"
              >
                {t.nav.bookTestDrive}
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
