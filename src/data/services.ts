export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'amazon',
    name: 'Amazon Services',
    tagline: 'SPN-verified full-stack Amazon growth',
    description:
      'Scale your brand on Amazon with our SPN-verified team. From account setup to PPC, catalog optimization, and international expansion — we cover every facet of Amazon selling.',
    items: [
      {
        title: 'Amazon Marketing Agency',
        description:
          'Full-stack Amazon growth team for marketplace strategy, content, ads, and operations.',
        icon: 'TrendingUp',
        features: ['Seller Central management', 'Brand Store design', 'A+ Content creation', 'Review management'],
      },
      {
        title: 'Amazon Scaling Program',
        description:
          'Scale listings, PPC, catalog, FBA & profitability with a structured growth framework.',
        icon: 'Rocket',
        features: ['Listing optimization', 'FBA cost control', 'Profitability analysis', 'Inventory planning'],
      },
      {
        title: 'Amazon PPC Agency',
        description:
          'Audit, restructure, and scale Sponsored Ads with ROAS and ACOS control.',
        icon: 'Target',
        features: ['Sponsored Products', 'Sponsored Brands', 'Sponsored Display', 'ACOS optimization'],
      },
      {
        title: 'Amazon Advertising Agency',
        description:
          'Sponsored Products, Sponsored Brands, Sponsored Display, DSP, video, and creative execution.',
        icon: 'Megaphone',
        features: ['Amazon DSP', 'Video ads', 'Creative production', 'ROAS reporting'],
      },
      {
        title: 'Amazon Account Management',
        description:
          'Day-to-day Seller Central operations, case management, and account health monitoring.',
        icon: 'Settings',
        features: ['Case management', 'Account health', 'Brand registry', 'Catalog management'],
      },
      {
        title: 'Amazon Catalog Optimization',
        description:
          'Keyword-driven listing SEO, A+ Content, and Brand Store design for maximum conversion.',
        icon: 'FileSearch',
        features: ['Listing SEO', 'A+ Content', 'Brand Store', 'Image optimization'],
      },
    ],
  },
  {
    id: 'marketplace',
    name: 'Marketplace Onboarding',
    tagline: 'Launch across every major Indian marketplace',
    description:
      'Onboard and scale across Flipkart, Myntra, Meesho, Snapdeal, Paytm, and more. We handle registration, catalog, compliance, and first-sale execution.',
    items: [
      {
        title: 'Flipkart Onboarding',
        description:
          'Expert Flipkart seller onboarding — from registration to first sale in 7-14 days.',
        icon: 'ShoppingCart',
        features: ['Account setup', 'GST verification', 'Catalog listing', 'First-sale strategy'],
      },
      {
        title: 'Flipkart Marketing',
        description: 'Grow your Flipkart sales with targeted advertising and promotions.',
        icon: 'TrendingUp',
        features: ['Flipkart Ads', 'Promotion management', 'Listing rank', 'Brand pages'],
      },
      {
        title: 'Flipkart Account Management',
        description: 'Full-service Flipkart account operations and growth management.',
        icon: 'Settings',
        features: ['Daily operations', 'Order management', 'Returns handling', 'Performance tracking'],
      },
      {
        title: 'Myntra Onboarding',
        description: 'Launch your fashion brand on Myntra with expert onboarding support.',
        icon: 'Shirt',
        features: ['Brand approval', 'Catalog upload', 'Pricing strategy', 'Launch campaign'],
      },
      {
        title: 'Meesho Onboarding',
        description: 'Tap into social commerce with Meesho seller onboarding and catalog management.',
        icon: 'Share2',
        features: ['Seller registration', 'Catalog setup', 'Pricing optimization', 'Reseller network'],
      },
      {
        title: 'Snapdeal & Paytm',
        description: 'Expand your reach across Snapdeal and Paytm marketplace platforms.',
        icon: 'Store',
        features: ['Account setup', 'Catalog management', 'Order processing', 'Growth strategy'],
      },
    ],
  },
  {
    id: 'qcommerce',
    name: 'Quick Commerce (Q-Commerce)',
    tagline: '10-minute delivery marketplace experts',
    description:
      'Onboard and manage your brand on Blinkit, Zepto, and Swiggy Instamart across 25+ Indian cities. Dark store setup, catalog, pricing, and advertising.',
    items: [
      {
        title: 'Blinkit Onboarding',
        description: 'Launch on Blinkit with complete seller registration and dark store setup.',
        icon: 'Zap',
        features: ['Seller registration', 'Dark store setup', 'Catalog management', 'Pricing strategy'],
      },
      {
        title: 'Zepto Onboarding',
        description: 'Get your products on Zepto with full onboarding across major Indian cities.',
        icon: 'Timer',
        features: ['Account setup', 'Catalog upload', 'City expansion', 'Advertising management'],
      },
      {
        title: 'Swiggy Instamart',
        description: 'Manage your Swiggy Instamart presence with expert account operations.',
        icon: 'Truck',
        features: ['Onboarding', 'Catalog optimization', 'Promotion management', 'Performance analytics'],
      },
      {
        title: 'Q-Commerce Management',
        description: 'Full-service quick commerce management across all platforms.',
        icon: 'Package',
        features: ['Multi-platform ops', 'Inventory sync', 'Pricing optimization', 'Ad campaigns'],
      },
      {
        title: 'Dark Store Operations',
        description: 'Set up and optimize dark store operations for maximum quick-commerce efficiency.',
        icon: 'Warehouse',
        features: ['Store setup', 'Inventory planning', 'Pick-pack optimization', 'SLA management'],
      },
      {
        title: 'Q-Commerce Advertising',
        description: 'Drive visibility and sales with platform-specific quick commerce ads.',
        icon: 'Megaphone',
        features: ['Sponsored listings', 'Platform promotions', 'ROAS optimization', 'Campaign analytics'],
      },
    ],
  },
  {
    id: 'core',
    name: 'Core Services',
    tagline: 'The full-stack e-commerce engine',
    description:
      'Everything you need to run and scale an e-commerce brand — catalog, creative, operations, analytics, and brand protection across all platforms.',
    items: [
      {
        title: 'Catalog Management',
        description: 'End-to-end catalog creation, optimization, and ongoing management.',
        icon: 'FileText',
        features: ['Product listings', 'Bulk upload', 'Content quality', 'Ongoing updates'],
      },
      {
        title: 'Creative & Content',
        description: 'High-converting product images, A+ Content, and brand creative production.',
        icon: 'Image',
        features: ['Product photography', 'Infographics', 'A+ Content', 'Brand Store design'],
      },
      {
        title: 'Inventory Management',
        description: 'Smart inventory planning and FBA/warehouse optimization.',
        icon: 'Boxes',
        features: ['Demand forecasting', 'FBA planning', 'Reorder alerts', 'Multi-warehouse ops'],
      },
      {
        title: 'Brand Protection',
        description: 'Protect your brand from hijackers, counterfeiters, and MAP violations.',
        icon: 'Shield',
        features: ['Brand Registry', 'MAP enforcement', 'Hijacker removal', 'Counterfeit takedowns'],
      },
      {
        title: 'Analytics & Reporting',
        description: 'Comprehensive dashboards and performance reporting across all channels.',
        icon: 'BarChart3',
        features: ['Sales dashboards', 'Ad performance', 'Inventory reports', 'Custom KPIs'],
      },
      {
        title: 'D2C & Website',
        description: 'Build and scale your direct-to-consumer brand presence.',
        icon: 'Globe',
        features: ['Shopify setup', 'Website management', 'D2C strategy', 'Brand storytelling'],
      },
    ],
  },
  {
    id: 'international',
    name: 'International Services',
    tagline: 'Expand to 15+ global marketplaces',
    description:
      'Take your brand global with our international expansion services. Amazon USA, UAE, UK, EU, and 15+ countries with full IOR and compliance support.',
    items: [
      {
        title: 'Amazon USA',
        description: 'Launch and scale on Amazon.com with full US marketplace operations.',
        icon: 'Flag',
        features: ['US account setup', 'FBA export', 'PPC management', 'Compliance support'],
      },
      {
        title: 'Amazon UAE',
        description: 'Expand to the Middle East with Amazon.ae onboarding and management.',
        icon: 'Flag',
        features: ['UAE registration', 'Catalog localization', 'Advertising', 'Logistics'],
      },
      {
        title: 'Amazon UK & EU',
        description: 'Enter European markets with Amazon UK, DE, FR, IT, and ES operations.',
        icon: 'Flag',
        features: ['VAT registration', 'Pan-EU FBA', 'Localization', 'Compliance'],
      },
      {
        title: 'Import Export Code (IEC)',
        description: 'Get your IEC registration for seamless international trade operations.',
        icon: 'FileCheck',
        features: ['IEC application', 'Documentation', 'Compliance advisory', 'Renewal support'],
      },
      {
        title: 'Importer of Record (IOR)',
        description: 'End-to-end IOR services, compliance management, and international operations.',
        icon: 'Ship',
        features: ['IOR services', 'Customs compliance', 'Documentation', 'Logistics coordination'],
      },
      {
        title: 'Global Sales Strategy',
        description: 'Strategic planning for multi-country marketplace expansion.',
        icon: 'Globe',
        features: ['Market research', 'Entry strategy', 'Platform selection', 'Growth roadmap'],
      },
    ],
  },
  {
    id: 'gem',
    name: 'Government & GeM',
    tagline: 'Government e-marketplace specialists',
    description:
      'Sell on the Government e-Marketplace (GeM) with complete onboarding, tender management, and ongoing account support.',
    items: [
      {
        title: 'GeM Onboarding',
        description: 'Complete GeM seller registration and profile setup.',
        icon: 'Landmark',
        features: ['Registration', 'Profile setup', 'Document verification', 'Catalog upload'],
      },
      {
        title: 'GeM Tender Management',
        description: 'Bid on and win GeM tenders with expert tender management.',
        icon: 'FileCheck',
        features: ['Tender discovery', 'Bid preparation', 'Pricing strategy', 'Submission support'],
      },
      {
        title: 'GeM Account Management',
        description: 'Ongoing GeM account operations and order fulfillment.',
        icon: 'Settings',
        features: ['Order management', 'Catalog updates', 'Compliance', 'Performance tracking'],
      },
      {
        title: 'GeM Audit & Compliance',
        description: 'Stay compliant with GeM regulations and audit requirements.',
        icon: 'ShieldCheck',
        features: ['Compliance audit', 'Documentation', 'Regulatory updates', 'Risk mitigation'],
      },
    ],
  },
];

