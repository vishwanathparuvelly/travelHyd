import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { useState } from 'react';
import AnimatedTravelBackground from './AnimatedTravelBackground';

interface Destination {
  name: string;
  country: string;
  description: string;
  image: string;
  highlights: string[];
}

function DestinationCard({ destination, index }: { destination: Destination; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-3xl h-96 cursor-pointer"
    >
      <img
        src={destination.image}
        alt={destination.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
        style={{
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      <div className="absolute inset-0 backdrop-blur-0 hover:backdrop-blur-sm transition-all duration-500" />

      <div className="relative h-full p-8 flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-gold-500/20 border border-gold-400/30 backdrop-blur-sm"
        >
          <MapPin className="w-4 h-4 text-gold-400" />
          <span className="text-gold-300 font-medium text-sm">{destination.country}</span>
        </motion.div>

        <motion.div
          animate={{
            y: isHovered ? -10 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-display text-4xl font-bold text-white mb-3">
            {destination.name}
          </h3>
          <p className="text-white/90 leading-relaxed mb-4">
            {destination.description}
          </p>

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              height: isHovered ? 'auto' : 0,
            }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <p className="text-gold-300 text-sm font-semibold">Highlights:</p>
            <div className="flex flex-wrap gap-2">
              {destination.highlights.map((highlight, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs backdrop-blur-sm border border-white/20"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              x: isHovered ? 0 : -20,
            }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="flex items-center gap-2 mt-4 text-gold-300 font-semibold"
          >
            <span>Explore →</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function IconicDestinations() {
  const destinations: Destination[] = [
    {
      name: 'Tokyo',
      country: 'Japan',
      description: 'Where ancient temples meet cutting-edge technology in a vibrant metropolis.',
      image:
        'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Temples', 'Nightlife', 'Cuisine'],
    },
    {
      name: 'Santorini',
      country: 'Greece',
      description: 'Whitewashed cliffs overlooking the azure Aegean Sea in romantic splendor.',
      image:
        'https://images.pexels.com/photos/1418737/pexels-photo-1418737.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Sunsets', 'Beaches', 'Wine'],
    },
    {
      name: 'Bali',
      country: 'Indonesia',
      description: 'Tropical paradise with pristine beaches, rice terraces, and spiritual culture.',
      image:
        'https://images.pexels.com/photos/7245316/pexels-photo-7245316.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Temples', 'Beaches', 'Culture'],
    },
    {
      name: 'Paris',
      country: 'France',
      description: 'The City of Light offers romance, art, and world-class dining experiences.',
      image:
        'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Museums', 'Cuisine', 'Romance'],
    },
    {
      name: 'Maldives',
      country: 'Maldives',
      description: 'Crystal-clear waters and overwater bungalows in an island paradise.',
      image:
        'https://images.pexels.com/photos/3408350/pexels-photo-3408350.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Diving', 'Luxury', 'Beaches'],
    },
    {
      name: 'Dubai',
      country: 'UAE',
      description: 'Modern architecture, luxury shopping, and desert adventures in one dynamic city.',
      image:
        'https://images.pexels.com/photos/4505104/pexels-photo-4505104.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: ['Shopping', 'Architecture', 'Desert'],
    },
  ];

  return (
    <div className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-950 via-midnight-900 to-midnight-800">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <AnimatedTravelBackground />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <Star className="w-4 h-4 text-gold-400" />
            <span className="text-gold-400 font-medium text-sm">Popular Destinations</span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
            Iconic Destinations
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Explore the world's most coveted destinations. We handle all the visa requirements
            so you can focus on creating unforgettable memories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} destination={destination} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 text-center"
        >
          <p className="text-white/70 text-lg">
            Can't find your destination? We cover visas to{' '}
            <span className="text-gold-300 font-semibold">195+ countries worldwide</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
