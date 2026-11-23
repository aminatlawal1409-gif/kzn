import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  const { ref, inView } = useInView(0.1);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(c => (c + dir + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 200);
  }, [isAnimating]);

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000);
    return () => clearInterval(timer);
  }, [go]);

  const t = testimonials[current];

  return (
    <section
      className="relative py-20 lg:py-32 bg-kzn-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Testimonials</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            What Our <span className="text-kzn-red">Members Say.</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className={`transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative bg-kzn-card border border-white/[0.08] rounded-3xl p-8 sm:p-12">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote size={80} className="text-kzn-red" fill="currentColor" />
            </div>

            <div className={`transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(s => (
                  <span key={s} className={`text-xl ${s <= t.rating ? 'text-kzn-red' : 'text-white/20'}`}>★</span>
                ))}
              </div>

              {/* Text */}
              <blockquote className="font-inter text-lg sm:text-xl text-white/90 leading-relaxed mb-8 italic">
                "{t.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-kzn-red/50"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-kzn-red rounded-full flex items-center justify-center">
                    <span className="text-white text-[8px]">✓</span>
                  </div>
                </div>
                <div>
                  <p className="font-montserrat font-700 text-white">{t.name}</p>
                  <p className="font-inter text-sm text-kzn-red">{t.role}</p>
                  <p className="font-inter text-xs text-kzn-muted mt-0.5">{t.duration}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { if (!isAnimating) { setIsAnimating(true); setTimeout(() => { setCurrent(i); setIsAnimating(false); }, 200); } }}
                  className={`rounded-full transition-all duration-300 focus:outline-none ${
                    i === current ? 'w-8 h-2 bg-kzn-red' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={() => go(-1)}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-kzn-red hover:bg-kzn-red/10 transition-all focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} className="text-white" />
              </button>
              <button
                onClick={() => go(1)}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-kzn-red hover:bg-kzn-red/10 transition-all focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
