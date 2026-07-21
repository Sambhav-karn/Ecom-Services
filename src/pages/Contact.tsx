import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, Mail, MapPin, Send, Sparkles, CheckCircle2, Clock, Zap,
} from 'lucide-react';
import { FloatingOrb, Reveal, ParticleField, TiltCard } from '../components/3d';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="overflow-hidden pt-20">
      {/* Hero */}
      <section className="relative py-20 px-6 bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <FloatingOrb className="w-[400px] h-[400px] bg-secondary-500/15 top-0 -left-20" />
        <FloatingOrb className="w-[300px] h-[300px] bg-accent-400/15 bottom-0 right-0" delay={2} />
        <ParticleField count={25} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8"
          >
            <Sparkles className="w-4 h-4 text-secondary-600" />
            <span className="text-sm text-ink-700 font-medium">Free Audit · No Commitment · 24hr Response</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display text-primary-900 leading-[1.05] mb-6"
          >
            Get in <span className="text-gradient">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-ink-600 max-w-2xl mx-auto"
          >
            Book a free strategy call and get a comprehensive marketplace audit with a custom growth plan
            delivered within 24 hours. No cost, no commitment.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative py-10 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Phone, title: 'Call Us', value: '+91-9354459066', sub: 'Mon-Sat, 10am-7pm IST' },
              { icon: Mail, title: 'Email Us', value: 'contact@ecomservices.in', sub: '2hr response time' },
              { icon: MapPin, title: 'Visit Us', value: 'Delhi NCR, India', sub: 'Pan-India operations' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-7 text-center h-full" intensity={10}>
                  <div style={{ transform: 'translateZ(30px)' }}>
                    <div className="w-14 h-14 rounded-xl cta-gradient flex items-center justify-center mx-auto mb-5">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-primary-900 font-bold font-display text-lg mb-1">{item.title}</h3>
                    <p className="text-secondary-600 font-medium text-sm mb-1">{item.value}</p>
                    <p className="text-ink-500 text-xs">{item.sub}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <Reveal>
                <div className="glass rounded-3xl p-8 md:p-10">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                        className="w-20 h-20 rounded-full cta-gradient flex items-center justify-center mb-6"
                      >
                        <CheckCircle2 className="w-10 h-10 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold font-display text-primary-900 mb-3">Message Sent!</h3>
                      <p className="text-ink-600 max-w-md">
                        Thank you for reaching out. Our team will review your request and respond within
                        24 hours with your free marketplace audit and growth plan.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="text-2xl md:text-3xl font-bold font-display text-primary-900 mb-2">
                        Get Your Free <span className="text-gradient">Audit</span>
                      </h2>
                      <p className="text-ink-600 text-sm mb-8">
                        Fill out the form below and we'll deliver a growth plan within 24 hours.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-ink-700 text-sm font-medium mb-2">Full Name *</label>
                            <input
                              type="text"
                              name="name"
                              required
                              value={form.name}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 placeholder-ink-400 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors"
                              placeholder="Your name"
                            />
                          </div>
                          <div>
                            <label className="block text-ink-700 text-sm font-medium mb-2">Email *</label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={form.email}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 placeholder-ink-400 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors"
                              placeholder="you@company.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-ink-700 text-sm font-medium mb-2">Company</label>
                            <input
                              type="text"
                              name="company"
                              value={form.company}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 placeholder-ink-400 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors"
                              placeholder="Your brand"
                            />
                          </div>
                          <div>
                            <label className="block text-ink-700 text-sm font-medium mb-2">Phone</label>
                            <input
                              type="tel"
                              name="phone"
                              value={form.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 placeholder-ink-400 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors"
                              placeholder="+91 XXXXX XXXXX"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-ink-700 text-sm font-medium mb-2">Service of Interest</label>
                          <select
                            name="service"
                            value={form.service}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors"
                          >
                            <option value="">Select a service</option>
                            <option value="amazon">Amazon Services</option>
                            <option value="marketplace">Marketplace Onboarding</option>
                            <option value="qcommerce">Quick Commerce</option>
                            <option value="core">Core Services</option>
                            <option value="international">International Expansion</option>
                            <option value="gem">GeM Services</option>
                            <option value="other">Other / Not Sure</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-ink-700 text-sm font-medium mb-2">Message</label>
                          <textarea
                            name="message"
                            rows={4}
                            value={form.message}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-200 text-primary-900 placeholder-ink-400 focus:outline-none focus:border-secondary-500/50 focus:bg-white transition-colors resize-none"
                            placeholder="Tell us about your brand and what you're looking to achieve..."
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl cta-gradient text-white font-bold hover:shadow-lg hover:shadow-secondary-500/40 transition-all hover:scale-[1.02]"
                        >
                          Send Message
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Side Info */}
            <div className="lg:col-span-2 space-y-6">
              <Reveal delay={0.1}>
                <div className="glass rounded-3xl p-8">
                  <h3 className="text-xl font-bold font-display text-primary-900 mb-5">What You Get</h3>
                  <div className="space-y-4">
                    {[
                      { icon: CheckCircle2, text: 'Free comprehensive marketplace audit' },
                      { icon: CheckCircle2, text: 'Custom growth plan within 24 hours' },
                      { icon: CheckCircle2, text: 'No cost, no commitment required' },
                      { icon: CheckCircle2, text: '2-hour response time guarantee' },
                      { icon: CheckCircle2, text: 'Dedicated account strategist' },
                    ].map((item) => (
                      <div key={item.text} className="flex items-start gap-3">
                        <item.icon className="w-5 h-5 text-secondary-600 shrink-0 mt-0.5" />
                        <span className="text-ink-700 text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="glass rounded-3xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl cta-gradient flex items-center justify-center">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold font-display text-primary-900">Quick Response</h3>
                  </div>
                  <p className="text-ink-600 text-sm leading-relaxed mb-4">
                    Our team responds to all inquiries within 2 hours during business hours.
                    Your free audit and growth plan will be delivered within 24 hours.
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-accent-600" />
                    <span className="text-accent-700 font-semibold">2hr avg. response time</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="glass rounded-3xl p-8">
                  <h3 className="text-xl font-bold font-display text-primary-900 mb-4">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Amazon SPN Verified', 'Amazon Ads Certified', 'Since 2016', '500+ Brands'].map((badge) => (
                      <span
                        key={badge}
                        className="text-xs px-3 py-1.5 rounded-full glass-light text-secondary-600 font-medium"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
