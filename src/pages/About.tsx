import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Award, Users, Globe, Shield, TrendingUp,
  Sparkles, CheckCircle2, Zap,
} from 'lucide-react';
import { TiltCard, FloatingOrb, Reveal, ParticleField, FloatingCube } from '../components/3d';
import { stats } from '../data/services';

export function About() {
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
            <span className="text-sm text-ink-700 font-medium">Since 2016 · Delhi NCR, India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display text-primary-900 leading-[1.05] mb-6"
          >
            About <span className="text-gradient">Ecom Services</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-ink-600 max-w-3xl mx-auto leading-relaxed"
          >
            We are India's leading e-commerce and marketplace agency, helping brands establish, manage,
            and scale their online business across Amazon, Flipkart, Myntra, Blinkit, Zepto, and 15+ platforms.
            Amazon SPN verified since 2016, with 500+ brands and ₹1000Cr+ GMV delivered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center gap-4 mt-10"
          >
            <div className="hidden lg:block animate-float">
              <FloatingCube size={70} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-6 text-center h-full" intensity={10}>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 font-display" style={{ transform: 'translateZ(40px)' }}>
                    {stat.value}
                  </div>
                  <div className="text-primary-900 font-semibold text-sm mb-1" style={{ transform: 'translateZ(20px)' }}>{stat.label}</div>
                  <div className="text-ink-500 text-xs" style={{ transform: 'translateZ(10px)' }}>{stat.sublabel}</div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-10 md:p-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-900 mb-6">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-5 text-ink-700 leading-relaxed">
                <p>
                  Founded in 2016, Ecom Services began with a simple mission: to help brands navigate the
                  complex world of e-commerce marketplaces with expertise, transparency, and results.
                </p>
                <p>
                  What started as a small team of Amazon specialists has grown into a full-stack e-commerce
                  agency managing 500+ brands across Amazon India, Amazon USA, Amazon UAE, Flipkart, Myntra,
                  Meesho, Blinkit, Zepto, Swiggy Instamart, GeM, and 15+ international marketplaces.
                </p>
                <p>
                  As one of the few Amazon SPN (Service Provider Network) verified agencies in India, our
                  processes, training, and account-handling have been audited and approved by Amazon. We combine
                  this certification with Amazon Ads certification and nearly a decade of hands-on experience.
                </p>
                <p>
                  Today, we work with brands across Fashion, Electronics, Books, Sports, Pharma, Home Furnishings
                  and Decor, Household Supplies, and Food and Beverages — using the best industry practices and
                  benchmarks to make your business run efficiently and effectively.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              The principles that guide every engagement and every brand we scale.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Award, title: 'Verified Excellence', desc: 'Amazon SPN verified and Ads certified. Our work meets the highest standards set by the platforms themselves.' },
              { icon: TrendingUp, title: 'Growth Obsessed', desc: 'Average 340% revenue growth in 12 months. We measure our success by your growth, not our retainers.' },
              { icon: Shield, title: 'Transparent Operations', desc: 'Full visibility into your accounts, campaigns, and performance. No black boxes, no hidden fees.' },
              { icon: Globe, title: 'Global Mindset', desc: 'From Delhi NCR to 15+ countries. We think globally and execute locally across every marketplace.' },
              { icon: Users, title: 'Client Partnership', desc: '95% retention rate. We treat your brand as our own, with dedicated teams and long-term thinking.' },
              { icon: Zap, title: 'Speed & Precision', desc: 'Free audit in 24 hours. Onboarding in 7-14 days. We move fast without cutting corners.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <TiltCard className="glass rounded-2xl p-7 h-full" intensity={10}>
                  <div style={{ transform: 'translateZ(30px)' }}>
                    <div className="w-12 h-12 rounded-xl cta-gradient flex items-center justify-center mb-5">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold font-display text-primary-900 mb-2">{item.title}</h3>
                    <p className="text-ink-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E-E-A-T Section */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-10 md:p-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-900 mb-6">
                Experience · Expertise · Authoritativeness · <span className="text-gradient">Trust</span>
              </h2>
              <p className="text-ink-700 leading-relaxed mb-8">
                We build our practice on the four pillars of E-E-A-T. Our team brings 10+ years of hands-on
                marketplace experience, Amazon Ads certification, and a track record of 500+ brand launches.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Experience', value: '10+ years of hands-on Amazon Seller Central, Vendor Central, and multi-marketplace operations' },
                  { label: 'Expertise', value: 'Amazon Ads certified professionals with expertise in PPC, DSP, catalog, and FBA optimization' },
                  { label: 'Authoritativeness', value: 'Amazon SPN verified partner — vetted by Amazon for marketplace management and advertising' },
                  { label: 'Trust', value: '500+ brands managed, ₹1000Cr+ GMV delivered, 95% client retention rate' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 p-4 rounded-xl glass-light">
                    <CheckCircle2 className="w-5 h-5 text-secondary-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-primary-900 font-semibold text-sm mb-1">{item.label}</div>
                      <div className="text-ink-600 text-sm">{item.value}</div>
                    </div>
                  </div>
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
                  Let's Build Your Success Story
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                  Join 500+ brands that trust us to scale their e-commerce presence.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-secondary-600 font-bold hover:shadow-lg hover:shadow-black/20 transition-all hover:scale-105"
                >
                  Get in Touch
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
