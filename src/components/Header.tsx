import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Car } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { COMPANY_INFO } from '../constants';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Financing', path: '/financing' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md shadow-sm py-3 border-b border-white/10' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={COMPANY_INFO.logo} alt={COMPANY_INFO.name} className="h-12 w-auto object-contain" referrerPolicy="no-referrer" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'nav-link text-white',
                location.pathname === link.path ? 'text-brand-accent' : 'hover:text-brand-accent'
              )}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${COMPANY_INFO.locations[0].phone}`}
            className="flex items-center gap-2 bg-brand-accent text-[#0a0a0a] px-5 py-2 rounded-full text-sm font-bold hover:bg-white transition-colors"
          >
            <Phone size={16} />
            {COMPANY_INFO.locations[0].phone}
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-t border-white/10 p-6 shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-lg font-medium py-2 border-b border-white/5 text-white',
                  location.pathname === link.path ? 'text-brand-accent' : 'hover:text-brand-accent'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`tel:${COMPANY_INFO.locations[0].phone}`}
              className="flex items-center justify-center gap-2 bg-brand-accent text-[#0a0a0a] py-4 rounded-xl font-bold mt-4"
            >
              <Phone size={18} />
              Call Now: {COMPANY_INFO.locations[0].phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
