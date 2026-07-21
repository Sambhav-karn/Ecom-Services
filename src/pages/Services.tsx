import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, TrendingUp, Rocket, Target, Megaphone, Settings, FileSearch,
  ShoppingCart, Shirt, Share2, Store, Zap, Timer, Truck, Package, Warehouse,
  Boxes, Shield, BarChart3, Globe, Flag, FileCheck, Ship, Landmark, ShieldCheck,
  ShoppingBag, Image as ImageIcon, FileText, Layers, CheckCircle2, Sparkles,
} from 'lucide-react';
import { TiltCard, FloatingOrb, Reveal, ParticleField } from '../components/3d';
import { serviceCategories } from '../data/services';

const iconMap: Record<string, typeof TrendingUp> = {
  TrendingUp, Rocket, Target, Megaphone, Settings, FileSearch,
  ShoppingCart, Shirt, Share2, Store, Zap, Timer, Truck, Package,
  Warehouse, Boxes, Shield, BarChart3, Globe, Flag, FileCheck, Ship,
  Landmark, ShieldCheck, ShoppingBag, ImageIcon, FileText, Layers,
};

export function Services() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].id);
  const active = serviceCategories.find((c) => c.id === activeCategory)!;

  return (
    <div className="overflow-hidden pt-20">
      {/* Hero */}
      <section className="relative py-20 px-6 bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <FloatingOrb className="w-[400px] h-[400px] bg-secondary-500/15 top-0 -left-20" />
        <FloatingOrb className="w-[300px] h-[300px] bg-accent-400/15 top-20 right-0" delay={2} />
        <ParticleField count={20} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8"
          >
            <Sparkles className="w-4 h-4 text-secondary-600" />
            <span className="text-sm text-ink-700 font-medium">Full-Stack E-Commerce Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display text-primary-900 leading-[1.05] mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-ink-600 max-w-2xl mx-auto"
          >
            Start with Amazon growth, PPC, advertising, catalog optimization, and Seller Central operations —
            then expand across Flipkart, quick commerce, GeM, and global marketplaces.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="relative px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeCategory === category.id
                    ? 'text-white'
                    : 'glass-light text-ink-600 hover:text-primary-900'
                }`}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="categoryTab"
                    className="absolute inset-0 rounded-xl cta-gradient"
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Active Category Description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mb-10"
            >
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-900 mb-3">{active.name}</h2>
                <p className="text-secondary-600 font-medium mb-3">{active.tagline}</p>
                <p className="text-ink-600 text-lg">{active.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Service Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
            >
              {active.items.map((item, i) => {
                const Icon = iconMap[item.icon] || ShoppingBag;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <TiltCard className="glass rounded-2xl p-7 h-full hover:border-secondary-500/30 transition-colors" intensity={12}>
                      <div style={{ transform: 'translateZ(30px)' }}>
                        <div className="w-12 h-12 rounded-xl cta-gradient flex items-center justify-center mb-5">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold font-display text-primary-900 mb-2">{item.title}</h3>
                        <p className="text-ink-600 text-sm leading-relaxed mb-5">{item.description}</p>
                        <ul className="space-y-2">
                          {item.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-sm text-ink-700">
                              <CheckCircle2 className="w-4 h-4 text-secondary-600 shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              How We <span className="text-gradient">Work</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              A proven 4-step process to scale your brand from onboarding to dominance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Audit & Strategy', desc: 'Free marketplace audit and custom growth plan within 24 hours.' },
              { step: '02', title: 'Onboarding', desc: 'Account setup, catalog creation, and compliance handled end-to-end.' },
              { step: '03', title: 'Optimization', desc: 'Listing SEO, PPC campaigns, A+ Content, and brand store design.' },
              { step: '04', title: 'Scale & Expand', desc: 'Multi-marketplace growth, international expansion, and ongoing management.' },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 0.1}>
                <div className="relative">
                  <div className="glass rounded-2xl p-7 h-full">
                    <div className="text-5xl font-bold text-gradient mb-4 font-display">{item.step}</div>
                    <h3 className="text-primary-900 font-bold font-display text-lg mb-2">{item.title}</h3>
                    <p className="text-ink-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-secondary-500/30" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl p-10 md:p-16 text-center overflow-hidden cta-gradient">
              <FloatingOrb className="w-[300px] h-[300px] bg-white/20 -top-20 -left-20" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                  Book a free strategy call and get a custom growth plan for your brand.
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
