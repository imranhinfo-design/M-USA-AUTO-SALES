import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Clock, ArrowRight, Car } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-12 mb-16">
        {/* Brand & Mission */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <img src={COMPANY_INFO.logo} alt={COMPANY_INFO.name} className="h-12 w-auto object-contain" referrerPolicy="no-referrer" />
          </Link>
          <p className="text-gray-400 leading-relaxed max-w-xs">
            Your trusted destination for quality pre-owned vehicles in Haltom City and the greater Fort Worth area. We provide quick, simple, and no-hassle financing for everyone.
          </p>
          <div className="flex gap-4">
            <a href={COMPANY_INFO.social.facebook} className="bg-white/10 p-3 rounded-full hover:bg-brand-accent transition-colors">
              <Facebook size={18} />
            </a>
            <a href={COMPANY_INFO.social.instagram} className="bg-white/10 p-3 rounded-full hover:bg-brand-accent transition-colors">
              <Instagram size={18} />
            </a>
            <a href={COMPANY_INFO.social.twitter} className="bg-white/10 p-3 rounded-full hover:bg-brand-accent transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="font-serif text-xl font-bold">Quick Links</h3>
          <ul className="space-y-3">
            {['Inventory', 'Financing', 'About Us', 'Contact', 'We Value Your Opinion'].map((item) => (
              <li key={item}>
                <Link 
                  to={item === 'We Value Your Opinion' ? '/contact' : `/${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-gray-400 hover:text-brand-accent flex items-center gap-2 group"
                >
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="font-serif text-xl font-bold">Contact Us</h3>
          <div className="space-y-6">
            {COMPANY_INFO.locations.map((loc, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-white font-bold text-sm">{loc.name}</h4>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin className="text-brand-accent shrink-0 mt-1" size={16} />
                  <span>{loc.address}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <Phone className="text-brand-accent shrink-0" size={16} />
                  <a href={`tel:${loc.phone}`} className="hover:text-brand-accent transition-colors">
                    {loc.phone}
                  </a>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-3 text-gray-400 text-sm pt-2 border-t border-white/10">
              <Mail className="text-brand-accent shrink-0" size={16} />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-brand-accent transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Business Hours */}
        <div className="space-y-6">
          <h3 className="font-serif text-xl font-bold">Business Hours</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-400">
              <Clock className="text-brand-accent shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-white text-sm font-medium">Mon - Fri</span>
                <span>{COMPANY_INFO.hours.mon_fri}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Clock className="text-brand-accent shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-white text-sm font-medium">Saturday</span>
                <span>{COMPANY_INFO.hours.sat}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h3 className="font-serif text-xl font-bold">Newsletter</h3>
          <p className="text-gray-400 text-sm">Subscribe to get the latest updates on our inventory and special offers.</p>
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-accent transition-all outline-none"
            />
            <button className="bg-brand-accent text-black py-3 rounded-xl font-bold text-sm hover:bg-white hover:text-black transition-all">
              Subscribe Now
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {currentYear} {COMPANY_INFO.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
