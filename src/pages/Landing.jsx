import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Dumbbell, UtensilsCrossed, BarChart3, ArrowRight } from 'lucide-react';

const FEATURES = [
  { icon: Dumbbell, title: 'Smart Workouts', desc: 'Personalized programs for every fitness level' },
  { icon: UtensilsCrossed, title: 'Nutrition Plans', desc: 'Calorie & macro tracking tailored to your goals' },
  { icon: BarChart3, title: 'Progress Analytics', desc: 'Visual charts and streak tracking to keep you motivated' },
];

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 5,
  duration: Math.random() * 8 + 6,
}));

export default function Landing() {
  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden text-white">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-dark-900 to-dark-900" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-400/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-blue-400" />
          </div>
          <span className="font-bold text-lg font-display">FitForge</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login" className="text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-dark-700 transition-colors">
            Sign In
          </Link>
          <Link to="/register"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-4xl mx-auto text-center px-6 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.span
            className="inline-block bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            🔥 Your fitness transformation starts here
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">
            Train Smarter,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Perform Better
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            FitForge adapts to your fitness level—Beginner to Advanced—with personalized workouts,
            nutrition plans, and real-time progress tracking.
          </p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/register"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700
                         text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02]">
              Start For Free <ArrowRight size={18} />
            </Link>
            <Link to="/login"
              className="flex items-center justify-center bg-dark-700 hover:bg-dark-600 border border-dark-500
                         text-white font-medium px-8 py-4 rounded-2xl transition-all duration-200">
              Sign In
            </Link>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div
          className="mt-24 grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.12 }}
              className="bg-dark-800/60 backdrop-blur border border-dark-600 rounded-2xl p-6 text-left hover:border-blue-500/30 transition-colors"
            >
              <div className="w-11 h-11 bg-blue-500/15 rounded-xl flex items-center justify-center mb-4">
                <Icon size={22} className="text-blue-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