export interface CaseStudy {
  title: string;
  category: string;
  metric: string;
  metricLabel: string;
  description: string;
  gradient: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Fashion Brand Scale-Up',
    category: 'Fashion',
    metric: '420%',
    metricLabel: 'Revenue growth in 12 months',
    description:
      'A premium fashion brand scaled from ₹50L to ₹2.6Cr monthly revenue on Amazon and Myntra through aggressive PPC, A+ Content, and inventory optimization.',
    gradient: 'from-secondary-500/15 to-accent-500/15',
  },
  {
    title: 'FMCG Quick Commerce Launch',
    category: 'FMCG',
    metric: '70+',
    metricLabel: 'Blinkit stores activated',
    description:
      'A FMCG brand launched across Blinkit, Zepto, and Instamart in 25+ cities, achieving ₹1.2Cr monthly Q-commerce revenue within 6 months.',
    gradient: 'from-accent-400/15 to-secondary-400/15',
  },
  {
    title: 'Electronics Amazon Dominance',
    category: 'Electronics',
    metric: '3.2x',
    metricLabel: 'ROAS achieved',
    description:
      'An electronics brand achieved 3.2x ROAS with ACOS under 15% through a complete PPC restructure and catalog optimization on Amazon India.',
    gradient: 'from-primary-500/15 to-secondary-600/15',
  },
  {
    title: 'Health & Beauty Global Expansion',
    category: 'Beauty',
    metric: '15+',
    metricLabel: 'Countries launched',
    description:
      'A beauty brand expanded from India to Amazon USA, UAE, UK, and 12+ EU markets with full IOR support, achieving $2M+ in international revenue.',
    gradient: 'from-secondary-400/15 to-accent-500/15',
  },
  {
    title: 'Home Decor Flipkart Growth',
    category: 'Home',
    metric: '280%',
    metricLabel: 'Flipkart sales increase',
    description:
      'A home decor brand grew Flipkart revenue by 280% through optimized listings, Flipkart Ads management, and strategic promotional campaigns.',
    gradient: 'from-accent-500/15 to-secondary-500/15',
  },
  {
    title: 'Pharma GeM Success',
    category: 'Pharma',
    metric: '₹4.5Cr',
    metricLabel: 'GeM tender value won',
    description:
      'A pharmaceutical company won ₹4.5Cr in GeM tenders through expert bid preparation, compliance management, and strategic pricing.',
    gradient: 'from-primary-400/15 to-secondary-500/15',
  },
];

