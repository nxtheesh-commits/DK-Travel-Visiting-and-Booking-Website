import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/gallery';
import type { SiteContent } from '../data/content';
import type { Language } from '../utils/booking';
import type { ThemeMode } from '../App';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  content: SiteContent;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeMode) => void;
}

export function Navbar({
  lang,
  theme,
  content,
  onLanguageChange,
  onThemeChange,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { href: '#home', label: content.nav.home },
    { href: '#about', label: content.nav.about },
    { href: '#vehicle', label: content.nav.vehicle },
    { href: '#services', label: content.nav.services },
    { href: '#pricing', label: content.nav.pricing },
    { href: '#gallery', label: content.nav.gallery },
    { href: '#contact', label: content.nav.contact },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'dk-header-scrolled backdrop-blur-md border-b border-dk-coral/25 shadow-[0_8px_28px_-12px_rgba(255,107,91,0.18)]'
          : 'bg-dk-bg border-b border-dk-border'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[72px] max-w-[1380px] items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dk-coral rounded"
          aria-label="DK Travels Home"
        >
          <img
            src={BRAND_ASSETS.logoWordmarkCompact}
            alt="DK Travels"
            referrerPolicy="no-referrer"
            className="block sm:hidden h-[22px] w-auto max-w-[126px] object-contain"
          />
          <img
            src={
              theme === 'dark'
                ? BRAND_ASSETS.logoBannerDark
                : BRAND_ASSETS.logoBannerTransparent
            }
            alt="DK Travels"
            referrerPolicy="no-referrer"
            className="hidden sm:block h-7 xl:h-8 w-auto max-w-[215px] xl:max-w-[260px] object-contain"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 min-w-0"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[13px] xl:text-sm font-medium text-dk-text/85 transition-colors duration-150 hover:text-dk-coral-text py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dk-coral rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={content.nav.themeSwitcher}
            className="flex items-center rounded-lg bg-dk-bg-alt/90 p-0.5 border border-dk-border-strong"
          >
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              aria-label={content.nav.lightTheme}
              title={content.nav.lightTheme}
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150 cursor-pointer ${
                theme === 'light'
                  ? 'bg-dk-coral text-dk-on-coral'
                  : 'text-dk-text/75 hover:text-dk-text'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              aria-label={content.nav.darkTheme}
              title={content.nav.darkTheme}
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-dk-coral text-dk-on-coral'
                  : 'text-dk-text/75 hover:text-dk-text'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg bg-dk-bg-alt/90 p-0.5 border border-dk-border-strong"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`whitespace-nowrap shrink-0 rounded-md px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                lang === 'en'
                  ? 'bg-dk-text text-dk-bg'
                  : 'text-dk-text/75 hover:text-dk-text'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              aria-pressed={lang === 'ta'}
              className={`whitespace-nowrap shrink-0 rounded-md px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                lang === 'ta'
                  ? 'bg-dk-text text-dk-bg'
                  : 'text-dk-text/75 hover:text-dk-text'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#booking"
            className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-lg bg-dk-coral px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold text-dk-on-coral transition-all duration-150 hover:bg-dk-coral-hover dk-coral-btn-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral"
          >
            {content.nav.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
            className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-dk-border-strong text-dk-text transition-colors hover:bg-dk-surface hover:border-dk-coral/50 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-dk-coral/25 bg-dk-bg-alt px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-dk-text/90 transition-colors hover:bg-dk-surface hover:text-dk-coral-text"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={handleLinkClick}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-dk-coral px-4 py-3 text-sm font-bold text-dk-on-coral transition-all hover:bg-dk-coral-hover dk-coral-btn-glow"
            >
              {content.nav.bookCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
