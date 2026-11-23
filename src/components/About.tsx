import { CheckCircle, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const benefits = [
  { title: 'Expert Guidance',       desc: 'SACA-certified trainers who build programmes specifically around your goals.' },
  { title: 'Personalised Training', desc: 'No cookie-cutter plans — your body, your goals, your programme.' },
  { title: 'Supportive Community',  desc: 'A member community that motivates, encourages and celebrates your progress.' },
  { title: 'Flexible Membership',   desc: 'Month-to-month plans with no lock-in contracts or hidden fees.' },
];

export default function About() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-kzn-red/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <div className={`text-center mb-4 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">About KZN Gym Center</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT — Image */}
          <div className={`relative transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Accent elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-kzn-red/50 rounded-tl-2xl pointer-events-none z-10" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-kzn-red/50 rounded-br-2xl pointer-events-none z-10" />

            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-kzn-black/50 via-transparent to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-kzn-red/10 to-transparent z-10 pointer-events-none" />
              <img
                src="/kz2.jpg"
                alt="KZN Gym Center — modern gym interior"
                className="w-full h-[420px] lg:h-[520px] object-cover object-center"
                loading="lazy"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 z-20 bg-kzn-black/90 backdrop-blur-sm border border-kzn-red/30 rounded-xl px-5 py-3">
              <p className="font-bebas text-3xl text-kzn-red leading-none">12+</p>
              <p className="font-inter text-xs text-white/70 mt-0.5">Years of Excellence</p>
            </div>
          </div>

          {/* RIGHT — Content */}
          <div className={`flex flex-col gap-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>

            <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white">
              More Than a Gym —<br />
              <span className="text-kzn-red">A Fitness Community.</span>
            </h2>

            <p className="font-inter text-base text-kzn-muted leading-relaxed">
              At KZN Gym Center, we believe in the power of fitness to transform lives. Our modern facilities, professional trainers, and personalised training programmes help individuals achieve their fitness goals — whether you're just starting out or pushing for elite performance.
            </p>

            <p className="font-inter text-base text-kzn-muted leading-relaxed">
              We are more than a gym — we are a movement. A space where discipline meets community, and where every member is supported on their unique fitness journey.
            </p>

            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 py-2">
              {benefits.map(b => (
                <div key={b.title} className="flex gap-3 group">
                  <CheckCircle size={20} className="text-kzn-red shrink-0 mt-0.5" />
                  <div>
                    <p className="font-montserrat text-sm font-700 text-white">{b.title}</p>
                    <p className="font-inter text-xs text-kzn-muted mt-1 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                Learn More
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline text-sm"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
