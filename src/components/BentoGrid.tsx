import { motion } from 'framer-motion';
import { Mountain, Palmtree, Building2, Waves, Coffee, Sun, Compass } from 'lucide-react';
import { useState } from 'react';
import AnimatedTravelBackground from './AnimatedTravelBackground';

interface DestinationCardProps {
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  gradient: string;
  index: number;
}

function DestinationCard({ icon: Icon, title, tagline, description, gradient, index }: DestinationCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-3xl cursor-pointer h-full"
    >
      <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

      <div className="relative h-full backdrop-blur-3xl bg-gradient-to-br from-white/12 to-white/5 border border-white/20 p-10 flex flex-col justify-between overflow-hidden">
        <motion.div
          animate={{
            y: isHovered ? -6 : 0,
            boxShadow: isHovered
              ? '0 25px 50px rgba(251, 191, 36, 0.25)'
              : '0 0 0px rgba(251, 191, 36, 0)',
          }}
          transition={{ duration: 0.4 }}
          className={`w-20 h-20 rounded-2xl ${gradient} opacity-15 group-hover:opacity-25 flex items-center justify-center mb-8 backdrop-blur-sm border border-white/15 transition-all duration-500`}
        >
          <Icon className="w-10 h-10 text-gold-300" />
        </motion.div>

        <motion.div
          animate={{ y: isHovered ? -4 : 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          <motion.span
            animate={{ opacity: isHovered ? 1 : 0.7 }}
            className="inline-block text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30"
          >
            {tagline}
          </motion.span>

          <h3 className="font-display text-3xl font-bold text-white mb-4 leading-tight">
            {title}
          </h3>

          <p className="text-white/75 leading-relaxed text-base">{description}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : -10
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-6 inline-flex items-center gap-2 text-gold-300 font-semibold text-sm"
        >
          <Compass className="w-4 h-4" />
          <span>Discover More</span>
          <span className="text-lg">→</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-t from-gold-500/10 via-transparent to-transparent pointer-events-none"
        />
      </div>
    </motion.div>
  );
}

export default function BentoGrid() {
  const cards = [
    {
      icon: Mountain,
      title: 'Alpine Sanctuaries',
      tagline: 'Mountain Majesty',
      description: 'Ascend to extraordinary heights where pristine peaks touch eternal skies. Experience untouched wilderness and architectural marvels carved into mountain stone.',
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    },
    {
      icon: Palmtree,
      title: 'Tropical Paradises',
      tagline: 'Island Bliss',
      description: 'Surrender to the allure of crystalline waters and white-sand beaches. Immerse yourself in island living at its most exclusive and enchanting.',
      gradient: 'bg-gradient-to-br from-emerald-500 to-green-600',
    },
    {
      icon: Waves,
      title: 'Riviera Elegance',
      tagline: 'Coastal Luxury',
      description: 'Where Mediterranean charm meets world-class sophistication. Glide along sun-kissed shores adorned with haute cuisine and timeless refinement.',
      gradient: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    },
    {
      icon: Coffee,
      title: 'Gastronomic Odysseys',
      tagline: 'Culinary Excellence',
      description: 'Indulge in Michelin-starred experiences and indigenous delicacies. Taste traditions perfected over centuries in destinations renowned for their culinary mastery.',
      gradient: 'bg-gradient-to-br from-amber-500 to-orange-600',
    },
    {
      icon: Building2,
      title: 'Heritage Landmarks',
      tagline: 'Cultural Treasures',
      description: 'Walk through galleries of human civilization. Marvel at architectural legacies that have shaped empires and inspired generations across millennia.',
      gradient: 'bg-gradient-to-br from-rose-500 to-pink-600',
    },
    {
      icon: Sun,
      title: 'Eternal Radiance',
      tagline: 'Perpetual Sunshine',
      description: 'Chase boundless sunshine and golden-hour magic. Create unforgettable memories under skies that never cease to inspire awe and wonder.',
      gradient: 'bg-gradient-to-br from-yellow-500 to-amber-600',
    },
  ];

  return (
    <div className="relative py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900" />
      <AnimatedTravelBackground />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/5 border border-white/15 backdrop-blur-sm"
          >
            <Compass className="w-4 h-4 text-gold-400" />
            <span className="text-gold-400 font-medium text-sm uppercase tracking-wide">Curated Experiences</span>
          </motion.div>

          <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            A World Awaits Your <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">Discovery</span>
          </h2>
          <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
            Venture beyond the ordinary and immerse yourself in destinations crafted for the discerning traveler. From hidden mountain sanctuaries to sun-drenched coastlines, every experience whispers a story waiting to be lived. We orchestrate your journey—you create timeless memories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
          {cards.map((card, index) => (
            <DestinationCard key={index} {...card} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
