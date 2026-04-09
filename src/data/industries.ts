export interface IndustryData {
  id: string;
  name: string;
  icon: string;
  description: string;
  keywords: string[];
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  stats: Array<{ label: string; value: string; change?: string }>;
  features: Array<{ title: string; desc: string; icon: string }>;
  services: Array<{ name: string; desc: string; price?: string }>;
  testimonials: Array<{ name: string; role: string; text: string; avatar: string }>;
  team: Array<{ name: string; role: string; avatar: string }>;
  faq: Array<{ q: string; a: string }>;
  navLinks: string[];
  primaryColor: string;
}

export const industries: IndustryData[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: '🏥',
    description: 'Medical & health services platform',
    keywords: ['health', 'medical', 'hospital', 'clinic', 'doctor', 'patient', 'healthcare', 'wellness', 'pharma'],
    hero: {
      headline: 'Your Health, Our Priority',
      subheadline: 'Comprehensive healthcare solutions connecting patients with world-class medical professionals.',
      cta: 'Book Appointment',
    },
    stats: [
      { label: 'Patients Served', value: '2.4M+', change: '+18%' },
      { label: 'Doctors', value: '12,000', change: '+5%' },
      { label: 'Hospitals', value: '450+', change: '+12%' },
      { label: 'Satisfaction Rate', value: '98.2%', change: '+2%' },
    ],
    features: [
      { title: 'Telemedicine', desc: 'Consult doctors from the comfort of your home via video call.', icon: '📱' },
      { title: 'Lab Results', desc: 'Receive and track your lab results digitally in real time.', icon: '🧪' },
      { title: 'Prescriptions', desc: 'Get e-prescriptions delivered directly to your pharmacy.', icon: '💊' },
      { title: 'Health Records', desc: 'Secure digital health records accessible anytime, anywhere.', icon: '📋' },
      { title: 'AI Diagnostics', desc: 'AI-powered preliminary diagnostics to guide your consultation.', icon: '🤖' },
      { title: '24/7 Support', desc: 'Round-the-clock medical support and emergency assistance.', icon: '🚑' },
    ],
    services: [
      { name: 'General Consultation', desc: 'Meet with a general practitioner for routine checkups.', price: '$49/visit' },
      { name: 'Specialist Referral', desc: 'Connect with specialist doctors across 50+ specialties.', price: '$99/visit' },
      { name: 'Mental Health', desc: 'Therapy, counseling, and psychiatric services.', price: '$79/session' },
      { name: 'Health Screening', desc: 'Comprehensive annual health screening packages.', price: '$199/year' },
    ],
    testimonials: [
      { name: 'Sarah Mitchell', role: 'Patient', text: 'The telehealth service saved me so much time. I got diagnosed and treated within 30 minutes!', avatar: 'SM' },
      { name: 'Dr. James Wong', role: 'Cardiologist', text: 'The platform makes managing patient records and appointments incredibly efficient.', avatar: 'JW' },
      { name: 'Emily Chen', role: 'Patient', text: 'Having all my health records in one place gives me such peace of mind.', avatar: 'EC' },
    ],
    team: [
      { name: 'Dr. Aisha Patel', role: 'Chief Medical Officer', avatar: 'AP' },
      { name: 'Dr. Robert Kim', role: 'Head of Surgery', avatar: 'RK' },
      { name: 'Dr. Maria Santos', role: 'Director of Nursing', avatar: 'MS' },
      { name: 'Dr. James Liu', role: 'Head of Cardiology', avatar: 'JL' },
    ],
    faq: [
      { q: 'How do I book an appointment?', a: 'You can book online through our app, call our 24/7 helpline, or visit any of our clinics.' },
      { q: 'Are my health records secure?', a: 'Yes, all records are encrypted and HIPAA-compliant.' },
      { q: 'Can I consult a specialist online?', a: 'Absolutely! We offer telemedicine with over 50 specialties.' },
    ],
    navLinks: ['Home', 'Services', 'Doctors', 'Appointments', 'Records', 'Support'],
    primaryColor: '#16a34a',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    icon: '🛍️',
    description: 'Online retail & shopping platform',
    keywords: ['shop', 'store', 'ecommerce', 'retail', 'shopping', 'buy', 'sell', 'product', 'marketplace'],
    hero: {
      headline: 'Shop the Future, Today',
      subheadline: 'Discover millions of products from top brands delivered straight to your door.',
      cta: 'Start Shopping',
    },
    stats: [
      { label: 'Products', value: '5M+', change: '+22%' },
      { label: 'Happy Customers', value: '8.2M', change: '+31%' },
      { label: 'Daily Orders', value: '125K', change: '+15%' },
      { label: 'Satisfaction', value: '4.9★', change: '+0.2' },
    ],
    features: [
      { title: 'Fast Delivery', desc: 'Same-day and next-day delivery across major cities.', icon: '🚀' },
      { title: 'Easy Returns', desc: '30-day hassle-free return policy on all items.', icon: '↩️' },
      { title: 'Secure Payments', desc: 'Bank-grade security for all your transactions.', icon: '🔐' },
      { title: 'Live Tracking', desc: 'Real-time order tracking from warehouse to doorstep.', icon: '📍' },
      { title: 'Wishlist', desc: 'Save and share your favorite items with friends.', icon: '❤️' },
      { title: 'Flash Sales', desc: 'Exclusive deals and lightning discounts every day.', icon: '⚡' },
    ],
    services: [
      { name: 'Standard Shipping', desc: '3–5 business days delivery.', price: 'Free over $50' },
      { name: 'Express Shipping', desc: 'Next-day delivery before 10 AM.', price: '$9.99' },
      { name: 'Premium Membership', desc: 'Free shipping, early access to sales, exclusive deals.', price: '$79/year' },
      { name: 'Business Account', desc: 'Bulk orders, invoicing, and dedicated account manager.', price: 'Custom' },
    ],
    testimonials: [
      { name: 'Jake Morrison', role: 'Regular Customer', text: 'Orders arrive so fast and the product quality is always top-notch. Love this store!', avatar: 'JM' },
      { name: 'Priya Nair', role: 'Fashion Buyer', text: 'The variety of products and brands available is unmatched. My go-to shopping destination!', avatar: 'PN' },
      { name: 'Carlos Rivera', role: 'Tech Enthusiast', text: 'Found the best deals on electronics here. Customer service is responsive and helpful.', avatar: 'CR' },
    ],
    team: [
      { name: 'Lisa Park', role: 'Head of Product', avatar: 'LP' },
      { name: 'Tom Bradley', role: 'Logistics Director', avatar: 'TB' },
      { name: 'Ana Reyes', role: 'Customer Success', avatar: 'AR' },
      { name: 'Mark Johnson', role: 'CTO', avatar: 'MJ' },
    ],
    faq: [
      { q: 'How long does shipping take?', a: 'Standard delivery is 3–5 business days; express delivery is next day.' },
      { q: 'Can I return a product?', a: 'Yes, we offer 30-day hassle-free returns on all products.' },
      { q: 'Are my payment details safe?', a: 'Yes, all transactions are secured with 256-bit encryption.' },
    ],
    navLinks: ['Home', 'Products', 'Categories', 'Deals', 'Cart', 'Account'],
    primaryColor: '#f59e0b',
  },
  {
    id: 'finance',
    name: 'Finance & Banking',
    icon: '🏦',
    description: 'Financial services & banking platform',
    keywords: ['finance', 'bank', 'fintech', 'money', 'investment', 'trading', 'payment', 'loan', 'crypto'],
    hero: {
      headline: 'Your Money, Simplified',
      subheadline: 'Smart banking, investing, and financial management tools for modern life.',
      cta: 'Open Account',
    },
    stats: [
      { label: 'Assets Under Management', value: '$42B', change: '+14%' },
      { label: 'Active Users', value: '3.8M', change: '+28%' },
      { label: 'Daily Transactions', value: '$890M', change: '+9%' },
      { label: 'Uptime', value: '99.99%', change: '—' },
    ],
    features: [
      { title: 'Smart Investing', desc: 'AI-powered portfolio management and market insights.', icon: '📈' },
      { title: 'Instant Transfers', desc: 'Send money globally in seconds with zero fees.', icon: '💸' },
      { title: 'Budget Tracking', desc: 'Automatic spending categorization and budget alerts.', icon: '📊' },
      { title: 'Crypto Trading', desc: 'Buy, sell, and hold 200+ cryptocurrencies safely.', icon: '₿' },
      { title: 'Loans & Credit', desc: 'Instant approval for personal and business loans.', icon: '💳' },
      { title: 'Tax Reports', desc: 'Auto-generated tax reports and financial statements.', icon: '📄' },
    ],
    services: [
      { name: 'Personal Account', desc: 'Free checking and savings with premium card.', price: 'Free' },
      { name: 'Premium Plan', desc: 'Higher limits, travel insurance, priority support.', price: '$15/mo' },
      { name: 'Business Account', desc: 'Multi-user, invoicing, payroll, and analytics.', price: '$49/mo' },
      { name: 'Wealth Management', desc: 'Dedicated advisor and custom investment strategy.', price: 'Custom' },
    ],
    testimonials: [
      { name: 'David Lee', role: 'Small Business Owner', text: 'Managing business finances has never been easier. The real-time dashboard is a game-changer.', avatar: 'DL' },
      { name: 'Sophie Turner', role: 'Investor', text: 'The investment tools are incredibly powerful yet easy to use. My portfolio is up 40% this year!', avatar: 'ST' },
      { name: 'Michael Brown', role: 'Freelancer', text: 'International transfers are instant and fee-free. Perfect for my global client base.', avatar: 'MB' },
    ],
    team: [
      { name: 'Rachel Green', role: 'Chief Financial Officer', avatar: 'RG' },
      { name: 'Nathan Ford', role: 'Head of Risk', avatar: 'NF' },
      { name: 'Isabella Moore', role: 'Head of Compliance', avatar: 'IM' },
      { name: 'Alex Chen', role: 'CTO', avatar: 'AC' },
    ],
    faq: [
      { q: 'Is my money insured?', a: 'Yes, deposits are insured up to $250,000 by the FDIC.' },
      { q: 'How do I transfer money?', a: 'Transfer instantly via the app with zero fees domestically.' },
      { q: 'Are there hidden fees?', a: 'No. We believe in transparent, fee-free banking for personal accounts.' },
    ],
    navLinks: ['Home', 'Accounts', 'Invest', 'Loans', 'Analytics', 'Support'],
    primaryColor: '#1d4ed8',
  },
  {
    id: 'education',
    name: 'Education',
    icon: '🎓',
    description: 'E-learning & educational platform',
    keywords: ['education', 'learn', 'course', 'school', 'university', 'edtech', 'lms', 'training', 'study'],
    hero: {
      headline: 'Learn Without Limits',
      subheadline: 'World-class courses from top instructors. Learn at your own pace, anywhere in the world.',
      cta: 'Explore Courses',
    },
    stats: [
      { label: 'Courses', value: '18,000+', change: '+40%' },
      { label: 'Students', value: '12M+', change: '+55%' },
      { label: 'Instructors', value: '24,000', change: '+20%' },
      { label: 'Completion Rate', value: '87%', change: '+5%' },
    ],
    features: [
      { title: 'Expert Instructors', desc: 'Learn from industry professionals and certified experts.', icon: '👨‍🏫' },
      { title: 'Live Sessions', desc: 'Interactive live classes with Q&A and real-time feedback.', icon: '📹' },
      { title: 'Certificates', desc: 'Earn industry-recognized certificates upon completion.', icon: '🏆' },
      { title: 'Offline Access', desc: 'Download courses and learn without internet connection.', icon: '📥' },
      { title: 'AI Tutor', desc: 'Personalized AI learning assistant available 24/7.', icon: '🤖' },
      { title: 'Peer Learning', desc: 'Collaborate with a global community of learners.', icon: '🌍' },
    ],
    services: [
      { name: 'Free Plan', desc: 'Access 500+ free courses with basic features.', price: 'Free' },
      { name: 'Pro Plan', desc: 'Unlimited courses, certificates, and offline access.', price: '$29/mo' },
      { name: 'Team Plan', desc: 'Corporate learning for teams with analytics dashboard.', price: '$99/mo' },
      { name: 'Enterprise', desc: 'Custom LMS, white-label, dedicated account manager.', price: 'Custom' },
    ],
    testimonials: [
      { name: 'Amara Johnson', role: 'Software Engineer', text: 'Completed a full-stack course and landed my dream job within 3 months. Incredible platform!', avatar: 'AJ' },
      { name: 'Kenji Tanaka', role: 'Product Manager', text: 'The quality of instruction and course content is on par with top universities.', avatar: 'KT' },
      { name: 'Fatima Al-Rashid', role: 'Data Scientist', text: 'I love that I can learn at my own pace and still get a recognized certificate.', avatar: 'FA' },
    ],
    team: [
      { name: 'Prof. Linda Hayes', role: 'Head of Curriculum', avatar: 'LH' },
      { name: 'Dr. Raj Patel', role: 'Learning Experience', avatar: 'RP' },
      { name: 'Sarah Kim', role: 'Student Success', avatar: 'SK' },
      { name: 'Omar Hassan', role: 'Tech Lead', avatar: 'OH' },
    ],
    faq: [
      { q: 'Are certificates recognized by employers?', a: 'Yes, our certificates are recognized by thousands of top employers globally.' },
      { q: 'Can I learn at my own pace?', a: 'Absolutely! All pre-recorded courses are available on-demand 24/7.' },
      { q: 'Is there a free trial?', a: 'Yes, you can access 500+ free courses with no credit card required.' },
    ],
    navLinks: ['Home', 'Courses', 'Instructors', 'Pricing', 'Community', 'Blog'],
    primaryColor: '#7c3aed',
  },
  {
    id: 'saas',
    name: 'SaaS / Technology',
    icon: '🚀',
    description: 'Software as a Service platform',
    keywords: ['saas', 'software', 'tech', 'app', 'platform', 'startup', 'api', 'cloud', 'tool'],
    hero: {
      headline: 'Build Faster. Scale Smarter.',
      subheadline: 'The all-in-one platform that helps modern teams ship products, manage workflows, and grow revenue.',
      cta: 'Start Free Trial',
    },
    stats: [
      { label: 'Active Users', value: '420K+', change: '+62%' },
      { label: 'Uptime', value: '99.97%', change: '—' },
      { label: 'Integrations', value: '300+', change: '+80' },
      { label: 'NPS Score', value: '72', change: '+8' },
    ],
    features: [
      { title: 'Workflow Automation', desc: 'Automate repetitive tasks and streamline your operations.', icon: '⚡' },
      { title: 'Real-time Analytics', desc: 'Deep insights into your product usage and user behavior.', icon: '📊' },
      { title: 'Team Collaboration', desc: 'Built-in tools for seamless team communication and handoffs.', icon: '🤝' },
      { title: 'API-First', desc: 'Powerful REST and GraphQL APIs with comprehensive documentation.', icon: '🔌' },
      { title: 'Role Management', desc: 'Granular permissions and role-based access control.', icon: '🔐' },
      { title: 'White-label', desc: 'Fully customizable branding for your enterprise clients.', icon: '🎨' },
    ],
    services: [
      { name: 'Starter', desc: 'Up to 5 users, core features, community support.', price: '$19/mo' },
      { name: 'Growth', desc: 'Up to 25 users, advanced analytics, priority support.', price: '$79/mo' },
      { name: 'Scale', desc: 'Unlimited users, white-label, dedicated CSM.', price: '$299/mo' },
      { name: 'Enterprise', desc: 'Custom deployment, SLA, security review, custom pricing.', price: 'Custom' },
    ],
    testimonials: [
      { name: 'Alex Rivera', role: 'CTO at Nexus', text: 'Reduced our infrastructure cost by 40% and sped up deployment by 10x. Absolutely transformative.', avatar: 'AR' },
      { name: 'Maya Patel', role: 'PM at Growthly', text: 'The analytics alone are worth the price. Our team now ships 3x faster.', avatar: 'MP' },
      { name: 'Sean O\'Brien', role: 'Founder at Loop', text: 'Onboarded in one day. The API docs are exceptional and the support team is world-class.', avatar: 'SO' },
    ],
    team: [
      { name: 'Jennifer Wu', role: 'CEO & Co-founder', avatar: 'JW' },
      { name: 'Marcus Bell', role: 'CTO & Co-founder', avatar: 'MB' },
      { name: 'Priya Shah', role: 'VP of Product', avatar: 'PS' },
      { name: 'Derek Stone', role: 'VP of Engineering', avatar: 'DS' },
    ],
    faq: [
      { q: 'Is there a free trial?', a: 'Yes, 14-day free trial with full access, no credit card needed.' },
      { q: 'How does pricing work?', a: 'Monthly or annual billing. Annual saves 20%. Cancel anytime.' },
      { q: 'Do you offer enterprise plans?', a: 'Yes, with custom SLAs, dedicated support, and security reviews.' },
    ],
    navLinks: ['Home', 'Features', 'Pricing', 'Docs', 'Blog', 'Dashboard'],
    primaryColor: '#6366f1',
  },
];

export function detectIndustry(prompt: string): IndustryData {
  const lower = prompt.toLowerCase();
  for (const industry of industries) {
    if (industry.keywords.some(kw => lower.includes(kw))) {
      return industry;
    }
  }
  return industries[4]; // Default to SaaS
}

export function generateCustomIndustry(prompt: string): IndustryData {
  const name = prompt.length > 30 ? prompt.substring(0, 30) + '...' : prompt;
  return {
    ...industries[4],
    id: 'custom',
    name: name,
    icon: '🏢',
    description: prompt,
    hero: {
      headline: `Transform Your ${name} Business`,
      subheadline: `Innovative solutions tailored for the ${name} industry. Powerful tools to help you grow faster.`,
      cta: 'Get Started',
    },
  };
}
