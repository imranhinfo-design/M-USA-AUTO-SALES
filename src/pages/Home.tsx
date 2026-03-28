import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Heart, Star, ChevronRight, Car as CarIcon, BadgeCheck, Users, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CARS, TESTIMONIALS, COMPANY_INFO } from '../constants';
import CarCard from '../components/CarCard';

export default function Home() {
  const featuredCars = CARS.filter(car => car.featured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Car Background"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="inline-block bg-brand-accent/20 backdrop-blur-md text-brand-accent px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest border border-brand-accent/30">
              Premium Pre-Owned Vehicles
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white leading-[0.9] tracking-tighter">
              DRIVE YOUR <br />
              <span className="text-brand-accent italic">DREAM</span> TODAY
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Experience the perfect blend of quality, value, and exceptional service. 
              Find your next vehicle at M USA Auto Sales.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/inventory" className="btn-primary flex items-center gap-2 group">
              Browse Inventory
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/financing" className="btn-outline bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white hover:text-brand-ink">
              Get Financed
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 text-left">
                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-2">Make</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-accent transition-all outline-none appearance-none cursor-pointer">
                  <option className="bg-[#0a0a0a]">All Makes</option>
                  <option className="bg-[#0a0a0a]">Toyota</option>
                  <option className="bg-[#0a0a0a]">Honda</option>
                  <option className="bg-[#0a0a0a]">Ford</option>
                </select>
              </div>
              <div className="space-y-2 text-left">
                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-2">Price Range</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-accent transition-all outline-none appearance-none cursor-pointer">
                  <option className="bg-[#0a0a0a]">Any Price</option>
                  <option className="bg-[#0a0a0a]">Under $15k</option>
                  <option className="bg-[#0a0a0a]">$15k - $25k</option>
                  <option className="bg-[#0a0a0a]">$25k+</option>
                </select>
              </div>
              <div className="flex items-end">
                <Link to="/inventory" className="w-full bg-brand-accent text-white py-4 rounded-2xl font-bold hover:bg-white hover:text-brand-ink transition-all flex items-center justify-center gap-2">
                  <Search size={18} />
                  Search Now
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { label: 'Vehicles', value: '100+' },
              { label: 'Happy Clients', value: '5k+' },
              { label: 'Years Exp', value: '15+' },
              { label: 'Warranty', value: 'Available' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-serif font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Our Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Featured <span className="italic">Inventory</span>
            </h2>
          </div>
          <Link to="/inventory" className="flex items-center gap-2 text-white font-bold hover:text-brand-accent transition-colors group">
            View All Vehicles
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* Quick Financing Banner */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-[#1a1a1a] rounded-[40px] p-8 md:p-12 border border-white/10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-brand-accent/10 p-4 rounded-3xl">
              <Zap className="text-brand-accent" size={40} />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-serif font-bold text-white">Quick, Simple, No-Hassle Financing</h3>
              <p className="text-gray-400">Get pre-approved in minutes with our easy online application.</p>
            </div>
          </div>
          <Link to="/financing" className="btn-primary whitespace-nowrap">
            Apply Now
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#0a0a0a] text-white px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Why Choose Us</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                The <span className="italic text-brand-accent">Excellence</span> You <br />
                Deserve
              </h2>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              At M USA Auto Sales, we believe in more than just selling cars. We believe in building relationships through transparency, quality, and dedicated service.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every vehicle undergoes a rigorous multi-point inspection.' },
                { icon: Zap, title: 'Fast Financing', desc: 'Quick approval process with options for all credit types.' },
                { icon: Heart, title: 'Client First', desc: 'Dedicated support to help you find the perfect vehicle.' },
                { icon: Star, title: 'Top Rated', desc: 'Highly rated by our community for service and value.' }
              ].map((item, idx) => (
                <motion.div 
                  key={item.title} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                  className="space-y-3 p-6 bg-white/5 rounded-3xl border border-white/10 hover:border-brand-accent/50 transition-colors group"
                >
                  <div className="bg-brand-accent/10 p-3 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                    <item.icon className="text-brand-accent group-hover:text-white" size={24} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80"
                alt="Dealership Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-10 -left-10 bg-brand-accent p-10 rounded-[40px] hidden md:block max-w-xs shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <BadgeCheck className="text-white" size={32} />
                </div>
                <div className="font-serif text-2xl font-bold text-white">15+ Years</div>
              </div>
              <p className="text-white/80 text-sm font-medium">
                Serving the Haltom City community with pride and integrity since 2011.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-bg overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">We Listen To You</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">What Our <span className="italic text-brand-accent">Clients</span> Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                whileHover={{ y: -10 }}
                className="bg-[#1a1a1a] p-8 rounded-[32px] shadow-sm border border-white/10 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-brand-accent text-brand-accent" />
                    ))}
                  </div>
                  <p className="text-gray-300 italic leading-relaxed">"{testimonial.text}"</p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0a0a0a] rounded-full flex items-center justify-center font-serif font-bold text-white">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{testimonial.name}</div>
                    <div className="text-xs text-gray-400">{testimonial.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-brand-accent rounded-[60px] p-12 md:p-24 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-ink/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              Ready to Find Your <br />
              <span className="italic">Perfect</span> Match?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Visit us today or browse our full inventory online. Our team is ready to help you drive away in your dream car.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/inventory" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-all shadow-xl">
                Browse Inventory
              </Link>
              <Link to="/contact" className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-all shadow-xl">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