export interface Resource {
  title: string;
  category: string;
  description: string;
  readTime: string;
}

export const resources: Resource[] = [
  {
    title: 'How to Sell on Amazon India in 2026',
    category: 'Amazon Guide',
    description: 'Complete step-by-step guide to launching and scaling your brand on Amazon India.',
    readTime: '12 min read',
  },
  {
    title: 'Flipkart Seller Onboarding Complete Guide',
    category: 'Marketplace Guide',
    description: 'Everything you need to know about registering and selling on Flipkart.',
    readTime: '10 min read',
  },
  {
    title: 'Quick Commerce India: Blinkit, Zepto, Instamart',
    category: 'Q-Commerce Guide',
    description: 'The definitive guide to launching your brand on quick commerce platforms.',
    readTime: '15 min read',
  },
  {
    title: 'Amazon A+ Content That Converts',
    category: 'Amazon Guide',
    description: 'Step-by-step guide to setting up high-converting Amazon A+ Content modules.',
    readTime: '8 min read',
  },
  {
    title: 'Amazon PPC Campaign Architecture',
    category: 'Advertising Guide',
    description: 'How to structure your Amazon PPC campaigns for maximum ROAS and scale.',
    readTime: '14 min read',
  },
  {
    title: 'GeM Seller Registration Guide',
    category: 'Government Guide',
    description: 'Complete guide to registering and winning tenders on the Government e-Marketplace.',
    readTime: '11 min read',
  },
  {
    title: 'International Expansion Playbook',
    category: 'Global Guide',
    description: 'How to expand your brand to Amazon USA, UAE, UK, and 15+ countries.',
    readTime: '18 min read',
  },
  {
    title: 'Flipkart Shopsy Complete Seller Guide',
    category: 'Marketplace Guide',
    description: 'Tap into social commerce with Flipkart Shopsy reseller platform.',
    readTime: '9 min read',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder',
    company: 'Premium Apparel Brand',
    quote:
      'Ecom Services transformed our Amazon presence. We went from ₹50L to ₹2.6Cr monthly in under a year. Their PPC team is exceptional.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director',
    company: 'FMCG Group',
    quote:
      'Their quick commerce expertise helped us launch across Blinkit, Zepto, and Instamart in record time. Truly full-stack service.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'CEO',
    company: 'Electronics Brand',
    quote:
      'The team achieved 3.2x ROAS on our Amazon ads with ACOS under 15%. Best agency partnership we have had in 10 years.',
    rating: 5,
  },
  {
    name: 'Anita Desai',
    role: 'Brand Head',
    company: 'Beauty & Wellness',
    quote:
      'They handled our entire international expansion to USA, UAE, and UK. The IOR support was seamless and professional.',
    rating: 5,
  },
];

