import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BookingEnquirySection } from './components/BookingEnquirySection';
import { AboutAndVehicleSection } from './components/AboutAndVehicleSection';
import { Vehicle360Viewer } from './components/Vehicle360Viewer';
import { ServicesAndPricingSection } from './components/ServicesAndPricingSection';
import {
  GallerySection,
  PhotoLightbox,
} from './components/GalleryAndLightbox';
import { ProcessContactFooter } from './components/ProcessContactFooter';
import { SITE_CONTENT } from './data/content';
import { GALLERY_PHOTOS, type GalleryPhoto } from './data/gallery';
import type { Language } from './utils/booking';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'dk-travels-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light'
      ? 'light'
      : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lightboxList, setLightboxList] =
    useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or privacy mode restrictions
    }
  }, [theme]);

  const content = SITE_CONTENT[lang];

  const handleSelectPhoto = (photo: GalleryPhoto, list: GalleryPhoto[]) => {
    const idx = list.findIndex((item) => item.id === photo.id);
    setLightboxList(list);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dk-bg text-dk-text transition-colors duration-250">
      <Navbar
        lang={lang}
        theme={theme}
        content={content}
        onLanguageChange={setLang}
        onThemeChange={setTheme}
      />

      <main className="flex-1">
        <HeroSection theme={theme} content={content} />
        <BookingEnquirySection lang={lang} content={content} />
        <AboutAndVehicleSection
          lang={lang}
          content={content}
          onSelectPhoto={(photo) => handleSelectPhoto(photo, GALLERY_PHOTOS)}
        />
        <Vehicle360Viewer content={content} />
        <ServicesAndPricingSection content={content} />
        <GallerySection
          lang={lang}
          content={content}
          onSelectPhoto={handleSelectPhoto}
        />
        <ProcessContactFooter theme={theme} content={content} />
      </main>

      <PhotoLightbox
        photos={lightboxList}
        activeIndex={activePhotoIndex}
        lang={lang}
        content={content}
        onClose={() => setActivePhotoIndex(null)}
        onNavigate={(nextIdx) => setActivePhotoIndex(nextIdx)}
      />
    </div>
  );
}
