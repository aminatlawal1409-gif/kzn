import { CheckCircle, Zap } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { membershipPlans } from '../data/membership';

export default function Membership() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      id="membership"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Membership</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Choose Your <span className="text-kzn-red">Fitness Journey.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-2xl mx-auto">
            Flexible plans built for every goal and budget. No lock-in contracts. Cancel anytime.
          </p>
          <p className="font-inter text-xs text-kzn-muted/60 mt-2 italic">
            * Prices shown are indicative. Contact us for current promotional pricing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {membershipPlans.map((plan, i) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border transition-all duration-700 overflow-hidden ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-kzn-red/20 to-kzn-card border-kzn-red/60 shadow-[0_0_60px_rgba(255,16,29,0.2)] scale-100 md:scale-105'
                  : 'bg-kzn-card border-white/[0.08] hover:border-kzn-red/30 hover:shadow-[0_8px_32px_rgba(255,16,29,0.1)]'
              } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-4 py-1.5 rounded-full font-montserrat text-xs font-700 ${
                  plan.highlighted ? 'bg-kzn-red text-white shadow-[0_0_20px_rgba(255,16,29,0.5)]' : 'bg-kzn-card border border-white/20 text-white/70'
                }`}>
                  {plan.badge}
                </div>
              )}

              {/* Top glow for highlighted */}
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-kzn-red to-transparent" />
              )}

              <div className="p-7 flex flex-col flex-1 gap-5 mt-3">
                {/* Plan header */}
                <div>
                  {plan.highlighted && (
                    <div className="flex items-center gap-1 mb-3">
                      <Zap size={14} className="text-kzn-red" fill="currentColor" />
                      <span className="font-montserrat text-xs font-700 text-kzn-red tracking-widest uppercase">Best Value</span>
                    </div>
                  )}
                  <h3 className="font-bebas text-3xl tracking-widest text-white">{plan.name}</h3>
                  <p className="font-inter text-sm text-kzn-muted mt-2 leading-relaxed">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="flex items-end gap-2">
                  <span className={`font-bebas text-5xl leading-none ${plan.highlighted ? 'text-kzn-red' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className="font-inter text-sm text-kzn-muted mb-1">{plan.period}</span>
                </div>

                {/* Divider */}
                <div className={`h-px ${plan.highlighted ? 'bg-kzn-red/30' : 'bg-white/[0.06]'}`} />

                {/* Features */}
                <ul className="flex flex-col gap-3 flex-1">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle size={16} className={`shrink-0 mt-0.5 ${plan.highlighted ? 'text-kzn-red' : 'text-white/40'}`} />
                      <span className="font-inter text-sm text-white/80 leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3.5 rounded-full font-montserrat font-700 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-kzn-card mt-2 ${
                    plan.highlighted
                      ? 'bg-kzn-red hover:bg-kzn-red-dark text-white hover:shadow-[0_0_20px_rgba(255,16,29,0.5)] focus:ring-kzn-red'
                      : 'bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 hover:border-white/20 text-white focus:ring-white/30'
                  }`}
                >
                  Join Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className={`text-center font-inter text-sm text-kzn-muted mt-10 transition-all duration-700 delay-400 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          All plans include free parking and locker access. No joining fee during current promotion period.
        </p>
      </div>
    </section>
  );
}
