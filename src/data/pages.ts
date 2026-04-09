export interface PageInfo {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
}

export const pagesList: PageInfo[] = [
  { id: 'landing', name: 'Landing / Hero', icon: '🏠', category: 'Marketing', description: 'Hero section with CTA and features overview' },
  { id: 'about', name: 'About Us', icon: '🏢', category: 'Marketing', description: 'Company story, mission, and values' },
  { id: 'services', name: 'Services', icon: '⚙️', category: 'Marketing', description: 'Service offerings and packages' },
  { id: 'pricing', name: 'Pricing', icon: '💰', category: 'Marketing', description: 'Pricing tiers and feature comparison' },
  { id: 'contact', name: 'Contact', icon: '📞', category: 'Marketing', description: 'Contact form and location info' },
  { id: 'team', name: 'Team', icon: '👥', category: 'Marketing', description: 'Team members and leadership' },
  { id: 'portfolio', name: 'Portfolio / Gallery', icon: '🖼️', category: 'Marketing', description: 'Work showcase and case studies' },
  { id: 'blog', name: 'Blog / News', icon: '📝', category: 'Marketing', description: 'Blog listing with articles' },
  { id: 'blog-post', name: 'Blog Post', icon: '📖', category: 'Marketing', description: 'Single article detail page' },
  { id: 'faq', name: 'FAQ', icon: '❓', category: 'Marketing', description: 'Frequently asked questions accordion' },
  { id: 'dashboard', name: 'Dashboard', icon: '📊', category: 'App', description: 'Main app overview with stats and charts' },
  { id: 'analytics', name: 'Analytics', icon: '📈', category: 'App', description: 'Detailed analytics and data visualization' },
  { id: 'reports', name: 'Reports', icon: '📋', category: 'App', description: 'Report generation and export' },
  { id: 'users', name: 'User Management', icon: '👤', category: 'App', description: 'Admin user list and management' },
  { id: 'products', name: 'Products / Catalog', icon: '📦', category: 'App', description: 'Product grid with filters and search' },
  { id: 'product-detail', name: 'Product Detail', icon: '🔍', category: 'App', description: 'Single product page with details' },
  { id: 'cart', name: 'Shopping Cart', icon: '🛒', category: 'App', description: 'Cart with items and total summary' },
  { id: 'checkout', name: 'Checkout', icon: '💳', category: 'App', description: 'Payment and shipping form' },
  { id: 'orders', name: 'Orders / Bookings', icon: '📦', category: 'App', description: 'Order history and status tracking' },
  { id: 'invoice', name: 'Invoice', icon: '🧾', category: 'App', description: 'Invoice detail and PDF export' },
  { id: 'profile', name: 'User Profile', icon: '🧑', category: 'Account', description: 'User profile and account info' },
  { id: 'settings', name: 'Settings', icon: '⚙️', category: 'Account', description: 'App preferences and account settings' },
  { id: 'notifications', name: 'Notifications', icon: '🔔', category: 'Account', description: 'Notification center and preferences' },
  { id: 'login', name: 'Login', icon: '🔑', category: 'Auth', description: 'Sign in form with social login options' },
  { id: 'signup', name: 'Sign Up', icon: '✅', category: 'Auth', description: 'Registration form with validation' },
  { id: 'forgot-password', name: 'Forgot Password', icon: '🔓', category: 'Auth', description: 'Password reset flow' },
  { id: 'error-404', name: '404 Error', icon: '🚫', category: 'Utility', description: 'Page not found error page' },
  { id: 'support', name: 'Support / Help', icon: '💬', category: 'Utility', description: 'Help center and live chat' },
  { id: 'testimonials', name: 'Testimonials', icon: '⭐', category: 'Marketing', description: 'Customer reviews and ratings' },
  { id: 'features', name: 'Features', icon: '✨', category: 'Marketing', description: 'Detailed feature showcase' },
];

export const pageCategories = ['All', 'Marketing', 'App', 'Account', 'Auth', 'Utility'];
