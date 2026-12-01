import { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

// Arrows fade in on hover or keyboard focus. On touch screens the strip is
// swiped instead, so the arrows ignore taps (they would otherwise steal taps
// meant for the card link) but stay reachable by keyboard and screen reader.
const arrowClass =
  'absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink shadow-raised opacity-0 transition-opacity duration-120 ease-out pointer-coarse:pointer-events-none group-hover/strip:opacity-100 group-focus-within/strip:opacity-100';

function ImageStrip({ images, alt, className = '' }) {
  const stripRef = useRef(null);

  if (images.length === 0) return null;

  // The strip may sit inside a <Link>, so keep arrow clicks from navigating
  const scroll = (e, direction) => {
    e.preventDefault();
    e.stopPropagation();
    const strip = stripRef.current;
    strip.scrollBy({ left: direction * strip.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className={`group/strip relative w-full overflow-hidden rounded-md bg-photo ${className}`}>
      <div
        ref={stripRef}
        className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-none"
      >
        {images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`${alt} ${index + 1}`}
            className="w-full h-full object-contain p-3 shrink-0 snap-center"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => scroll(e, -1)}
            className={`${arrowClass} left-2`}
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => scroll(e, 1)}
            className={`${arrowClass} right-2`}
          >
            <ChevronRightIcon />
          </button>
        </>
      )}
    </div>
  );
}

export default ImageStrip;
