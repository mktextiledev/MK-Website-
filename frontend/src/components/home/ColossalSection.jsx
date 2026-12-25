import React, { useState, useEffect, useCallback } from 'react';

const SLIDES = [
  { image: '/images/carousel-2.jpg', alt: 'MK Textiles wholesale garments' },
  { image: '/images/carousel-3.webp', alt: 'MK Textiles chef uniforms' },
  { image: '/images/carousel-caps-collection.png', alt: 'MK Textiles caps collection', objectPosition: 'object-center' },
  { image: '/images/carousel-school.png', alt: 'MK Textiles school uniform collection', objectPosition: 'object-[center_32%]' },
];

const INTERVAL = 4000;

export function ColossalSection() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (animating || index === current) return;
      setPrev(current);
      setCurrent(index);
      setAnimating(true);
    },
    [animating, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

  useEffect(() => {
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [next]);

  const handleTransitionEnd = () => setAnimating(false);

  return (
    <section
      className="relative w-full overflow-hidden bg-black"
      style={{ height: 'clamp(220px, 42vw, 580px)' }}
    >
      {SLIDES.map((slide, idx) => {
        const isActive = idx === current;
        const isPrev = idx === prev;

        return (
          <div
            key={slide.image}
            onTransitionEnd={isActive ? handleTransitionEnd : undefined}
            className="absolute inset-0"
            style={{
              transition: 'opacity 900ms cubic-bezier(0.4,0,0.2,1), transform 900ms cubic-bezier(0.4,0,0.2,1)',
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1)' : isPrev ? 'scale(1.04)' : 'scale(1.04)',
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
              pointerEvents: isActive ? 'auto' : 'none',
            }}
          >
            {/* object-top keeps subjects (people/garments) visible on mobile crop */}
            <img
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`h-full w-full object-cover ${slide.objectPosition || 'object-top'}`}
            />
          </div>
        );
      })}

      {/* Dot indicators — bottom-center, clearly visible on all sizes */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${idx === current
              ? 'w-6 sm:w-7 bg-white'
              : 'w-1.5 sm:w-2 bg-white/50 hover:bg-white/80'
              }`}
          />
        ))}
      </div>
    </section>
  );
}
