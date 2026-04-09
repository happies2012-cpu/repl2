export interface Theme {
  id: string;
  name: string;
  tagline: string;
  description: string;
  style: 'dark-glass' | 'corporate' | 'minimal' | 'vibrant' | 'nature';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    bgSecondary: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    gradient: string;
    gradientFrom: string;
    gradientTo: string;
    gradientVia?: string;
  };
  font: string;
  radius: string;
  shadow: string;
  preview: {
    emoji: string;
    bgClass: string;
    cardClass: string;
    badgeClass: string;
    btnClass: string;
    textClass: string;
    mutedClass: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'midnight-dark',
    name: 'Midnight Dark',
    tagline: 'Glass & Glow',
    description: 'Deep dark glassmorphism with purple & indigo accents. Premium feel with blur layers and neon glow effects.',
    style: 'dark-glass',
    colors: {
      primary: '#a855f7',
      secondary: '#6366f1',
      accent: '#06b6d4',
      bg: '#060610',
      bgSecondary: '#0d0d1a',
      surface: 'rgba(255,255,255,0.06)',
      text: '#f1f5f9',
      textMuted: '#94a3b8',
      border: 'rgba(255,255,255,0.1)',
      gradient: 'linear-gradient(135deg, #a855f7, #6366f1, #06b6d4)',
      gradientFrom: '#a855f7',
      gradientTo: '#06b6d4',
      gradientVia: '#6366f1',
    },
    font: 'font-sans',
    radius: 'rounded-2xl',
    shadow: 'shadow-2xl shadow-purple-500/20',
    preview: {
      emoji: '🌙',
      bgClass: 'bg-gradient-to-br from-[#060610] via-[#0d0d1a] to-[#0a0a18]',
      cardClass: 'bg-white/5 backdrop-blur-xl border border-white/10',
      badgeClass: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
      btnClass: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white',
      textClass: 'text-white',
      mutedClass: 'text-slate-400',
    },
  },
  {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    tagline: 'Clean & Professional',
    description: 'Clean, trustworthy blue corporate design. Perfect for B2B, finance, and enterprise applications.',
    style: 'corporate',
    colors: {
      primary: '#1d4ed8',
      secondary: '#0284c7',
      accent: '#f59e0b',
      bg: '#f8fafc',
      bgSecondary: '#f1f5f9',
      surface: '#ffffff',
      text: '#0f172a',
      textMuted: '#64748b',
      border: '#e2e8f0',
      gradient: 'linear-gradient(135deg, #1d4ed8, #0284c7)',
      gradientFrom: '#1d4ed8',
      gradientTo: '#0284c7',
    },
    font: 'font-sans',
    radius: 'rounded-lg',
    shadow: 'shadow-lg shadow-blue-900/10',
    preview: {
      emoji: '💼',
      bgClass: 'bg-gradient-to-br from-slate-50 to-blue-50',
      cardClass: 'bg-white border border-slate-200 shadow-sm',
      badgeClass: 'bg-blue-100 text-blue-800',
      btnClass: 'bg-blue-700 text-white',
      textClass: 'text-slate-900',
      mutedClass: 'text-slate-500',
    },
  },
  {
    id: 'pure-minimal',
    name: 'Pure Minimal',
    tagline: 'Less is More',
    description: 'Ultra-minimal design with generous whitespace and sharp typography. Timeless and elegant.',
    style: 'minimal',
    colors: {
      primary: '#18181b',
      secondary: '#3f3f46',
      accent: '#f97316',
      bg: '#ffffff',
      bgSecondary: '#fafafa',
      surface: '#f4f4f5',
      text: '#09090b',
      textMuted: '#71717a',
      border: '#e4e4e7',
      gradient: 'linear-gradient(135deg, #18181b, #3f3f46)',
      gradientFrom: '#18181b',
      gradientTo: '#3f3f46',
    },
    font: 'font-sans',
    radius: 'rounded-md',
    shadow: 'shadow-sm',
    preview: {
      emoji: '⬜',
      bgClass: 'bg-white',
      cardClass: 'bg-zinc-50 border border-zinc-200',
      badgeClass: 'bg-zinc-100 text-zinc-700 border border-zinc-300',
      btnClass: 'bg-zinc-900 text-white',
      textClass: 'text-zinc-900',
      mutedClass: 'text-zinc-500',
    },
  },
  {
    id: 'vibrant-gradient',
    name: 'Vibrant Gradient',
    tagline: 'Bold & Electric',
    description: 'High-energy gradient design with electric colors. Ideal for startups, creative agencies, and consumer apps.',
    style: 'vibrant',
    colors: {
      primary: '#f43f5e',
      secondary: '#ec4899',
      accent: '#fbbf24',
      bg: '#0f0014',
      bgSecondary: '#1a0020',
      surface: 'rgba(244,63,94,0.1)',
      text: '#fff7ed',
      textMuted: '#fda4af',
      border: 'rgba(244,63,94,0.2)',
      gradient: 'linear-gradient(135deg, #f43f5e, #ec4899, #fbbf24)',
      gradientFrom: '#f43f5e',
      gradientTo: '#fbbf24',
      gradientVia: '#ec4899',
    },
    font: 'font-display',
    radius: 'rounded-3xl',
    shadow: 'shadow-2xl shadow-pink-500/30',
    preview: {
      emoji: '🌈',
      bgClass: 'bg-gradient-to-br from-[#0f0014] via-[#1a0020] to-[#14000a]',
      cardClass: 'bg-pink-500/10 backdrop-blur border border-pink-500/20',
      badgeClass: 'bg-rose-500/20 text-rose-300',
      btnClass: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white',
      textClass: 'text-rose-50',
      mutedClass: 'text-rose-300',
    },
  },
  {
    id: 'nature-green',
    name: 'Nature Green',
    tagline: 'Calm & Organic',
    description: 'Earthy greens and warm tones. Perfect for wellness, healthcare, sustainability, and lifestyle brands.',
    style: 'nature',
    colors: {
      primary: '#16a34a',
      secondary: '#059669',
      accent: '#d97706',
      bg: '#f0fdf4',
      bgSecondary: '#dcfce7',
      surface: '#ffffff',
      text: '#14532d',
      textMuted: '#4b7c58',
      border: '#bbf7d0',
      gradient: 'linear-gradient(135deg, #16a34a, #059669)',
      gradientFrom: '#16a34a',
      gradientTo: '#059669',
    },
    font: 'font-sans',
    radius: 'rounded-2xl',
    shadow: 'shadow-lg shadow-green-900/10',
    preview: {
      emoji: '🌿',
      bgClass: 'bg-gradient-to-br from-green-50 to-emerald-50',
      cardClass: 'bg-white border border-green-200 shadow-sm',
      badgeClass: 'bg-green-100 text-green-800',
      btnClass: 'bg-green-600 text-white',
      textClass: 'text-green-900',
      mutedClass: 'text-green-600',
    },
  },
];
