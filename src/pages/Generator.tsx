import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, ChevronRight, Check, Layers } from 'lucide-react';
import { themes } from '../data/themes';
import { detectIndustry, generateCustomIndustry } from '../data/industries';

export default function Generator() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const prompt = params.get('prompt') || 'SaaS Platform';
  const industry = detectIndustry(prompt) || generateCustomIndustry(prompt);

  return (
    <div className="min-h-screen bg-[#060610] text-white overflow-hidden relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[80px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-white/5">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-purple-400" />
          <span className="font-display font-bold">UI Sandbox</span>
        </div>
        <div className="text-sm text-slate-500">5 themes generated</div>
      </nav>

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
            <Check size={14} />
            Generated for: <span className="font-semibold ml-1">"{prompt}"</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Theme</span>
          </h1>
          <p className="text-slate-400 text-lg mb-2">
            {industry.icon} {industry.name} · 5 design models · 30 pages each
          </p>
          <p className="text-slate-500 text-sm">Click any theme to explore all 30 pages</p>
        </motion.div>
      </div>

      {/* Theme Cards */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme, i) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="cursor-pointer group"
              onClick={() => navigate(`/preview/${theme.id}?prompt=${encodeURIComponent(prompt)}`)}
            >
              <div className={`rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 ${theme.preview.bgClass}`}>
                {/* Theme Preview Mini */}
                <div className={`p-6 ${theme.preview.bgClass} min-h-[220px] relative overflow-hidden`}>
                  {/* Simulated browser chrome */}
                  <div className={`rounded-xl overflow-hidden ${theme.preview.cardClass} shadow-2xl`}>
                    {/* Fake nav */}
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                      </div>
                      <div className={`flex-1 h-4 rounded ${theme.preview.cardClass} mx-8`} />
                    </div>
                    {/* Fake content */}
                    <div className="p-4 space-y-3">
                      {/* Fake hero */}
                      <div className={`h-2 rounded w-3/4 ${theme.preview.btnClass} opacity-80`} />
                      <div className={`h-1.5 rounded w-1/2 opacity-40 bg-current ${theme.preview.mutedClass.replace('text-', 'bg-')}`} style={{ backgroundColor: theme.colors.textMuted.includes('#') ? theme.colors.textMuted : undefined }} />
                      {/* Fake cards row */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {[0, 1, 2].map(j => (
                          <div key={j} className={`h-10 rounded-lg ${theme.preview.cardClass}`} />
                        ))}
                      </div>
                      {/* Fake btn */}
                      <div className={`h-6 rounded-lg w-24 ${theme.preview.btnClass} opacity-90`} />
                    </div>
                  </div>

                  {/* Theme emoji badge */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center text-xl">
                    {theme.preview.emoji}
                  </div>
                </div>

                {/* Theme info */}
                <div className="p-5 bg-[#0d0d1a]/80 backdrop-blur-xl">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg">{theme.name}</h3>
                      <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{theme.tagline}</span>
                    </div>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all group-hover:scale-110 ${theme.preview.btnClass}`}>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{theme.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers size={12} className="text-slate-500" />
                      <span className="text-xs text-slate-500">30 pages included</span>
                    </div>
                    <div className="flex gap-1">
                      {[theme.colors.primary, theme.colors.secondary, theme.colors.accent].map((color, ci) => (
                        <div
                          key={ci}
                          className="w-4 h-4 rounded-full ring-1 ring-white/20"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-sm mb-4">Want a different industry?</p>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm text-slate-300 transition-all"
          >
            <ArrowLeft size={14} />
            Try another prompt
          </button>
        </motion.div>
      </div>
    </div>
  );
}
