import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Sparkles, BookOpen, Clock, FileText, Calculator,
  Download, Play, Lightbulb, TrendingUp,
} from 'lucide-react';
import { TiltCard, FloatingOrb, Reveal, ParticleField } from '../components/3d';
import { resources } from '../data/services';

const tools = [
  { name: 'Amazon FBA Calculator', desc: 'Calculate FBA fees, margins, and profitability for any ASIN.', icon: Calculator },
  { name: 'ACOS / TACOS Calculator', desc: 'Measure your advertising efficiency and total advertising cost of sales.', icon: TrendingUp },
  { name: 'Listing Quality Score Checker', desc: 'Audit your Amazon listings for SEO, content, and image quality.', icon: FileText },
  { name: 'Keyword Research Tool', desc: 'Discover high-volume, low-competition keywords for your products.', icon: Lightbulb },
];

export function Resources() {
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
            <span className="text-sm text-ink-700 font-medium">Guides · Tools · Knowledge Base</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-display text-primary-900 leading-[1.05] mb-6"
          >
            Free <span className="text-gradient">Resources</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-ink-600 max-w-2xl mx-auto"
          >
            In-depth guides, free tools, and actionable resources for Amazon, Flipkart, Myntra,
            Blinkit, and Zepto sellers. Learn from 10+ years of marketplace expertise.
          </motion.p>
        </div>
      </section>

      {/* Guides */}
      <section className="relative py-10 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-900 mb-3">
              Latest <span className="text-gradient">Guides</span>
            </h2>
            <p className="text-ink-600">Comprehensive articles to help you master marketplace selling.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, i) => (
              <Reveal key={resource.title} delay={i * 0.08}>
                <TiltCard className="glass rounded-2xl p-6 h-full hover:border-secondary-500/30 transition-colors" intensity={12}>
                  <div style={{ transform: 'translateZ(30px)' }} className="h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs px-3 py-1 rounded-full glass-light text-secondary-600">
                        {resource.category}
                      </span>
                      <BookOpen className="w-5 h-5 text-ink-400" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-primary-900 mb-3 leading-snug">{resource.title}</h3>
                    <p className="text-ink-600 text-sm leading-relaxed mb-5 flex-grow">{resource.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-ink-200/50">
                      <span className="flex items-center gap-1.5 text-ink-500 text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        {resource.readTime}
                      </span>
                      <ArrowRight className="w-4 h-4 text-secondary-600" />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Free Tools */}
      <section className="relative py-20 px-6 bg-ink-50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary-900 mb-4">
              Free <span className="text-gradient">Tools</span>
            </h2>
            <p className="text-ink-600 text-lg max-w-2xl mx-auto">
              Calculators and checkers used by our team — now free for every seller.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tools.map((tool, i) => (
              <Reveal key={tool.name} delay={i * 0.1}>
                <TiltCard className="glass rounded-2xl p-7 h-full" intensity={10}>
                  <div style={{ transform: 'translateZ(30px)' }} className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl cta-gradient flex items-center justify-center shrink-0">
                      <tool.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-display text-primary-900 mb-2">{tool.name}</h3>
                      <p className="text-ink-600 text-sm leading-relaxed mb-4">{tool.desc}</p>
                      <button className="inline-flex items-center gap-2 text-sm text-secondary-600 font-semibold hover:gap-3 transition-all">
                        <Download className="w-4 h-4" />
                        Use Tool
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-10 md:p-14">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/2">
                  <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-primary-800 to-primary-950 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-grid-dark opacity-20" />
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative z-10 w-16 h-16 rounded-full cta-gradient flex items-center justify-center cursor-pointer glow-accent"
                    >
                      <Play className="w-7 h-7 text-white ml-1" fill="currentColor" />
                    </motion.div>
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <span className="inline-block text-xs px-3 py-1 rounded-full glass-light text-secondary-600 mb-4">
                    Weekly Series
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold font-display text-primary-900 mb-3">
                    Weekly E-Commerce Videos
                  </h3>
                  <p className="text-ink-600 leading-relaxed mb-6">
                    Our founder shares weekly insights on Amazon growth, PPC strategy, marketplace trends,
                    and quick commerce tactics. 10+ years of expertise, distilled into actionable videos.
                  </p>
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-light text-primary-900 font-semibold hover:bg-white transition-all">
                    <Play className="w-4 h-4 text-secondary-600" />
                    Watch Latest
                  </button>
                </div>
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
                  Need Personalized Help?
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                  Our team is ready to audit your marketplace presence and build a custom growth plan.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-secondary-600 font-bold hover:shadow-lg hover:shadow-black/20 transition-all hover:scale-105"
                >
                  Get Free Audit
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
