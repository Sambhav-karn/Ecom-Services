import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Quote, Star } from 'lucide-react';
import { TiltCard, FloatingOrb, Reveal, ParticleField } from '../components/3d';
import { caseStudies, testimonials } from '../data/services';

export function CaseStudies() {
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
            <span className="text-sm text-ink-700 font-medium">Real Results · Real Brands</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display text-primary-900 leading-[1.05] mb-6"
          >
            Case <span className="text-gradient">Studies</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-ink-600 max-w-2xl mx-auto"
          >
            Success stories across fashion, FMCG, electronics, health, beauty, home decor, and pharma.
            See how we transform brands with data-driven marketplace strategies.
          </motion.p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative py-10 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <Reveal key={study.title} delay={i * 0.1}>
                <TiltCard className={`relative glass rounded-2xl p-7 h-full overflow-hidden bg-gradient-to-br ${study.gradient}`} intensity={12}>
                  <div className="absolute inset-0 bg-grid opacity-10" />
                  <div style={{ transform: 'translateZ(30px)' }} className="relative z-10">
                    <span className="inline-block text-xs px-3 py-1 rounded-full glass-light text-secondary-600 mb-4">
                      {study.category}
                    </span>
                    <div className="text-5xl font-bold text-gradient mb-2 font-display">{study.metric}</div>
                    <div className="text-ink-600 text-sm mb-5">{study.metricLabel}</div>
                    <h3 className="text-xl font-bold font-display text-primary-900 mb-3">{study.title}</h3>
                    <p className="text-ink-700 text-sm leading-relaxed">{study.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Client <span className="text-gradient">Reviews</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              4.8/5 average rating from 500+ brands we have partnered with.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-7 h-full" intensity={8}>
                  <div style={{ transform: 'translateZ(20px)' }}>
                    <Quote className="w-8 h-8 text-secondary-400/40 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-accent-500 text-accent-500" />
                      ))}
                    </div>
                    <p className="text-ink-700 text-base leading-relaxed mb-5">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full cta-gradient flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-primary-900 font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-ink-500 text-xs">{testimonial.role}, {testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-10 md:p-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-900 mb-10 text-center">
                Verified <span className="text-gradient">Performance Metrics</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: '500+', label: 'Brands Managed', source: 'Internal Data, 2016–2026' },
                  { value: '₹1000Cr+', label: 'GMV Delivered', source: 'Client Performance Reports, FY2024–2026' },
                  { value: '340%', label: 'Avg. Revenue Growth', source: 'Client Benchmark Report 2026' },
                  { value: '95%', label: 'Client Retention', source: 'Annual Report 2026' },
                ].map((metric, i) => (
                  <Reveal key={metric.label} delay={i * 0.1}>
                    <div className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-gradient mb-2 font-display">{metric.value}</div>
                      <div className="text-primary-900 font-semibold text-sm mb-1">{metric.label}</div>
                      <div className="text-ink-500 text-xs">{metric.source}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl p-10 md:p-16 text-center overflow-hidden cta-gradient">
              <FloatingOrb className="w-[300px] h-[300px] bg-white/20 -top-20 -left-20" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">
                  Become Our Next Success Story
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                  Let's write your brand's growth story together. Start with a free audit.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-secondary-600 font-bold hover:shadow-lg hover:shadow-black/20 transition-all hover:scale-105"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
