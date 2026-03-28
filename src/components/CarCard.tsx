import { Link } from 'react-router-dom';
import { Fuel, Gauge, Settings, ArrowRight } from 'lucide-react';
import { Car } from '../types';
import { motion } from 'motion/react';

interface CarCardProps {
  car: Car;
  key?: string | number;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-[#1a1a1a] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-white/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={car.image}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-brand-accent text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {car.year}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="bg-black/80 backdrop-blur-md text-brand-accent px-4 py-2 rounded-2xl text-lg font-bold shadow-sm">
            ${car.price.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-white group-hover:text-brand-accent transition-colors">
            {car.make} {car.model}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-1">{car.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
          <div className="flex flex-col items-center gap-1">
            <Gauge size={16} className="text-brand-accent" />
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Mileage</span>
            <span className="text-xs font-semibold text-gray-300">{car.mileage.toLocaleString()}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Settings size={16} className="text-brand-accent" />
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Trans</span>
            <span className="text-xs font-semibold text-gray-300">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Fuel size={16} className="text-brand-accent" />
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Fuel</span>
            <span className="text-xs font-semibold text-gray-300">{car.fuelType}</span>
          </div>
        </div>

        <Link
          to={`/inventory/${car.id}`}
          className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 text-white rounded-xl font-bold text-sm hover:bg-brand-accent hover:text-black transition-all group/btn"
        >
          View Details
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
