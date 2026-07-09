import React from 'react';
import BookingForm from './BookingForm';
import { Car, Booking } from '../types';
import { INITIAL_CARS } from '../data';
import CarCard from './CarCard';
import { Shield, Sparkles, MapPin, Smile, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onBookingSuccess: (booking: Booking) => void;
  onSelectBook: (carId: string) => void;
  onNavigateToFleet: () => void;
  preselectedCarId?: string;
  onClosePreselect?: () => void;
}

export default function HomeView({
  onBookingSuccess,
  onSelectBook,
  onNavigateToFleet,
  preselectedCarId,
  onClosePreselect
}: HomeViewProps) {
  // Get 3 featured cars
  const featuredCars = INITIAL_CARS.slice(0, 3);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Adventure Photographer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      rating: 5,
      text: 'Renting the Jeep Wrangler for our Big Sur road trip was absolutely flawless. The pickup was contactless and took less than two minutes. Sticking with CarBook for all my travels!'
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Tech Executive',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      rating: 5,
      text: 'The Tesla Model S Plaid was in pristine, showroom-level condition. Customer service answered my questions instantly about charging. 10/10 luxury experience.'
    },
    {
      id: 3,
      name: 'Michael Henderson',
      role: 'Motorsport Enthusiast',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      rating: 5,
      text: 'I rented the Corvette Stingray for my wedding weekend. The engine notes, the clean interior, and the transparent deposit policies made it an absolute dream!'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#f8f9fa] py-16 sm:py-24 overflow-hidden" id="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headline and intro */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-blue-50 text-[#017bfd] px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-[#017bfd]" />
                <span>Contactless Premium Rentals</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl font-display font-extrabold text-gray-900 tracking-tight leading-tight"
              >
                The Easiest Way <br />
                To Rent A <span className="text-[#017bfd]">Car</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 text-sm sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Select from hundreds of sports, luxury, and adventure vehicles at unbeatable daily prices with instant contactless pickup and 24/7 client support.
              </motion.p>

              {/* USP Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200/60 max-w-md mx-auto lg:mx-0"
              >
                <div>
                  <span className="block text-lg font-bold text-gray-900 font-display">100%</span>
                  <span className="text-xs text-gray-400 font-medium">Clean Vehicles</span>
                </div>
                <div className="border-l border-r border-gray-200">
                  <span className="block text-lg font-bold text-gray-900 font-display">24/7</span>
                  <span className="text-xs text-gray-400 font-medium">Roadside Help</span>
                </div>
                <div>
                  <span className="block text-lg font-bold text-gray-900 font-display">No Fee</span>
                  <span className="text-xs text-gray-400 font-medium">Cancellation</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Interactive Booking Widget */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.15, type: 'spring', damping: 20 }}
              className="lg:col-span-6 w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto"
            >
              <BookingForm
                onBookingSuccess={onBookingSuccess}
                preselectedCarId={preselectedCarId}
                onClosePreselect={onClosePreselect}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Step Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-t border-b border-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#017bfd] uppercase block mb-2">Easy Steps</span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-gray-900 tracking-tight">How It Works</h2>
            <p className="text-sm sm:text-base text-gray-400 mt-2">Get keys in three simple steps with no paperwork delays.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="text-center p-6 space-y-4">
              <div className="w-14 h-14 bg-blue-50 text-[#017bfd] rounded-2xl flex items-center justify-center mx-auto shadow-xs font-bold text-xl font-display">
                01
              </div>
              <h3 className="text-lg font-display font-bold text-gray-900">Choose Your Ride</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                Explore our fleet. Choose from sport coupes, family-sized SUVs, or smooth sedans.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6 space-y-4">
              <div className="w-14 h-14 bg-[#01d28e]/10 text-[#01d28e] rounded-2xl flex items-center justify-center mx-auto shadow-xs font-bold text-xl font-display">
                02
              </div>
              <h3 className="text-lg font-display font-bold text-gray-900">Finalize Dates & Details</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                Set pickup locations, select convenient dates, and enter secure checkout details.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6 space-y-4">
              <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mx-auto shadow-xs font-bold text-xl font-display">
                03
              </div>
              <h3 className="text-lg font-display font-bold text-gray-900">Unlock & Drive</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                Receive your digital contactless gate code or locker code, grab keys, and hit the open highway!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Fleet list */}
      <section className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#017bfd] uppercase block mb-1">Featured Vehicles</span>
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-gray-900 tracking-tight">Explore Featured Cars</h2>
            </div>
            <button
              onClick={onNavigateToFleet}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#017bfd] hover:text-blue-700 bg-white border border-gray-200/80 rounded-xl px-5 py-3 shadow-xs hover:shadow-md transition-all cursor-pointer focus:outline-hidden uppercase tracking-wider shrink-0"
            >
              <span>View Full Fleet</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CarCard car={car} onSelectBook={onSelectBook} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials reviews */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#017bfd] uppercase block mb-2">Reviews</span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-gray-900 tracking-tight">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {testimonials.map((test) => (
              <div key={test.id} className="p-6 sm:p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex text-amber-400 gap-1">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed italic">
                    "{test.text}"
                  </p>
                </div>

                {/* User Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover shadow-xs border border-gray-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{test.name}</h4>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
