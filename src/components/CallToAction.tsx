import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function CallToAction() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/kz5.jpg"
          alt="KZN Gym Center — fitness motivation"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-kzn-black via-kzn-black/85 to-kzn-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-kzn-black/60 via-transparent to-kzn-black/60" />
      </div>

      {/* Red accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-kzn-red/10 blur-3xl rounded-full pointer-events-none" />

      {/* Geometric accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-kzn-red/40 rounded-tl-xl pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-kzn-red/40 rounded-br-xl pointer-events-none" />
      <div className="absolute top-1/2 right-16 -translate-y-1/2 w-px h-32 bg-gradient-to-b from-transparent via-kzn-red/40 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`flex flex-col items-center gap-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3">
            <span className="w-12 h-[2px] bg-kzn-red" />
            <span className="section-label tracking-[0.3em]">Start Today</span>
            <span className="w-12 h-[2px] bg-kzn-red" />
          </div>

          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-8xl xl:text-9xl leading-none tracking-wide text-white">
            Your Fitness Journey
            <br />
            <span className="text-kzn-red">Starts Here!</span>
          </h2>

          <p className="font-inter text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
            Join the KZN Gym Center community and take the first step towards a stronger, healthier and happier you. No excuses — just results.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <button
              onClick={() => document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary flex items-center gap-2 text-base px-10 py-4"
            >
              Become a Member Today
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline text-base px-10 py-4"
            >
              Contact Us
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            {['No lock-in contracts', 'Free fitness assessment', 'Cancel anytime'].map(item => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-kzn-red" />
                <span className="font-inter text-sm text-white/60">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
