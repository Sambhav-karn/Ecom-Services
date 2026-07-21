import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-primary-900 mt-20">
      <div className="absolute inset-0 bg-grid-dark opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl cta-gradient flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-white">
                Ecom<span className="text-gradient">Services</span>
              </span>
            </Link>
            <p className="text-ink-300 text-sm leading-relaxed mb-5">
              India's leading e-commerce and marketplace agency. Amazon SPN verified partner since 2016.
              500+ brands managed, ₹1000Cr+ GMV delivered.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Amazon SPN', 'Ads Certified', 'Since 2016'].map((badge) => (
                <span
                  key={badge}
                  className="text-xs px-3 py-1 rounded-full glass-dark text-accent-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {[
                { name: 'Amazon Marketing', path: '/services' },
                { name: 'Marketplace Onboarding', path: '/services' },
                { name: 'Quick Commerce', path: '/services' },
                { name: 'International Expansion', path: '/services' },
                { name: 'GeM Services', path: '/services' },
                { name: 'Core Services', path: '/services' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-ink-300 text-sm hover:text-accent-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Case Studies', path: '/case-studies' },
                { name: 'Resources', path: '/resources' },
                { name: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-ink-300 text-sm hover:text-accent-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-ink-300 text-sm">
                <Phone className="w-4 h-4 mt-0.5 text-accent-400 shrink-0" />
                <span>+91-9354459066</span>
              </li>
              <li className="flex items-start gap-3 text-ink-300 text-sm">
                <Mail className="w-4 h-4 mt-0.5 text-accent-400 shrink-0" />
                <span>contact@ecomservices.in</span>
              </li>
              <li className="flex items-start gap-3 text-ink-300 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-accent-400 shrink-0" />
                <span>Delhi NCR, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-700/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ink-400 text-sm">
            © 2026 Ecom Services. All rights reserved.
          </p>
          <p className="text-ink-400 text-sm">
            Amazon SPN Verified Partner · Amazon Ads Certified · Since 2016
          </p>
        </div>
      </div>
    </footer>
  );
}
