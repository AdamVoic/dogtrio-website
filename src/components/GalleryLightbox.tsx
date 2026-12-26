import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/gallery';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null;
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null) return null;
  const currentItem = items[currentIndex];
  if (!currentItem) return null;

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % items.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galerijos nuotraukų peržiūra"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#111B23]/95 p-4 text-[#F8F5EF] backdrop-blur-sm sm:p-6"
    >
      {/* Top toolbar */}
      <div className="flex w-full max-w-6xl items-center justify-between">
        <span className="text-[0.8125rem] tracking-[0.12em] text-[#E7DCCB] tabular-nums">
          {currentIndex + 1} / {items.length}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti peržiūrą"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E7DCCB]/25 text-[#F8F5EF] transition-colors hover:bg-[#F8F5EF]/10"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Main image stage */}
      <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center gap-4 py-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ankstesnė nuotrauka"
          className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-[#E7DCCB]/25 text-[#F8F5EF] transition-colors hover:border-[#B99B69] hover:text-[#B99B69] sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="flex max-h-[75vh] w-full flex-1 items-center justify-center overflow-hidden">
          <img
            key={currentItem.id}
            src={currentItem.src}
            alt={currentItem.alt}
            referrerPolicy="no-referrer"
            className="editorial-fade-in max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Kita nuotrauka"
          className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-[#E7DCCB]/25 text-[#F8F5EF] transition-colors hover:border-[#B99B69] hover:text-[#B99B69] sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom controls & optional caption */}
      <div className="flex w-full max-w-6xl flex-col items-center gap-3">
        {!currentItem.isIllustrative && currentItem.realWorkCaption ? (
          <p className="text-center text-[0.875rem] italic text-[#E7DCCB]">
            {currentItem.realWorkCaption}
          </p>
        ) : (
          <p className="text-center text-[0.75rem] text-[#E7DCCB]/65">
            Iliustracinė nuotrauka
          </p>
        )}

        <div className="flex items-center gap-4 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Ankstesnė nuotrauka"
            className="inline-flex h-11 w-14 cursor-pointer items-center justify-center border border-[#E7DCCB]/30 text-[#F8F5EF]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Kita nuotrauka"
            className="inline-flex h-11 w-14 cursor-pointer items-center justify-center border border-[#E7DCCB]/30 text-[#F8F5EF]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
