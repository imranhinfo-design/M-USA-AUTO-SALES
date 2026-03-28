import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, ArrowRight, Share2 } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { COMPANY_INFO } from '../constants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you shortly.');
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto w-full min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Info */}
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Contact Us</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              Get In <span className="italic text-brand-accent">Touch</span> With Us
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl font-light leading-relaxed">
              Have questions about a vehicle or financing? Our team is here to help. 
              Visit our lot or send us a message today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {COMPANY_INFO.locations.map((loc, idx) => (
              <div key={idx} className="space-y-4 p-8 bg-[#1a1a1a] rounded-[40px] shadow-sm border border-white/10 hover:border-brand-accent transition-all group">
                <div className="bg-white/5 p-4 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                  <MapPin className="text-brand-accent group-hover:text-[#1a1a1a]" size={24} />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{loc.name}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {loc.address}
                </p>
                <a href={`tel:${loc.phone}`} className="text-brand-accent hover:text-white transition-colors block font-bold">
                  {loc.phone}
                </a>
              </div>
            ))}

            <div className="space-y-4 p-8 bg-[#1a1a1a] rounded-[40px] shadow-sm border border-white/10 hover:border-brand-accent transition-all group">
              <div className="bg-white/5 p-4 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                <Mail className="text-brand-accent group-hover:text-[#1a1a1a]" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Email Us</h3>
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-gray-400 hover:text-brand-accent transition-colors block">
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="space-y-4 p-8 bg-[#1a1a1a] rounded-[40px] shadow-sm border border-white/10 hover:border-brand-accent transition-all group">
              <div className="bg-white/5 p-4 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                <Clock className="text-brand-accent group-hover:text-[#1a1a1a]" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Hours</h3>
              <div className="text-gray-400 text-sm space-y-1">
                <div className="flex justify-between"><span>Mon-Fri:</span> <span>{COMPANY_INFO.hours.mon_fri}</span></div>
                <div className="flex justify-between"><span>Sat:</span> <span>{COMPANY_INFO.hours.sat}</span></div>
                <div className="flex justify-between"><span>Sun:</span> <span>{COMPANY_INFO.hours.sun}</span></div>
              </div>
            </div>
          </div>

          <div className="aspect-video rounded-[40px] overflow-hidden shadow-xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3353.123456789!2d-97.2654321!3d32.7890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e7987654321:0x1234567890abcdef!2s5200%20E%20Belknap%20St%2C%20Haltom%20City%2C%20TX%2076117!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0a0a0a] p-12 md:p-20 rounded-[60px] shadow-2xl relative overflow-hidden text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
          
          <div className="relative z-10 space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Send Us a <span className="italic text-brand-accent">Message</span>
              </h2>
              <p className="text-gray-400">Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 rounded-2xl border border-white/10 focus:ring-2 focus:ring-brand-accent transition-all text-white placeholder:text-gray-500"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 rounded-2xl border border-white/10 focus:ring-2 focus:ring-brand-accent transition-all text-white placeholder:text-gray-500"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 rounded-2xl border border-white/10 focus:ring-2 focus:ring-brand-accent transition-all text-white placeholder:text-gray-500"
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Subject</label>
                <select
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 rounded-2xl border border-white/10 focus:ring-2 focus:ring-brand-accent transition-all text-white appearance-none cursor-pointer placeholder:text-gray-500"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                >
                  <option className="bg-[#0a0a0a]">General Inquiry</option>
                  <option className="bg-[#0a0a0a]">Vehicle Availability</option>
                  <option className="bg-[#0a0a0a]">Financing Question</option>
                  <option className="bg-[#0a0a0a]">Trade-In Quote</option>
                  <option className="bg-[#0a0a0a]">Service Request</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-6 py-4 bg-white/5 rounded-2xl border border-white/10 focus:ring-2 focus:ring-brand-accent transition-all text-white resize-none"
                  placeholder="How can we help you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3 bg-brand-accent hover:bg-white hover:text-brand-ink">
                <Send size={20} />
                Send Message
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
