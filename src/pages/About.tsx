import { motion } from 'motion/react';
import { ShieldCheck, Zap, Heart, Star, Users, Award, MapPin, History, Car } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-7xl mx-auto w-full min-h-screen">
      <div className="space-y-24">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">About Us</span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                Our <span className="italic">Mission</span> Is Your <br />
                Satisfaction
              </h1>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Founded in 2011, M USA Auto Sales has grown from a small family-owned lot to one of Haltom City's most trusted pre-owned vehicle dealerships. 
              Our journey has been built on a simple foundation: honesty, quality, and a commitment to our community.
            </p>
            <div className="flex gap-12">
              <div>
                <div className="text-4xl font-serif font-bold text-white">15+</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-white">5,000+</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-white">100+</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold">Vehicles in Stock</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[60px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=1000&q=80"
                alt="Dealership Team"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-10 -right-10 bg-brand-accent p-12 rounded-[40px] shadow-2xl hidden md:block"
            >
              <Car className="text-white w-12 h-12 mb-4" />
              <div className="font-serif text-2xl font-bold text-white">Quality You Can Trust</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Our Values */}
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Our Values</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">What <span className="italic">Drives</span> Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'Integrity', desc: 'We believe in full transparency. Every vehicle comes with a detailed history report and a clear title.' },
              { icon: Heart, title: 'Community', desc: 'We are proud to serve Haltom City and Fort Worth. We treat every customer like a neighbor.' },
              { icon: Award, title: 'Excellence', desc: 'From our inventory selection to our financing process, we strive for the highest standards.' }
            ].map((value) => (
              <div key={value.title} className="bg-[#1a1a1a] p-10 rounded-[40px] shadow-sm border border-white/10 space-y-6 hover:shadow-xl transition-all group">
                <div className="bg-white/5 p-4 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                  <value.icon className="text-brand-accent group-hover:text-white" size={32} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* History Timeline */}
        <div className="bg-[#0a0a0a] text-white p-12 md:p-24 rounded-[60px] space-y-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Our History</span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                  A Legacy of <br />
                  <span className="italic text-brand-accent">Excellence</span>
                </h2>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                Over the past decade, we've helped thousands of families find reliable transportation. Our commitment to quality has never wavered.
              </p>
            </div>

            <div className="space-y-12">
              {[
                { year: '2011', title: 'The Beginning', desc: 'M USA Auto Sales opens its first location in Haltom City with just 10 vehicles.' },
                { year: '2015', title: 'Expansion', desc: 'We expanded our lot and service center to accommodate growing demand.' },
                { year: '2021', title: 'Modern Era', desc: 'Launched our digital inventory system and streamlined financing process.' },
                { year: '2026', title: 'Today', desc: 'Continuing to serve our community with the best selection of pre-owned vehicles.' }
              ].map((milestone) => (
                <div key={milestone.year} className="flex gap-8 group">
                  <div className="text-brand-accent font-serif text-3xl font-bold group-hover:scale-110 transition-transform">{milestone.year}</div>
                  <div className="space-y-2">
                    <h4 className="font-serif text-xl font-bold text-white">{milestone.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
