import React from 'react';
import CarCard from './components/CarCard';
import BookingModal from './components/BookingModal';
import { INITIAL_CARS } from './data';
import { Car } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Car as CarIcon, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedCarId, setSelectedCarId] = React.useState<string | null>(null);

  // Filter cars (always show all since filters are removed)
  const filteredCars = INITIAL_CARS;

  // Safe getter for active car
  const selectedCar = INITIAL_CARS.find(c => c.id === selectedCarId) || null;

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-800 font-sans antialiased selection:bg-blue-100 selection:text-blue-950">
      {/* Minimal branding top header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-[#01d28e]">
              <CarIcon className="w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">
              <span className="text-gray-900">CAR</span>
              <span className="text-[#01d28e]">BOOK</span>
            </span>
          </div>
          
          <div className="flex items-center gap-2 bg-blue-50 text-[#017bfd] px-3 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Fleet</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow bg-[#f8f9fa] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header Text */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold tracking-[0.25em] text-[#017bfd] uppercase block"
            >
              Curated Vehicles
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-display font-extrabold text-gray-900 tracking-tight leading-tight"
            >
              Explore Featured Cars
            </motion.h1>
          </div>

          {/* Grid of Vehicles */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredCars.map((car, index) => (
                <motion.div
                  key={car.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                >
                  <CarCard
                    car={car}
                    onSelectBook={(id) => setSelectedCarId(id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State if no cars match */}
          {filteredCars.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-2xs max-w-md mx-auto">
              <p className="text-gray-400 text-sm">No vehicles found in this category.</p>
            </div>
          )}

        </div>
      </main>

      {/* Booking Overlay Modal */}
      <BookingModal
        car={selectedCar}
        isOpen={selectedCarId !== null}
        onClose={() => setSelectedCarId(null)}
      />

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-gray-100 py-10 text-center">
        <p className="text-xs text-gray-400 font-mono">Premium Contactless Rentals</p>
        <p className="text-xs text-gray-400 mt-2">© {new Date().getFullYear()} CarBook Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
