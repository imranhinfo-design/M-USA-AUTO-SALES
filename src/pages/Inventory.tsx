import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown, X, Grid, List } from 'lucide-react';
import { CARS } from '../constants';
import CarCard from '../components/CarCard';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const makes = useMemo(() => {
    const uniqueMakes = Array.from(new Set(CARS.map(car => car.make)));
    return ['All', ...uniqueMakes];
  }, []);

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      const matchesSearch = `${car.make} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMake = selectedMake === 'All' || car.make === selectedMake;
      return matchesSearch && matchesMake;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Mileage: Low to High') return a.mileage - b.mileage;
      return b.year - a.year; // Default to newest
    });
  }, [searchQuery, selectedMake, sortBy]);

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-7xl mx-auto w-full min-h-screen">
      <div className="space-y-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Our Inventory</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Find Your <span className="italic">Perfect</span> Vehicle
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl font-light">
            Browse our carefully curated selection of high-quality pre-owned vehicles. 
            Every car is inspected and ready for the road.
          </p>
        </motion.div>

        {/* Filters & Search Bar */}
        <div className="sticky top-24 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl p-4 rounded-[32px] border border-white/10 shadow-sm flex flex-col lg:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by make, model, or year..."
              className="w-full pl-12 pr-4 py-4 bg-[#1a1a1a] rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all shadow-sm text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none min-w-[160px]">
              <select
                className="w-full appearance-none bg-[#1a1a1a] px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all shadow-sm text-white font-medium cursor-pointer"
                value={selectedMake}
                onChange={(e) => setSelectedMake(e.target.value)}
              >
                {makes.map(make => (
                  <option key={make} value={make} className="bg-[#1a1a1a]">{make}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>

            <div className="relative flex-1 lg:flex-none min-w-[180px]">
              <select
                className="w-full appearance-none bg-[#1a1a1a] px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all shadow-sm text-white font-medium cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {['Newest', 'Price: Low to High', 'Price: High to Low', 'Mileage: Low to High'].map(option => (
                  <option key={option} value={option} className="bg-[#1a1a1a]">{option}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>

            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={cn(
                "p-4 rounded-2xl transition-all shadow-sm",
                isFilterOpen ? "bg-brand-accent text-black" : "bg-[#1a1a1a] text-white hover:bg-white/10"
              )}
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        {/* Active Filters */}
        <AnimatePresence>
          {(selectedMake !== 'All' || searchQuery) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2"
            >
              {selectedMake !== 'All' && (
                <button
                  onClick={() => setSelectedMake('All')}
                  className="bg-brand-accent/10 text-brand-accent px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-brand-accent/20 transition-colors"
                >
                  Make: {selectedMake}
                  <X size={14} />
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="bg-brand-accent/10 text-brand-accent px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-brand-accent/20 transition-colors"
                >
                  Search: {searchQuery}
                  <X size={14} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <div className="flex justify-between items-center">
          <p className="text-gray-400 font-medium">
            Showing <span className="text-white font-bold">{filteredCars.length}</span> vehicles
          </p>
          <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-xl shadow-sm border border-white/10">
            <button className="p-2 rounded-lg bg-white/10 text-white"><Grid size={18} /></button>
            <button className="p-2 rounded-lg text-gray-400 hover:text-white transition-colors"><List size={18} /></button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredCars.length === 0 && (
          <div className="py-32 text-center space-y-6">
            <div className="bg-white/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
              <Search size={40} className="text-gray-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-white">No vehicles found</h3>
              <p className="text-gray-400">Try adjusting your filters or search query.</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedMake('All');
              }}
              className="btn-primary"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
