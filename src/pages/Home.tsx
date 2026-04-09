import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Layers, Palette, Layout, Zap } from 'lucide-react';

const industries = [
  { label: 'Healthcare Platform', icon: '🏥' },
  { label: 'E-Commerce Store', icon: '🛍️' },
  { label: 'Finance & Banking App', icon: '🏦' },
  { label: 'Education / LMS', icon: '🎓' },
  { label: 'SaaS Dashboard', icon: '🚀' },
  { label: 'Real Estate Platform', icon: '🏠' },
  { label: 'Restaurant & Food Delivery', icon: '🍕' },
  { label: 'Travel & Tourism', icon: '✈️' },
  { label: 'Fitness & Wellness', icon: '💪' },
  { label: 'Fashion & Lifestyle', icon: '👗' },
];

const stats = [
  { label: 'Design Themes', value: '5' },
  { label: 'UI Pages', value: '30' },
  { label: 'Industries', value: '50+' },
  { label: 'Components', value: '200+' },
];

const features = [
  { icon: Palette, title: '5 Design Themes', desc: 'From glassmorphism dark to minimal white — choose your style.' },
  { icon: Layout, title: '30 Complete Pages', desc: 'Marketing, app, auth, and utility pages all generated instantly.' },
  { icon: Zap, title: 'Industry-Aware', desc: 'Content and copy tailored to your specific industry context.' },
  { icon: Layers, title: 'Production Ready', desc: 'Pixel-perfect UI with dark/light mode and full responsiveness.' },
];

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const navigate = useNavigate();

  function handleGenerate() {
    if (!prompt.trim()) return;
    navigate(`/generate?prompt=${encodeURIComponent(prompt.trim())}`);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleGenerate();
  }

  return (
    <div className="min-h-screen bg-[#060610] text-white overflow-hidden relative">
      {/* Mesh gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg">UI Sandbox</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#industries" className="hover:text-white transition-colors">Industries</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
        </div>
        <button
          onClick={() => document.getElementById('prompt-input')?.focus()}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm transition-all"
        >
          Try Free
        </button>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-8">
            <Sparkles size={14} />
            <span>Generate complete UI in seconds</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build Any Industry UI
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Instantly
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Type your industry and get <strong className="text-white">5 stunning design themes</strong> with{' '}
            <strong className="text-white">30 complete pages</strong> — fully styled, responsive, and production-ready.
          </p>

          {/* Prompt Input */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-cyan-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 group-focus-within:border-purple-500/50 transition-colors">
                <input
                  id="prompt-input"
                  type="text"
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your industry (e.g., Healthcare, E-Commerce, Finance...)"
                  className="flex-1 bg-transparent px-4 py-3 text-white placeholder:text-slate-500 outline-none text-lg"
                />
                <motion.button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0"
                >
                  Generate
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Quick industry pills */}
          <div id="industries" className="flex flex-wrap justify-center gap-2">
            {industries.slice(0, 8).map(ind => (
              <motion.button
                key={ind.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPrompt(ind.label)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm text-slate-300 hover:text-white transition-all"
              >
                <span>{ind.icon}</span>
                <span>{ind.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-2xl mx-auto"
        >
          {stats.map(stat => (
            <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-3xl font-display font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
          <p className="text-slate-400 text-lg">From prompt to production-ready UI in seconds.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/8 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/20 flex items-center justify-center mb-4 group-hover:from-purple-500/30 group-hover:to-indigo-500/30 transition-all">
                <f.icon size={22} className="text-purple-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-slate-400 text-lg">Three steps to your complete UI system.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Enter Your Industry', desc: 'Type any industry or describe your app. Our engine understands your context.', icon: '✍️' },
            { step: '02', title: 'Choose a Theme', desc: 'Pick from 5 professionally designed themes — dark glass, corporate, minimal, vibrant, or nature.', icon: '🎨' },
            { step: '03', title: 'Explore 30 Pages', desc: 'Browse all 30 complete UI pages, from landing to dashboard to checkout.', icon: '🚀' },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <div className="text-6xl font-display font-black text-white/5 absolute -top-4 -left-2">{item.step}</div>
              <div className="relative pt-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-br from-purple-900/40 to-indigo-900/30 border border-purple-500/20 backdrop-blur-xl">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Generate?</h2>
          <p className="text-slate-400 mb-8">Enter your industry above and get 30 pages across 5 themes in seconds.</p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('prompt-input')?.focus()}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-lg"
          >
            <Sparkles size={20} />
            Start Generating
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-purple-400" />
            <span>UI Sandbox — Industry UI Generator</span>
          </div>
          <span>5 Themes · 30 Pages · 50+ Industries</span>
        </div>
      </footer>
    </div>
  );
}
