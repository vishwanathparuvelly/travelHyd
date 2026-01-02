import { motion } from 'framer-motion';
import { Plane, Shield, Clock } from 'lucide-react';
import PriceDisruptor from './PriceDisruptor';
import MagneticButton from './MagneticButton';
import AnimatedTravelBackground from './AnimatedTravelBackground';

interface HeroProps {
  onStartVisa: () => void;
}

export default function Hero({ onStartVisa }: HeroProps) {
  const features = [
    { icon: Clock, text: 'Expedited Processing' },
    { icon: Shield, text: 'Guaranteed Approvals' },
    { icon: Plane, text: 'White-Glove Concierge' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[32rem] h-[32rem] bg-midnight-700/30 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gold-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <AnimatedTravelBackground />

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <span className="text-gold-400 font-medium text-sm tracking-wide">
              Visa & Travel Services
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-7xl md:text-8xl font-bold text-white mb-6 tracking-tight"
          >
            Transcend
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
              Borders
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Transform your travel ambitions into reality. Seamless visa processing paired with meticulously curated experiences across the globe. Every journey begins here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center gap-2 text-white/80"
              >
                <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-gold-400" />
                </div>
                <span className="font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          <MagneticButton
            onClick={onStartVisa}
            className="px-12 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-semibold rounded-full text-lg shadow-2xl shadow-gold-500/25 transition-all duration-300 hover:shadow-gold-500/40"
          >
            Start Visa Application
          </MagneticButton>
        </motion.div>

        <PriceDisruptor />
      </div>
    </div>
  );
}
