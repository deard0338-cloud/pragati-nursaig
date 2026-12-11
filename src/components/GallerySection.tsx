import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/fallbackContent';
import { OptimizedImage } from './OptimizedImage';

interface GallerySectionProps {
  limit?: number;
}

export function GallerySection({ limit }: GallerySectionProps) {
  const items = limit ? GALLERY_ITEMS.slice(0, limit) : GALLERY_ITEMS;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveIndex(null);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Fallback light dismiss if closedby="any" isn't supported by older Safari
  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="group relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col"
          >
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-[#3159A5]"
              aria-label={`Open image: ${item.title}`}
            >
              <OptimizedImage
                src={item.src}
                alt={item.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                loading="lazy"
                width={640}
                height={480}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#233E70]/90 text-white text-[11px] font-semibold">
                {item.category}
              </span>
              <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-white/90 text-[#233E70] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-sm">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-4 flex-1 flex flex-col justify-between">
              <p className="font-bold text-sm text-[#233E70]">{item.title}</p>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native <dialog> Modal Lightbox (no manual role="dialog" or aria-modal needed) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setActiveIndex(null)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutside(e)) {
            closeLightbox();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto w-[min(94vw,56rem)] max-h-[92vh] rounded-2xl bg-slate-950 text-white p-0 border border-slate-700 shadow-2xl overflow-hidden"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F15A0A]">
                  {activeItem.category}
                </span>
                <h1 id="lightbox-title" className="text-base sm:text-lg font-bold text-white">
                  {activeItem.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close image preview"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[65vh]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[65vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#F15A0A] text-white transition-colors min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#F15A0A] text-white transition-colors min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-3.5 bg-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <p>{activeItem.caption}</p>
              <span className="font-mono text-slate-400 shrink-0">
                {(activeIndex ?? 0) + 1} / {items.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
