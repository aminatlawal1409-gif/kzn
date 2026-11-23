import { type LucideProps, Dumbbell, Heart, TrendingDown, Trophy, User, Users, ArrowRight } from 'lucide-react';
import { type ForwardRefExoticComponent, type RefAttributes } from 'react';
import { useInView } from '../hooks/useInView';
import { programs } from '../data/programs';

type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>>;

const iconMap: Record<string, LucideIcon> = {
  Dumbbell, Heart, TrendingDown, Trophy, User, Users,
};

export default function Programs() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="programs"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Our Programs</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Fitness Programs <span className="text-kzn-red">Tailored For You.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-2xl mx-auto">
            From strength and conditioning to cardio and group classes — every programme is designed to deliver real results for every fitness level.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((prog, i) => {
            const Icon = iconMap[prog.icon] || Dumbbell;
            return (
              <div
                key={prog.id}
                className={`card-dark group relative overflow-hidden transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-kzn-card via-kzn-card/20 to-transparent z-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-kzn-red/0 group-hover:bg-kzn-red/10 transition-colors duration-500 z-10 pointer-events-none" />
                  <img
                    src={prog.image}
                    alt={`KZN Gym — ${prog.title}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Tag */}
                  <div className="absolute top-3 left-3 z-20 bg-kzn-red/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="font-montserrat text-[10px] font-700 text-white tracking-wider uppercase">{prog.tag}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-kzn-red/15 flex items-center justify-center group-hover:bg-kzn-red/25 transition-colors">
                      <Icon size={18} className="text-kzn-red" />
                    </div>
                    <h3 className="font-bebas text-2xl tracking-wide text-white leading-none">{prog.title}</h3>
                  </div>
                  <p className="font-inter text-sm text-kzn-muted leading-relaxed">{prog.description}</p>
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-2 font-montserrat text-sm font-600 text-kzn-red hover:text-white transition-colors mt-1 group/btn focus:outline-none"
                  >
                    Learn More
                    <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>

                {/* Bottom red accent line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-kzn-red to-kzn-red-dark group-hover:w-full transition-all duration-500 rounded-b-2xl" />
              </div>
            );
          })}
        </div>

        {/* CTA row */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2"
          >
            Enquire About Programs
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
