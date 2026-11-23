import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Programs',   href: '#programs' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers',   href: '#trainers' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'FAQs',       href: '#faqs' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const scrollY = useScrollPosition();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrolled = scrollY > 40;

  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''));
    const handleScroll = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-kzn-black/95 backdrop-blur-md border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 ${scrolled ? '' : 'bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-full px-5 py-2'}`}>

          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="KZN Gym Center — Home"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-kzn-red/60 shadow-[0_0_12px_rgba(255,16,29,0.4)]">
              <img
                src="/kz logo.png"
                alt="KZN Gym Center Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bebas text-xl tracking-widest text-white leading-none hidden sm:block">
              KZN <span className="text-kzn-red">GYM</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6" role="navigation" aria-label="Main navigation">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className={`font-montserrat text-sm font-500 transition-colors duration-200 relative group focus:outline-none ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-kzn-red'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-kzn-red rounded-full transition-all duration-300 ${
                  activeSection === link.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('#membership')}
              className="hidden sm:flex btn-primary text-sm py-2.5 px-6 font-montserrat font-700"
            >
              Join Now
            </button>
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="lg:hidden p-2 rounded-lg border border-white/10 text-white hover:border-kzn-red/40 transition-colors focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-kzn-dark/98 backdrop-blur-lg border-t border-white/[0.06] mx-0 mt-2">
          <nav className="flex flex-col px-6 py-4 gap-1" role="navigation" aria-label="Mobile navigation">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className={`text-left font-montserrat text-sm font-600 py-3 px-4 rounded-lg transition-all duration-200 focus:outline-none ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-kzn-red bg-kzn-red/10'
                    : 'text-white/80 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 pb-1 border-t border-white/[0.06] mt-2">
              <button
                onClick={() => handleNav('#membership')}
                className="btn-primary w-full text-sm py-3"
              >
                Join Now
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
