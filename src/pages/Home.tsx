import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, Sparkles, TrendingUp, Rocket, Target, Megaphone,
  Settings, FileSearch, ShoppingCart, Shirt, Share2, Store,
  Zap, Timer, Truck, Package, Warehouse, Boxes, Shield,
  BarChart3, Globe, Flag, FileCheck, Ship, Landmark, ShieldCheck,
  Star, Quote, CheckCircle2, Award, Users, IndianRupee, Percent,
  ShoppingBag, Image as ImageIcon, FileText, Layers,
} from 'lucide-react';
import { TiltCard, FloatingCube, FloatingOrb, Reveal, ParticleField, AnimatedCounter } from '../components/3d';
import { serviceCategories, stats, platforms, testimonials, faqs, cities } from '../data/services';

const iconMap: Record<string, typeof TrendingUp> = {
  TrendingUp, Rocket, Target, Megaphone, Settings, FileSearch,
  ShoppingCart, Shirt, Share2, Store,
  Zap, Timer, Truck, Package, Warehouse, Boxes, Shield,
  BarChart3, Globe, Flag, FileCheck, Ship, Landmark, ShieldCheck,
  ShoppingBag, ImageIcon, FileText, Layers,
};

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 bg-radial-fade" />
        <FloatingOrb className="w-[500px] h-[500px] bg-secondary-500/15 -top-20 -left-20" />
        <FloatingOrb className="w-[400px] h-[400px] bg-accent-400/15 top-1/3 -right-20" delay={2} />
        <FloatingOrb className="w-[300px] h-[300px] bg-secondary-300/20 bottom-0 left-1/3" delay={4} />
        <ParticleField count={40} />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8"
          >
            <Sparkles className="w-4 h-4 text-secondary-600" />
            <span className="text-sm text-ink-700 font-medium">Amazon SPN Verified Partner Since 2016</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-primary-900 leading-[1.05] tracking-tight mb-6"
          >
            Scale Your Brand on
            <br />
            <span className="text-gradient">Every Marketplace</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-ink-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            India's leading e-commerce and marketplace agency. Expert management across Amazon,
            Flipkart, Myntra, Blinkit & 15+ platforms. 500+ brands, ₹1000Cr+ GMV delivered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl cta-gradient text-white font-semibold hover:shadow-lg hover:shadow-secondary-500/30 transition-all hover:scale-105"
            >
              Get Free Audit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass-light text-primary-900 font-semibold hover:bg-white transition-all"
            >
              Explore Services
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating 3D cubes */}
        <motion.div
          className="absolute top-1/4 left-10 hidden lg:block"
          animate={{ y: [0, -30, 0], rotateZ: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FloatingCube size={80} />
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 right-10 hidden lg:block"
          animate={{ y: [0, 30, 0], rotateZ: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <FloatingCube size={60} />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-6 text-center h-full" intensity={10}>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 font-display" style={{ transform: 'translateZ(40px)' }}>
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-primary-900 font-semibold text-sm mb-1" style={{ transform: 'translateZ(20px)' }}>{stat.label}</div>
                  <div className="text-ink-500 text-xs" style={{ transform: 'translateZ(10px)' }}>{stat.sublabel}</div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Marquee */}
      <section className="relative py-12 overflow-hidden bg-white">
        <div className="text-center mb-8">
          <p className="text-ink-500 text-sm uppercase tracking-wider font-medium">Platforms We Manage</p>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...platforms, ...platforms].map((platform, i) => {
              const Icon = iconMap[platform.icon] || ShoppingBag;
              return (
                <div
                  key={i}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl glass-light shrink-0"
                >
                  <Icon className="w-5 h-5 text-secondary-600" />
                  <span className="text-ink-700 font-medium">{platform.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Full-Stack <span className="text-gradient">E-Commerce</span> Services
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              From Amazon growth to quick commerce, international expansion, and government marketplace —
              we cover every facet of your e-commerce journey.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((category, i) => (
              <Reveal key={category.id} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-7 h-full hover:border-secondary-500/30 transition-colors" intensity={12}>
                  <div style={{ transform: 'translateZ(30px)' }}>
                    <h3 className="text-xl font-bold font-display text-primary-900 mb-2">{category.name}</h3>
                    <p className="text-secondary-600 text-sm font-medium mb-3">{category.tagline}</p>
                    <p className="text-ink-600 text-sm leading-relaxed mb-5">{category.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {category.items.slice(0, 4).map((item) => (
                        <span
                          key={item.title}
                          className="text-xs px-3 py-1 rounded-full glass-light text-ink-700"
                        >
                          {item.title}
                        </span>
                      ))}
                      {category.items.length > 4 && (
                        <span className="text-xs px-3 py-1 rounded-full glass-light text-secondary-600">
                          +{category.items.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass-light text-primary-900 font-semibold hover:bg-white transition-all group"
            >
              View All Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Why Brands <span className="text-gradient">Choose Us</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              We don't just manage accounts — we build e-commerce engines that scale.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: 'SPN Verified', desc: 'Amazon\'s official vetting of our marketplace expertise and processes.' },
              { icon: Users, title: '500+ Brands', desc: 'From startups to enterprises, we have scaled brands across every category.' },
              { icon: IndianRupee, title: '₹1000Cr+ GMV', desc: 'Over ₹1000 Crore in Gross Merchandise Value delivered for our clients.' },
              { icon: Percent, title: '340% Growth', desc: 'Average 340% revenue growth within 12 months of engagement.' },
              { icon: Globe, title: '15+ Countries', desc: 'International expansion to USA, UAE, UK, EU, and beyond with full IOR support.' },
              { icon: Target, title: '18% ACOS', desc: 'Average ACOS under 18% with 3-5x ROAS across Amazon PPC campaigns.' },
              { icon: Shield, title: '95% Retention', desc: 'One of the highest client retention rates in the Indian e-commerce agency space.' },
              { icon: Rocket, title: 'Since 2016', desc: 'Nearly a decade of hands-on marketplace expertise and proven results.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <TiltCard className="glass rounded-2xl p-6 h-full" intensity={10}>
                  <div style={{ transform: 'translateZ(30px)' }}>
                    <div className="w-12 h-12 rounded-xl cta-gradient flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-primary-900 font-bold font-display mb-2">{item.title}</h3>
                    <p className="text-ink-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Client <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              Don't take our word for it — hear from the brands we have scaled.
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

      {/* Cities */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Pan-India <span className="text-gradient">Presence</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              We operate across 25+ Indian cities with dedicated marketplace teams.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cities.map((city, i) => (
              <Reveal key={city.name} delay={i * 0.05}>
                <div className="glass rounded-xl p-5 text-center hover:border-secondary-500/30 transition-colors">
                  <div className="text-primary-900 font-bold font-display mb-2">{city.name}</div>
                  <div className="flex flex-wrap justify-center gap-1">
                    {city.services.map((s) => (
                      <span key={s} className="text-xs text-ink-500">{s}</span>
                    )).slice(0, 5)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </Reveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-primary-900 font-semibold mb-2 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary-600 shrink-0 mt-0.5" />
                    {faq.question}
                  </h3>
                  <p className="text-ink-600 text-sm leading-relaxed pl-8">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl p-10 md:p-16 text-center overflow-hidden cta-gradient">
              <FloatingOrb className="w-[300px] h-[300px] bg-white/20 -top-20 -left-20" />
              <FloatingOrb className="w-[200px] h-[200px] bg-white/10 -bottom-10 -right-10" delay={2} />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">
                  Ready to Scale Your Brand?
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                  Get a free marketplace audit and growth plan delivered within 24 hours.
                  No commitment, no cost — just actionable insights.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-secondary-600 font-bold hover:shadow-lg hover:shadow-black/20 transition-all hover:scale-105"
                >
                  Book a Free Strategy Call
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
