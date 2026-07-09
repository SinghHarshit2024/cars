import React from 'react';
import { Car } from '../types';
import { Star, Users, Briefcase, Zap, Compass, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface CarCardProps {
  car: Car;
  onSelectBook: (carId: string) => void;
}

export default function CarCard({ car, onSelectBook }: CarCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col h-full" id={`car-card-${car.id}`}>
      {/* Visual Image container with rating */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <motion.img
          src={car.image}
          alt={car.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Category tag */}
        <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
          {car.category}
        </div>

        {/* Rating star tag */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs text-amber-500 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span>{car.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Car description, titles and parameters */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">{car.brand}</span>
          <h3 className="text-lg font-display font-extrabold text-gray-900 leading-tight group-hover:text-[#017bfd] transition-colors">
            {car.name}
          </h3>
        </div>

        <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-6">
          {car.description}
        </p>

        {/* Dynamic spec grid icon list */}
        <div className="grid grid-cols-3 gap-3 border-t border-b border-gray-100 py-4 mb-6 text-xs text-gray-600 font-medium">
          <div className="flex flex-col items-center text-center gap-1">
            <Compass className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{car.transmission}</span>
          </div>

          <div className="flex flex-col items-center text-center gap-1 border-l border-r border-gray-100">
            <Zap className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{car.fuel}</span>
          </div>

          <div className="flex flex-col items-center text-center gap-1">
            <Users className="w-4 h-4 text-gray-400 shrink-0" />
            <span>{car.seats} Seats</span>
          </div>
        </div>

        {/* Cost and Book Button */}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-gray-400 block font-semibold uppercase">Daily Price</span>
            <div className="flex items-baseline gap-0.5">
              <span className="text-2xl font-bold text-gray-900">${car.pricePerDay}</span>
              <span className="text-xs text-gray-400 font-semibold">/day</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectBook(car.id)}
            className="bg-[#017bfd] text-white font-bold text-xs tracking-wider uppercase py-3 px-5 rounded-xl shadow-xs hover:bg-blue-600 hover:shadow-md transition-all cursor-pointer focus:outline-hidden"
          >
            Rent Now
          </motion.button>
        </div>
      </div>
    </div>
  );
}
