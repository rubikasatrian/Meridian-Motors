import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Maximize2,
  X,
} from 'lucide-react';
import { GALLERY_IMAGES } from '../data/showroomData';

interface EditorialGalleryProps {
  onInquireVehicle: (vehicleName: string) => void;
}

export function EditorialGallery({ onInquireVehicle }: EditorialGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 bg-[#090B10] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.06em] mb-3">
              Editorial Stills &amp; Campaign Archive
            </p>
            <h2
              className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.1]"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)',
                textWrap: 'balance',
              }}
            >
              Showroom gallery &amp; featured plates
            </h2>
          </div>
          <p className="text-sm text-[#A9B2C0] max-w-sm leading-relaxed">
            High-resolution campaign stills from the latest Meridian showcase. Select any frame to inspect full-screen detail.
          </p>
        </div>

        {/* 3-Column Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, idx) => {
            const imgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className="reveal group glass-panel rounded-2xl overflow-hidden border border-white/[0.1] hover:border-[#D4AF37]/45 transition-all duration-300 flex flex-col"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.title} full screen`}
                  className="specular-card relative aspect-[4/3] w-full bg-[#06080C] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {!imgFailed ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#141923] to-[#090B10] text-[#8D96A5]">
                      <ImageOff className="w-7 h-7 text-[#D4AF37]/50" />
                      <span className="text-xs">Image unavailable</span>
                    </div>
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090B10]/70 via-transparent to-[#090B10]/25 pointer-events-none"
                    aria-hidden="true"
                  />

                  <span className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#090B10]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/85 group-hover:text-[#E5C65C] group-hover:border-[#D4AF37]/50 transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9099A8] mb-2">
                      <span className="font-mono-tabular text-[#D4AF37]">
                        {item.indexLabel}
                      </span>
                      <span className="text-white/25" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#B8C0CC] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="text-xs font-medium text-[#D6DBE3] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      View Full Frame
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquireVehicle(item.vehicleInterest)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C65C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
          className="fixed inset-0 z-[85] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          <div className="relative w-full max-w-5xl rounded-2xl bg-[#0C0F16] border border-white/[0.12] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)] animate-modal-in">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5 text-xs min-w-0">
                <span className="font-mono-tabular text-[#D4AF37] shrink-0">
                  {activeIndex + 1} / {GALLERY_IMAGES.length}
                </span>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-white font-medium truncate">
                  {activeItem.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
                className="p-2 rounded-lg text-[#9BA4B3] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Full-Resolution Frame */}
            <div className="relative bg-[#06080C] flex items-center justify-center min-h-[300px] max-h-[70vh]">
              {!failedImages[activeItem.id] ? (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="py-24 flex flex-col items-center gap-2 text-[#8D96A5]">
                  <ImageOff className="w-8 h-8 text-[#D4AF37]/50" />
                  <span className="text-sm">Unable to load this image frame</span>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#090B10]/75 hover:bg-[#090B10] border border-white/15 hover:border-[#D4AF37]/50 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_IMAGES.length)
                }
                aria-label="Next image"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#090B10]/75 hover:bg-[#090B10] border border-white/15 hover:border-[#D4AF37]/50 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption & Action */}
            <div className="px-5 py-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#B8C0CC] max-w-2xl">
                {activeItem.caption}
              </p>
              <button
                type="button"
                onClick={() => {
                  const vehicle = activeItem.vehicleInterest;
                  setActiveIndex(null);
                  onInquireVehicle(vehicle);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book VIP Test Drive
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
