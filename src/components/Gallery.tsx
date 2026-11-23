import { useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { galleryImages } from '../data/gallery';

export default function Gallery() {
  const { ref, inView } = useInView(0.05);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prev = useCallback(() => {
    setLightboxIndex(i => (i === null ? 0 : (i - 1 + galleryImages.length) % galleryImages.length));
  }, []);

  const next = useCallback(() => {
    setLightboxIndex(i => (i === null ? 0 : (i + 1) % galleryImages.length));
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  }, [closeLightbox, prev, next]);

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Gallery</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Experience The <span className="text-kzn-red">KZN Fitness Environment.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-2xl mx-auto">
            Take a look inside our world-class facilities, training floors and community spaces.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryImages.map((img, i) => (
            <div
              key={img.id}
              className={`relative group overflow-hidden rounded-xl cursor-pointer break-inside-avoid transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              aria-label={`View image: ${img.alt}`}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(i); }}
            >
              <div className="absolute inset-0 bg-kzn-black/0 group-hover:bg-kzn-black/40 transition-colors duration-300 z-10 pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <ZoomIn size={18} className="text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                <span className="font-montserrat text-xs font-600 text-white/90">{img.category}</span>
              </div>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ aspectRatio: img.span === 'tall' ? '3/4' : img.span === 'wide' ? '4/3' : '1/1' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          tabIndex={0}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all focus:outline-none focus:ring-2 focus:ring-kzn-red"
            aria-label="Close lightbox"
          >
            <X size={18} className="text-white" />
          </button>

          {/* Prev */}
          <button
            onClick={e => { e.stopPropagation(); prev(); }}
            className="absolute left-4 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all focus:outline-none focus:ring-2 focus:ring-kzn-red"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="w-full h-full object-contain rounded-xl max-h-[85vh]"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
              <p className="font-inter text-sm text-white/80">{galleryImages[lightboxIndex].alt}</p>
              <p className="font-montserrat text-xs text-kzn-red mt-1">
                {lightboxIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={e => { e.stopPropagation(); next(); }}
            className="absolute right-4 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all focus:outline-none focus:ring-2 focus:ring-kzn-red"
            aria-label="Next image"
          >
            <ChevronRight size={20} className="text-white" />
          </button>
        </div>
      )}
    </section>
  );
}
