import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { faqs } from '../data/faqs';

export default function FAQ() {
  const { ref, inView } = useInView(0.08);
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => setOpenId(prev => prev === id ? null : id);

  return (
    <section
      id="faqs"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">FAQs</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Frequently Asked <span className="text-kzn-red">Questions.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-xl mx-auto">
            Everything you need to know about membership, training, and facilities at KZN Gym Center.
          </p>
        </div>

        {/* Accordion */}
        <div className={`flex flex-col gap-3 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {faqs.map((faq, i) => (
            <div
              key={faq.id}
              className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                openId === faq.id
                  ? 'bg-kzn-card border-kzn-red/40 shadow-[0_4px_24px_rgba(255,16,29,0.1)]'
                  : 'bg-kzn-card/50 border-white/[0.06] hover:border-white/[0.12]'
              }`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-kzn-red/50"
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className={`font-montserrat font-700 text-sm sm:text-base leading-snug transition-colors ${
                  openId === faq.id ? 'text-kzn-red' : 'text-white'
                }`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                  openId === faq.id ? 'bg-kzn-red' : 'bg-white/[0.06] border border-white/10'
                }`}>
                  {openId === faq.id
                    ? <Minus size={14} className="text-white" />
                    : <Plus size={14} className="text-white/70" />
                  }
                </div>
              </button>

              <div
                id={`faq-answer-${faq.id}`}
                role="region"
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 border-t border-white/[0.06]">
                  <p className="font-inter text-sm text-kzn-muted leading-relaxed pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <p className="font-inter text-sm text-kzn-muted mb-4">Still have questions?</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-sm"
          >
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
}