export interface Stat {
  value: string;
  label: string;
  sublabel: string;
}

export const stats: Stat[] = [
  { value: '500+', label: 'Brands Managed', sublabel: 'Across multiple industries' },
  { value: '₹1000Cr+', label: 'GMV Delivered', sublabel: 'For our clients' },
  { value: '340%', label: 'Avg. Revenue Growth', sublabel: 'Within 12 months' },
  { value: '95%', label: 'Client Retention', sublabel: 'Highest in the industry' },
];

export interface Platform {
  name: string;
  icon: string;
}

export const platforms: Platform[] = [
  { name: 'Amazon', icon: 'ShoppingBag' },
  { name: 'Flipkart', icon: 'ShoppingCart' },
  { name: 'Myntra', icon: 'Shirt' },
  { name: 'Blinkit', icon: 'Zap' },
  { name: 'Zepto', icon: 'Timer' },
  { name: 'Instamart', icon: 'Truck' },
  { name: 'Meesho', icon: 'Share2' },
  { name: 'GeM', icon: 'Landmark' },
  { name: 'Snapdeal', icon: 'Store' },
  { name: 'Paytm', icon: 'CreditCard' },
  { name: 'Amazon USA', icon: 'Flag' },
  { name: 'Amazon UAE', icon: 'Flag' },
  { name: 'Amazon UK', icon: 'Flag' },
  { name: 'Amazon EU', icon: 'Flag' },
];

