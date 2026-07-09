import React from 'react';
import { Car } from '../types';
import { INITIAL_CARS } from '../data';
import CarCard from './CarCard';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { motion } from 'motion/react';

interface FleetViewProps {
  onSelectBook: (carId: string) => void;
}

export default function FleetView({ onSelectBook }: FleetViewProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [sortBy, setSortBy] = React.useState<string>('recommended');

  const categories = ['All', 'SUV', 'Sedan', 'Sports', 'Luxury'];

  // Filter and sort the cars list
  const filteredAndSortedCars = INITIAL_CARS.filter((car) => {
    const matchesCategory = selectedCategory === 'All' || car.category === selectedCategory;
    const matchesSearch =
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.pricePerDay - b.pricePerDay;
    } else if (sortBy === 'price-high') {
      return b.pricePerDay - a.pricePerDay;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // recommended / default
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Heading Area */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#017bfd] uppercase block mb-2">
            Our Fleet
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-gray-900 tracking-tight leading-none mb-4">
            Select Your Ride
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Choose from our premium selection of sports cars, rugged off-road SUVs, and comfortable luxury sedans.
          </p>
        </div>

        {/* Dynamic Controls Widget */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-10 flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Categories Tab slider */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto scrollbar-none pb-2 lg:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
            <div className="flex gap-1.5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs font-semibold py-2.5 px-4 rounded-xl cursor-pointer transition-all shrink-0 focus:outline-hidden ${
                    selectedCategory === category
                      ? 'bg-[#017bfd] text-white shadow-sm'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar and Sort Selectors */}
          <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto shrink-0">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search jeep, tesla, corvette..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs font-medium py-3 pl-10 pr-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative w-full sm:w-56 flex items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-1 text-xs">
              <ArrowUpDown className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent border-none py-2 text-gray-700 font-semibold cursor-pointer focus:outline-hidden text-xs"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fleet Grid */}
        {filteredAndSortedCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredAndSortedCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <CarCard car={car} onSelectBook={onSelectBook} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-semibold">No cars found matching your search.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setSortBy('recommended');
              }}
              className="mt-4 text-xs font-semibold text-[#017bfd] hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
