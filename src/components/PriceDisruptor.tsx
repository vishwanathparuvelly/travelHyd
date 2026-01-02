import { motion } from 'framer-motion';
import { TrendingDown, Sparkles } from 'lucide-react';

export default function PriceDisruptor() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-gold-500 to-gold-600 rounded-2xl blur-2xl opacity-15 animate-pulse" />

      <div className="relative backdrop-blur-2xl bg-midnight-900/40 border border-gold-500/30 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-gold-300" />
          <span className="text-gold-200 font-semibold text-sm tracking-wider uppercase">
            Visa Processing
          </span>
        </div>

        <div className="mb-8">
          <p className="text-white/85 text-sm mb-3 font-medium">Market Price Range</p>
          <p className="text-2xl font-display text-white/55 line-through decoration-2">
            Up to 300% higher
          </p>
        </div>

        <div className="relative mb-8 py-6 border-t border-b border-gold-500/20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200 }}
            className="flex items-center justify-center gap-4"
          >
            <div>
              <p className="text-white/85 text-sm mb-2 text-center font-medium">Our Advantage</p>
              <p className="text-6xl font-display font-bold text-gold-200">
                Up to 60%
              </p>
              <p className="text-white/85 text-sm text-center mt-2 font-medium">Savings</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2 text-emerald-300">
            <TrendingDown className="w-5 h-5" />
            <span className="font-semibold text-white/90">Competitive pricing</span>
          </div>
          <p className="text-white/80 text-sm">Fast processing • Expert guidance • 100% approval focus</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
