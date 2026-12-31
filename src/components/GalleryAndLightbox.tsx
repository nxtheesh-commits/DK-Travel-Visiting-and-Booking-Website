import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/gallery';
import type { SiteContent } from '../data/content';
import type { Language } from '../utils/booking';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  lang: Language;
  content: SiteContent;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  lang,
  content,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const activePhoto = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title[lang]}
      className="fixed inset-0 z-50 flex flex-col justify-between dk-lightbox-surface p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 text-dk-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-sm font-semibold tabular-nums text-dk-coral-text">
          {activeIndex + 1} / {photos.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.gallery.closeLightbox}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-dk-border-strong bg-dk-surface text-dk-text transition-colors hover:border-dk-coral hover:text-dk-coral-text cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + photos.length) % photos.length)
            }
            aria-label={content.gallery.prevPhoto}
            className="absolute left-2 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-dk-coral/40 bg-dk-bg/90 text-dk-text transition-colors hover:bg-dk-coral hover:text-dk-on-coral cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <img
          src={activePhoto.src}
          alt={activePhoto.alt}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain border border-dk-coral/35 dk-coral-glow"
        />

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label={content.gallery.nextPhoto}
            className="absolute right-2 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-dk-coral/40 bg-dk-bg/90 text-dk-text transition-colors hover:bg-dk-coral hover:text-dk-on-coral cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <div
        className="mx-auto max-w-3xl text-center text-dk-text"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-base sm:text-lg font-bold dk-coral-text-glow-subtle">
          {activePhoto.title[lang]}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-dk-muted leading-relaxed">
          {activePhoto.caption[lang]}
        </p>
      </div>
    </div>
  );
}
