import { motion } from 'framer-motion';
import {
  FileText,
  Hotel,
  Plane,
  Map,
  Compass,
  Building,
  Heart,
  Users,
  Smile,
  Gem,
  Ship,
  Shield,
} from 'lucide-react';
import { useState } from 'react';
import AnimatedTravelBackground from './AnimatedTravelBackground';

interface ServiceCard {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

function ServiceCard({ icon: Icon, title, description, color }: ServiceCard) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl h-64 cursor-pointer"
    >
      <div className={`absolute inset-0 ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

      <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 h-full p-6 flex flex-col justify-between">
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
            boxShadow: isHovered
              ? `0 0 20px rgba(251, 191, 36, 0.3)`
              : '0 0 0px rgba(251, 191, 36, 0)',
          }}
          transition={{ duration: 0.3 }}
          className={`w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10`}
        >
          <Icon className="w-6 h-6 text-gold-400" />
        </motion.div>

        <div>
          <h3 className="font-display text-lg font-semibold text-white mb-2">
            {title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        </div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '40px' : 0 }}
          transition={{ duration: 0.3 }}
          className="h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function ServicesGrid() {
  const services: ServiceCard[] = [
    {
      icon: FileText,
      title: 'Visa Mastery',
      description: 'Expert documentation and seamless application processing for effortless global access.',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    },
    {
      icon: Hotel,
      title: 'Curated Retreats',
      description: 'Handpicked sanctuaries from intimate homestays to palatial luxury properties.',
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
    },
    {
      icon: Plane,
      title: 'Seamless Journeys',
      description: 'Effortless flight reservations and personalized travel logistics.',
      color: 'bg-gradient-to-br from-violet-500 to-purple-600',
    },
    {
      icon: Map,
      title: 'Guided Explorations',
      description: 'Curated city tours and regional adventures led by local connoisseurs.',
      color: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    },
    {
      icon: Compass,
      title: 'Bespoke Journeys',
      description: 'Tailor-made itineraries crafted to your desires, pace, and travel philosophy.',
      color: 'bg-gradient-to-br from-emerald-500 to-green-600',
    },
    {
      icon: Building,
      title: 'Enterprise Solutions',
      description: 'Premium corporate travel, MICE events, and sophisticated business logistics.',
      color: 'bg-gradient-to-br from-slate-500 to-gray-600',
    },
    {
      icon: Heart,
      title: 'Traveler Protection',
      description: 'Comprehensive coverage and expert guidance for peace of mind on every journey.',
      color: 'bg-gradient-to-br from-pink-500 to-rose-600',
    },
    {
      icon: Shield,
      title: 'Compliance Excellence',
      description: 'Full regulatory support and legal assurance for worry-free travel.',
      color: 'bg-gradient-to-br from-indigo-500 to-blue-600',
    },
    {
      icon: Ship,
      title: 'Voyage Experiences',
      description: 'Luxurious river and coastal cruise adventures with exclusive access.',
      color: 'bg-gradient-to-br from-teal-500 to-cyan-600',
    },
    {
      icon: Users,
      title: 'Collective Adventures',
      description: 'Expertly coordinated group journeys for families, friends, and institutions.',
      color: 'bg-gradient-to-br from-amber-500 to-orange-600',
    },
    {
      icon: Smile,
      title: 'Romance Reimagined',
      description: 'Enchanting honeymoon experiences crafted for timeless memories.',
      color: 'bg-gradient-to-br from-fuchsia-500 to-pink-600',
    },
    {
      icon: Gem,
      title: 'Ultimate Luxury',
      description: 'Exclusive, bespoke experiences and privileged access to the world\'s finest.',
      color: 'bg-gradient-to-br from-sky-500 to-cyan-600',
    },
  ];

  return (
    <div className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-800 via-midnight-900 to-midnight-950" />
      <AnimatedTravelBackground />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
            Elevate Every Moment
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            An integrated ecosystem of premium services orchestrated to transform your travel ambitions into extraordinary reality. From application to return, we curate perfection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
}
