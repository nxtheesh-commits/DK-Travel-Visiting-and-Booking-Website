import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/gallery';
import type { SiteContent } from '../data/content';
import type { Language } from '../utils/booking';

interface GallerySectionProps {
  lang: Language;
  content: SiteContent;
  onSelectPhoto: (photo: GalleryPhoto, list: GalleryPhoto[]) => void;
}

export function GallerySection({
  lang,
  content,
  onSelectPhoto,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const filterOptions: { key: GalleryCategory; label: string }[] = [
    { key: 'all', label: content.gallery.filters.all },
    { key: 'exterior', label: content.gallery.filters.exterior },
    { key: 'interior', label: content.gallery.filters.interior },
    { key: 'night', label: content.gallery.filters.night },
  ];

  return (
    <section
      id="gallery"
      className="relative bg-dk-bg py-16 sm:py-20 lg:py-24 border-b border-dk-border overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-8%] h-[420px] w-[420px] rounded-full bg-dk-coral/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
              {content.gallery.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
              {content.gallery.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
              {content.gallery.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter gallery photos"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-dk-bg-alt border border-dk-border p-1"
            >
              {filterOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === option.key}
                  onClick={() => setFilter(option.key)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    filter === option.key
                      ? 'bg-dk-coral text-dk-on-coral font-bold shadow-[0_0_16px_-4px_rgba(255,107,91,0.5)]'
                      : 'text-dk-text/80 hover:text-dk-text hover:bg-dk-surface-elevated'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-dk-muted tabular-nums whitespace-nowrap">
              {filteredPhotos.length} {content.gallery.photoCountLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhotos.map((photo, index) => {
            const isHeroTile = filter === 'all' && index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo, filteredPhotos)}
                className={`group relative overflow-hidden rounded-xl border border-dk-coral/25 bg-dk-bg-alt text-left cursor-pointer dk-coral-glow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral ${
                  isHeroTile ? 'sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto min-h-[280px] dk-coral-glow-soft' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F192E]/92 via-[#0F192E]/42 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#F4EDED]">
                      {photo.title[lang]}
                    </p>
                        <p className="mt-0.5 text-xs text-[#C9C0C0] line-clamp-1">
                      {photo.caption[lang]}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14213D]/70 border border-[#FF6B5B]/35 text-[#F4EDED] backdrop-blur-sm transition-colors group-hover:bg-[#FF6B5B] group-hover:text-[#14213D]">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
