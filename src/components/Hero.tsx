import { ArrowRight, Play, Dumbbell, Users, Award, Target } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const stats = [
  { value: '500+', label: 'Active Members' },
  { value: '15+', label: 'Expert Trainers' },
  { value: '6+', label: 'Programs' },
  { value: '5★', label: 'Member Rating' },
];

const featureStrip = [
  { icon: Dumbbell, label: 'Modern Equipment & Facilities' },
  { icon: Award,    label: 'Certified Trainers' },
  { icon: Target,   label: 'Health & Wellness Programs' },
  { icon: Users,    label: 'Goal-Oriented Training' },
];

export default function Hero() {
  const { ref, inView } = useInView(0.1);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative min-h-screen flex flex-col overflow-hidden bg-kzn-black"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-kzn-red/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-kzn-red/8 via-transparent to-transparent pointer-events-none" />
      {/* Decorative circles */}
      <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full bg-kzn-red/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full bg-kzn-red/8 blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col">
        <div className="flex-1 grid lg:grid-cols-2 gap-8 items-center pt-28 pb-8 lg:pt-32 lg:pb-12">

          {/* LEFT — Content */}
          <div className={`flex flex-col gap-6 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>

            {/* Badge */}
            <div className="flex items-center gap-2 w-fit">
              <span className="w-8 h-[2px] bg-kzn-red" />
              <span className="font-montserrat text-xs font-700 tracking-[0.3em] text-kzn-red uppercase">
                Stronger • Fitter • Healthier
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-1">
              <h1 className="font-bebas text-6xl sm:text-7xl xl:text-8xl leading-none tracking-wide text-white">
                KZN GYM
              </h1>
              <h1 className="font-bebas text-6xl sm:text-7xl xl:text-8xl leading-none tracking-wide text-kzn-red">
                CENTER
              </h1>
            </div>

            {/* Sub heading */}
            <h2 className="font-bebas text-2xl sm:text-3xl xl:text-4xl tracking-widest text-white/70 leading-tight">
              Your Ultimate Fitness Destination.
            </h2>

            {/* Description */}
            <p className="font-inter text-base sm:text-lg text-kzn-muted leading-relaxed max-w-lg">
              Train with purpose, achieve your goals, and unlock a healthier, stronger you at KZN Gym Center. World-class facilities, expert trainers, and a community that elevates you.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => scrollTo('membership')}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                Get Started
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => scrollTo('programs')}
                className="flex items-center gap-3 font-montserrat font-600 text-sm text-white hover:text-kzn-red transition-colors group focus:outline-none"
              >
                <span className="w-10 h-10 rounded-full bg-white/10 border border-white/20 group-hover:bg-kzn-red group-hover:border-kzn-red flex items-center justify-center transition-all duration-300">
                  <Play size={14} className="ml-0.5" fill="currentColor" />
                </span>
                Explore Programs
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-white/[0.08]">
              {stats.map(s => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-bebas text-3xl text-kzn-red leading-none">{s.value}</span>
                  <span className="font-inter text-xs text-kzn-muted mt-0.5">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Hero Image */}
          <div className={`relative flex items-center justify-center transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {/* Geometric decorations */}
            <div className="absolute -top-8 -right-4 w-72 h-72 rounded-full border border-kzn-red/20 pointer-events-none" />
            <div className="absolute -top-4 -right-0 w-48 h-48 rounded-full border border-kzn-red/10 pointer-events-none" />
            <div className="absolute bottom-4 -left-8 w-32 h-32 rounded-full bg-kzn-red/15 blur-xl pointer-events-none" />
            {/* Red diagonal accent bar */}
            <div className="absolute top-1/4 -left-4 w-2 h-48 bg-gradient-to-b from-kzn-red to-transparent rounded-full pointer-events-none" />

            {/* Main image container */}
            <div className="relative w-full max-w-sm lg:max-w-none mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
                style={{ background: 'linear-gradient(135deg, #1a0000 0%, #0a0000 100%)' }}
              >
                {/* Red glow overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-kzn-red/30 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-kzn-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src="/kz1.jpg"
                  alt="KZN Gym Center — elite fitness training"
                  className="w-full h-[420px] lg:h-[520px] object-cover object-center"
                  loading="eager"
                />
              </div>

              {/* Floating member card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-kzn-card/95 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['/kz10.jpg', '/kz12.jpg', '/kz14.jpg'].map((src, i) => (
                      <img key={i} src={src} alt="Member" className="w-8 h-8 rounded-full object-cover border-2 border-kzn-black" />
                    ))}
                    <div className="w-8 h-8 rounded-full bg-kzn-red border-2 border-kzn-black flex items-center justify-center">
                      <span className="font-montserrat text-[9px] font-700 text-white">+4</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-montserrat text-sm font-700 text-white">500+ Members</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {[1,2,3,4,5].map(s => (
                        <span key={s} className="text-kzn-red text-xs">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-kzn-red rounded-2xl p-4 shadow-[0_8px_32px_rgba(255,16,29,0.4)]">
                <p className="font-bebas text-3xl text-white leading-none">25K+</p>
                <p className="font-inter text-xs text-white/90 mt-1 leading-tight">Sessions<br/>Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Strip */}
        <div className={`pb-8 transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {featureStrip.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-kzn-card/60 backdrop-blur-sm border border-white/[0.08] rounded-xl px-4 py-3 hover:border-kzn-red/30 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-kzn-red/15 flex items-center justify-center shrink-0 group-hover:bg-kzn-red/25 transition-colors">
                  <Icon size={16} className="text-kzn-red" />
                </div>
                <span className="font-montserrat text-xs font-600 text-white/80 leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