export interface City {
  name: string;
  services: string[];
}

export const cities: City[] = [
  { name: 'Delhi NCR', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto', 'GeM'] },
  { name: 'Mumbai', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto', 'Instamart'] },
  { name: 'Bangalore', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto', 'Instamart'] },
  { name: 'Hyderabad', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto'] },
  { name: 'Pune', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto'] },
  { name: 'Chennai', services: ['Amazon', 'Flipkart', 'Blinkit', 'Instamart'] },
  { name: 'Kolkata', services: ['Amazon', 'Flipkart', 'Blinkit', 'Zepto'] },
  { name: 'Ahmedabad', services: ['Amazon', 'Flipkart', 'Blinkit'] },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: 'What is Amazon SPN and why does it matter?',
    answer:
      'Amazon SPN (Service Provider Network) is Amazon\'s official directory of verified third-party service providers who meet strict quality standards. We are one of the few SPN verified agencies in India, meaning our processes have been vetted by Amazon for marketplace management, advertising, and catalog optimization.',
  },
  {
    question: 'How quickly can you onboard my brand on a new marketplace?',
    answer:
      'Most marketplace onboarding takes 7-14 days from registration to first sale. Quick commerce platforms like Blinkit and Zepto can be activated even faster depending on your product category and documentation readiness.',
  },
  {
    question: 'Do you work with brands outside India?',
    answer:
      'Yes. We manage international expansion to Amazon USA, UAE, UK, EU, and 15+ countries. Our IOR (Importer of Record) services and compliance team handle the full international operations end-to-end.',
  },
  {
    question: 'What is your average advertising performance?',
    answer:
      'Our Amazon PPC campaigns achieve an average ACOS under 18% with 3-5x ROAS across 500+ brands. We manage all ad formats including Sponsored Products, Sponsored Brands, Sponsored Display, and Amazon DSP.',
  },
  {
    question: 'Can you manage multiple marketplaces simultaneously?',
    answer:
      'Absolutely. We specialize in multi-marketplace management across Amazon, Flipkart, Myntra, Meesho, Blinkit, Zepto, Swiggy Instamart, GeM, and 15+ international platforms — all from a single dedicated team.',
  },
  {
    question: 'How do I get started with a free audit?',
    answer:
      'Simply reach out via our contact page or call us. We deliver a comprehensive marketplace audit and growth plan within 24 hours at no cost and no commitment.',
  },
];
