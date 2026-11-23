import { useState } from 'react';
import { Instagram, Facebook, Twitter, Youtube, Send, Dumbbell } from 'lucide-react';

const quickLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'About Us',   href: '#about' },
  { label: 'Programs',   href: '#programs' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers',   href: '#trainers' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'FAQs',       href: '#faqs' },
  { label: 'Contact',    href: '#contact' },
];

const programLinks = [
  'Strength Training',
  'Cardio Fitness',
  'Weight Loss',
  'Bodybuilding',
  'Personal Training',
  'Group Fitness',
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook,  label: 'Facebook',  href: '#' },
  { icon: Twitter,   label: 'Twitter',   href: '#' },
  { icon: Youtube,   label: 'YouTube',   href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'done'>('idle');

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubStatus('done');
    setEmail('');
    setTimeout(() => setSubStatus('idle'), 4000);
  };

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-kzn-dark border-t border-white/[0.06] overflow-hidden">
      {/* Top red accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-kzn-red to-transparent" />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-5">
            <button onClick={() => scrollTo('#home')} className="flex items-center gap-3 w-fit focus:outline-none">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-kzn-red/60 shadow-[0_0_16px_rgba(255,16,29,0.3)]">
                <img src="/kz logo.png" alt="KZN Gym Center" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bebas text-2xl tracking-widest text-white leading-none">
                  KZN <span className="text-kzn-red">GYM</span>
                </p>
                <p className="font-montserrat text-[9px] tracking-[0.2em] text-white/40 uppercase">Center</p>
              </div>
            </button>
            <p className="font-inter text-sm text-kzn-muted leading-relaxed max-w-xs">
              Your ultimate fitness destination. World-class facilities, certified trainers, and a community that pushes you to be your best.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
                >
                  <Icon size={15} className="text-white/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-montserrat text-xs font-700 tracking-[0.25em] text-white/40 uppercase">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-inter text-sm text-kzn-muted hover:text-kzn-red transition-colors flex items-center gap-2 group focus:outline-none"
                  >
                    <span className="w-0 h-px bg-kzn-red group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="flex flex-col gap-4">
            <h4 className="font-montserrat text-xs font-700 tracking-[0.25em] text-white/40 uppercase">Programs</h4>
            <ul className="flex flex-col gap-2">
              {programLinks.map(p => (
                <li key={p}>
                  <button
                    onClick={() => scrollTo('#programs')}
                    className="font-inter text-sm text-kzn-muted hover:text-kzn-red transition-colors flex items-center gap-2 group focus:outline-none"
                  >
                    <span className="w-0 h-px bg-kzn-red group-hover:w-3 transition-all duration-200" />
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Contact */}
          <div className="flex flex-col gap-5">
            <div>
              <h4 className="font-montserrat text-xs font-700 tracking-[0.25em] text-white/40 uppercase mb-4">Newsletter</h4>
              <p className="font-inter text-sm text-kzn-muted mb-3 leading-relaxed">
                Get fitness tips, news and exclusive offers straight to your inbox.
              </p>
              {subStatus === 'done' ? (
                <div className="bg-kzn-red/10 border border-kzn-red/30 rounded-xl p-3">
                  <p className="font-inter text-sm text-kzn-red">✓ Subscribed! Welcome to KZN Gym.</p>
                </div>
              ) : (
                <form onSubmit={handleSub} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Newsletter email"
                    className="flex-1 bg-kzn-black border border-white/[0.08] rounded-xl px-3 py-2.5 font-inter text-sm text-white placeholder-kzn-muted/40 focus:outline-none focus:border-kzn-red/50 transition-colors min-w-0"
                  />
                  <button
                    type="submit"
                    className="w-10 h-10 rounded-xl bg-kzn-red hover:bg-kzn-red-dark flex items-center justify-center shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
                    aria-label="Subscribe"
                  >
                    <Send size={14} className="text-white" />
                  </button>
                </form>
              )}
            </div>

            <div>
              <h4 className="font-montserrat text-xs font-700 tracking-[0.25em] text-white/40 uppercase mb-3">Contact</h4>
              <div className="flex flex-col gap-1.5 font-inter text-sm text-kzn-muted">
                <p>+27 (0) 00 000 0000</p>
                <p>info@kzngymcenter.co.za</p>
                <p>123 Fitness Street, Durban</p>
                <p>KwaZulu-Natal, South Africa</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <div className="flex items-center gap-2">
            <Dumbbell size={14} className="text-kzn-red" />
            <p className="font-bebas text-sm tracking-widest text-white/40">
              Stronger Today. Healthier Tomorrow.
            </p>
          </div>
          <p className="font-inter text-xs text-kzn-muted text-center sm:text-right">
            © {new Date().getFullYear()} KZN Gym Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
