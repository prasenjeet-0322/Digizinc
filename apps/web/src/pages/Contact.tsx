import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: 'call',
      label: 'Call Us',
      value: '+91 97015 63362',
      href: 'tel:+919701563362',
    },
    {
      icon: 'mail',
      label: 'Email Us',
      value: 'digital@digizinc.com',
      href: 'mailto:digital@digizinc.com',
    },
    {
      icon: 'location_on',
      label: 'Our Office',
      value: 'Hyderabad, Telangana, India',
      href: '#',
    },
  ];

  const services = [
    'Branding & Identity',
    'Website Design & Development',
    'Social Media Management',
    'Photography & Videography',
    'Other',
  ];

  return (
    <main className="min-h-screen bg-background text-on-surface w-full font-body">

      {/* Hero Strip */}
      <section className="relative pt-36 pb-20 px-6 lg:px-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-primary/10 via-secondary/5 to-transparent blur-[120px]" />
        </div>
        <div className="max-w-[1920px] mx-auto relative z-10">
          <p className="text-primary text-xs font-mono uppercase tracking-[0.3em] mb-5">Contact Us</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-black uppercase tracking-tighter text-white leading-none mb-6">
            Let's Build<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Something Great.
            </span>
          </h1>
          <p className="text-on-surface-variant font-light text-lg max-w-xl leading-relaxed">
            Tell us about your project. We'll get back to you within 24 hours with a tailored approach.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6 lg:px-24">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">

            {/* Left Column: Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-12">

              {/* Contact Details */}
              <div>
                <h2 className="text-2xl font-headline font-black uppercase tracking-tight text-white mb-8">
                  Get In <span className="text-primary">Touch</span>
                </h2>
                <div className="flex flex-col gap-6">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group flex items-start gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/8 transition-all duration-300"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 transition-all">
                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-1">{item.label}</p>
                        <p className="text-white font-medium group-hover:text-primary transition-colors">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <Link to="/locations" className="flex items-center gap-3 text-primary font-bold uppercase tracking-[0.2em] text-[10px] hover:gap-5 transition-all group">
                  <span className="material-symbols-outlined text-lg">language</span>
                  Explore Our Global Reach
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-6">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://x.com/digizinc_"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/10 hover:text-primary text-white/50 flex items-center justify-center transition-all duration-300"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a
                    href="https://www.instagram.com/digizinc_"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/10 hover:text-primary text-white/50 flex items-center justify-center transition-all duration-300"
                  >
                    <svg className="w-[20px] h-[20px] fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.272 2.69.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.353 2.62 6.772 6.981 6.972 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c4.351-.2 6.77-2.62 6.97-6.972.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.2-4.353-2.62-6.772-6.972-6.972C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a
                    href="https://www.behance.net/digizinc_"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Behance"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/10 hover:text-primary text-white/50 flex items-center justify-center transition-all duration-300"
                  >
                    <span className="material-symbols-outlined text-[20px]">brush</span>
                  </a>
                  <a
                    href="https://medium.com/@digizinc_"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Medium"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/10 hover:text-primary text-white/50 flex items-center justify-center transition-all duration-300"
                  >
                    <span className="material-symbols-outlined text-[20px]">article</span>
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-5">Working Hours</h3>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 font-light">Monday – Friday</span>
                    <span className="text-white font-medium">9:00 AM – 7:00 PM</span>
                  </div>
                  <div className="h-px bg-white/5" />
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 font-light">Saturday</span>
                    <span className="text-white font-medium">10:00 AM – 4:00 PM</span>
                  </div>
                  <div className="h-px bg-white/5" />
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 font-light">Sunday</span>
                    <span className="text-white/40 font-light">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-3">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12">
                <h2 className="text-2xl font-headline font-black uppercase tracking-tight text-white mb-2">Contact Us</h2>
                <p className="text-on-surface-variant text-sm font-light mb-10">Fill out the form below and our team will get back to you shortly.</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                  {/* Name + Company Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                        Name <span className="text-primary">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Enter your company"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email + Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                        Email <span className="text-primary">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                      Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-background">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-background">{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-white/50">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Enter your message"
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:bg-black/50 transition-all resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-white/30 font-light max-w-xs">
                      By submitting, you agree to our{' '}
                      <Link to="/privacy-policy" className="text-white/50 hover:text-primary transition-colors underline underline-offset-2">Privacy Policy</Link>.
                    </p>
                    <button
                      type="submit"
                      className="flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-black font-headline font-black uppercase tracking-widest text-sm rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(255,85,69,0.2)] hover:shadow-[0_0_50px_rgba(255,85,69,0.35)]"
                    >
                      Send Message
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Onboarding Process */}
      <section className="py-24 px-6 lg:px-24 border-t border-white/5">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-mono uppercase tracking-[0.3em] mb-4">What Happens Next</p>
            <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter text-white">
              Our Onboarding <span className="text-primary">Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 pointer-events-none" />
            {[
              { num: '01', icon: 'chat_bubble', title: 'Initial Consultation', desc: 'We review your message and schedule a discovery call within 24 hours to understand your goals.' },
              { num: '02', icon: 'psychology', title: 'Strategy Session', desc: 'A focused session where we audit your brand, identify gaps, and map out the optimal approach.' },
              { num: '03', icon: 'architecture', title: 'Proposal & Plan', desc: 'We deliver a detailed proposal with timelines, deliverables, and transparent pricing.' },
              { num: '04', icon: 'rocket_launch', title: 'Project Kickoff', desc: 'Once approved, we assemble your dedicated team and begin bringing your vision to life.' },
            ].map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center md:items-start text-center md:text-left group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-primary/30 group-hover:bg-white/10 transition-all duration-300 relative z-10">
                  <span className="material-symbols-outlined text-primary text-2xl">{step.icon}</span>
                </div>
                <span className="text-[10px] font-mono text-primary mb-2 tracking-widest">{step.num}</span>
                <h4 className="text-lg font-headline font-black uppercase text-white mb-3">{step.title}</h4>
                <p className="text-on-surface-variant text-sm font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};
