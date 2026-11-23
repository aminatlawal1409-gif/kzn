import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { validateContactForm, isFormValid } from '../utils/validation';
import type { ContactFormData, FormErrors } from '../utils/validation';

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { ref, inView } = useInView(0.08);
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (touched[name]) {
      const updated = { ...form, [name]: value };
      const errs = validateContactForm(updated);
      setErrors(errs);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    const errs = validateContactForm(form);
    setErrors(errs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
    const errs = validateContactForm(form);
    setErrors(errs);
    if (!isFormValid(errs)) return;

    // NOTE: This form does not submit to a backend. 
    // Integrate with EmailJS, Formspree, or your own API to enable real submissions.
    setStatus('success');
    setForm(INITIAL_FORM);
    setTouched({});
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-kzn-dark border rounded-xl px-4 py-3.5 font-inter text-sm text-white placeholder-kzn-muted/50 focus:outline-none transition-all duration-200 ${
      errors[field] && touched[field]
        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/40'
        : 'border-white/[0.08] focus:border-kzn-red/60 focus:ring-1 focus:ring-kzn-red/20'
    }`;

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 lg:py-32 bg-kzn-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-kzn-red/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label tracking-[0.3em]">Contact</span>
          <h2 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-none tracking-wide text-white mt-3">
            Get In <span className="text-kzn-red">Touch.</span>
          </h2>
          <p className="font-inter text-base text-kzn-muted mt-4 max-w-2xl mx-auto">
            Ready to start your fitness journey? We would love to hear from you. Reach out and our team will respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT — Contact Info */}
          <div className={`flex flex-col gap-8 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Phone,   label: 'Phone',   value: '+27 (0) 00 000 0000',           sub: 'Mon–Fri, 05:00–22:00' },
                { icon: Mail,    label: 'Email',   value: 'info@kzngymcenter.co.za',       sub: 'We reply within 24 hours' },
                { icon: MapPin,  label: 'Address', value: '123 Fitness Street, Durban',    sub: 'KwaZulu-Natal, South Africa' },
                { icon: Clock,   label: 'Hours',   value: 'Mon–Fri: 05:00–22:00',          sub: 'Sat: 06:00–20:00 | Sun: 07:00–17:00' },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="bg-kzn-card border border-white/[0.06] rounded-xl p-5 hover:border-kzn-red/30 transition-all duration-300 group">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-kzn-red/15 flex items-center justify-center shrink-0 group-hover:bg-kzn-red/25 transition-colors">
                      <Icon size={18} className="text-kzn-red" />
                    </div>
                    <div>
                      <p className="font-montserrat text-xs font-700 text-white/40 uppercase tracking-widest">{label}</p>
                      <p className="font-inter text-sm font-600 text-white mt-1 leading-snug">{value}</p>
                      <p className="font-inter text-xs text-kzn-muted mt-0.5">{sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] h-52 bg-kzn-card flex items-center justify-center">
              <img src="/kz9.jpg" alt="KZN Gym Center location area" className="w-full h-full object-cover opacity-40" loading="lazy" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-kzn-red/90 flex items-center justify-center shadow-[0_0_20px_rgba(255,16,29,0.5)]">
                  <MapPin size={18} className="text-white" fill="white" />
                </div>
                <p className="font-montserrat text-sm font-700 text-white mt-2">KZN Gym Center</p>
                <p className="font-inter text-xs text-white/60">123 Fitness Street, Durban</p>
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="font-montserrat text-xs font-700 text-white/40 uppercase tracking-widest mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: Facebook,  label: 'Facebook',  href: '#' },
                  { icon: Twitter,   label: 'Twitter',   href: '#' },
                  { icon: Youtube,   label: 'YouTube',   href: '#' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={`KZN Gym on ${label}`}
                    className="w-10 h-10 rounded-xl bg-kzn-card border border-white/[0.08] flex items-center justify-center hover:bg-kzn-red hover:border-kzn-red transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-kzn-red/50"
                  >
                    <Icon size={16} className="text-white/70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="bg-kzn-card border border-white/[0.06] rounded-2xl p-7 sm:p-8">
              <h3 className="font-bebas text-3xl tracking-wide text-white mb-6">Send Us a Message</h3>

              {status === 'success' && (
                <div className="mb-6 flex items-start gap-3 bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <CheckCircle size={18} className="text-green-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-montserrat text-sm font-700 text-green-400">Message received!</p>
                    <p className="font-inter text-xs text-green-400/80 mt-1">
                      Thank you for getting in touch. Our team will respond within 24 hours.
                      <span className="block mt-1 text-white/40 italic">Note: Backend integration required to send actual emails.</span>
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                  <p className="font-inter text-sm text-red-400">Something went wrong. Please try again later.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block font-montserrat text-xs font-700 text-white/60 uppercase tracking-widest mb-2">
                      Full Name <span className="text-kzn-red">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && touched.fullName && (
                      <p className="font-inter text-xs text-red-400 mt-1.5">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-montserrat text-xs font-700 text-white/60 uppercase tracking-widest mb-2">
                      Email <span className="text-kzn-red">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="your@email.com"
                      className={inputClass('email')}
                    />
                    {errors.email && touched.email && (
                      <p className="font-inter text-xs text-red-400 mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone + Subject */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block font-montserrat text-xs font-700 text-white/60 uppercase tracking-widest mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+27 00 000 0000"
                      className={inputClass('phone')}
                    />
                    {errors.phone && touched.phone && (
                      <p className="font-inter text-xs text-red-400 mt-1.5">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="subject" className="block font-montserrat text-xs font-700 text-white/60 uppercase tracking-widest mb-2">
                      Subject <span className="text-kzn-red">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`${inputClass('subject')} cursor-pointer`}
                    >
                      <option value="" disabled>Select a subject</option>
                      <option value="Membership Enquiry">Membership Enquiry</option>
                      <option value="Personal Training">Personal Training</option>
                      <option value="Group Classes">Group Classes</option>
                      <option value="General Information">General Information</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.subject && touched.subject && (
                      <p className="font-inter text-xs text-red-400 mt-1.5">{errors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-montserrat text-xs font-700 text-white/60 uppercase tracking-widest mb-2">
                    Message <span className="text-kzn-red">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your fitness goals or any questions you have..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && touched.message && (
                    <p className="font-inter text-xs text-red-400 mt-1.5">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-primary flex items-center justify-center gap-2 w-full py-4 mt-2 text-sm"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
