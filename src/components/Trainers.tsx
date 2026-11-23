import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { trainers } from '../data/trainers';

export default function Trainers() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="trainers"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Meet Our Experts</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Train With <span className="text-kzn-red">The Best.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-2xl mx-auto">
            Our team of certified fitness professionals brings expertise, passion and dedication to every session.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <div
              key={trainer.id}
              className={`group relative card-dark overflow-hidden transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-kzn-card via-kzn-card/30 to-transparent z-10 pointer-events-none" />
                <img
                  src={trainer.image}
                  alt={`${trainer.name} — KZN Gym Trainer`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Experience badge */}
                <div className="absolute top-3 right-3 z-20 bg-kzn-red rounded-full px-3 py-1">
                  <span className="font-montserrat text-[10px] font-700 text-white">{trainer.experience}</span>
                </div>
                {/* Social overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-kzn-black/40">
                  {trainer.social.instagram && (
                    <a
                      href={trainer.social.instagram}
                      aria-label={`${trainer.name} on Instagram`}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all duration-200"
                    >
                      <Instagram size={15} className="text-white" />
                    </a>
                  )}
                  {trainer.social.facebook && (
                    <a
                      href={trainer.social.facebook}
                      aria-label={`${trainer.name} on Facebook`}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all duration-200"
                    >
                      <Facebook size={15} className="text-white" />
                    </a>
                  )}
                  {trainer.social.twitter && (
                    <a
                      href={trainer.social.twitter}
                      aria-label={`${trainer.name} on Twitter`}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all duration-200"
                    >
                      <Twitter size={15} className="text-white" />
                    </a>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bebas text-2xl tracking-wide text-white leading-none">{trainer.name}</h3>
                <p className="font-montserrat text-xs font-600 text-kzn-red mt-1 tracking-wide uppercase">{trainer.specialty}</p>
                <p className="font-inter text-sm text-kzn-muted mt-3 leading-relaxed line-clamp-3">{trainer.bio}</p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-kzn-red to-transparent group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
