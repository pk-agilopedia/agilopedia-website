import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NavLink } from '../ui/NavLink';
import { HashLink } from 'react-router-hash-link';

interface HeaderProps {
  onGetStarted?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGetStarted }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const toggleServices = () => setIsServicesOpen(!isServicesOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close services dropdown when clicking outside (desktop only)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const services = [
    { name: 'Agile Launch Setup', url: '/services/agile-launch-setup' },
    { name: 'Agile PM Enablement', url: '/services/agile-pm-enablement' },
    { name: 'Delivery Excellence Program', url: '/services/delivery-excellence-program' },
    { name: 'Agile Transformation Blueprint', url: '/services/agile-transformation-blueprint' }
  ];

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-primary-600 shadow-md py-2' : 'bg-primary-600 py-4'
        }`}
      >
        <div className="container flex items-center justify-between">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-accent-600">
              Agilopedia
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative" ref={servicesRef}>
              <button
                onClick={toggleServices}
                className="flex items-center text-white hover:text-gray-300 active:text-accent-400 focus:outline-none"
              >
                Services
                <ChevronDown 
                  size={16} 
                  className={`ml-1 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.url}
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {service.name}
                    </a>
                  ))}
                  <div className="border-t border-gray-200 mt-2 pt-2">
                    <a
                      href="/services"
                      className="block px-4 py-3 text-primary-600 hover:bg-primary-50 font-medium transition-colors"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      View All Services →
                    </a>
                  </div>
                </div>
              )}
            </div>
            <NavLink href="/templates" className="text-white hover:text-gray-300 active:text-accent-400">Templates</NavLink>
            <NavLink href="/blog/all-articles" className="text-white hover:text-gray-300 active:text-accent-400">Blogs</NavLink>
            <NavLink href="/about" className="text-white hover:text-gray-300 active:text-accent-400">About Us</NavLink>
            <HashLink smooth to="/#contact" className="text-white hover:text-gray-300 active:text-accent-400">Contact</HashLink>
            <a
              href="/login"
              className="ml-4 px-5 py-2 rounded-full bg-white text-primary-600 font-semibold shadow-md hover:shadow-lg hover:bg-gray-100 transition-colors"
            >
              Login
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white hover:text-gray-300 focus:outline-none"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white absolute w-full shadow-md z-40">
            <div className="container py-4 flex flex-col space-y-4">
              {/* Services Section - Always expanded on mobile */}
              <div>
                <div className="py-2 text-gray-800 font-medium border-b border-gray-200 mb-2">
                  Services
                </div>
                <div className="ml-4 space-y-2">
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.url}
                      className="block text-gray-800 hover:text-primary-600 py-2 text-sm border-l-2 border-gray-200 pl-3 hover:border-primary-300 transition-colors font-medium"
                      onClick={toggleMenu}
                    >
                      {service.name}
                    </a>
                  ))}
                  <div className="border-t border-gray-200 mt-3 pt-2 ml-3">
                    <a
                      href="/services"
                      className="block text-primary-600 hover:text-primary-700 font-semibold py-2 text-sm"
                      onClick={toggleMenu}
                    >
                      View All Services →
                    </a>
                  </div>
                </div>
              </div>
              
              <a 
                href="/templates" 
                onClick={toggleMenu} 
                className="text-gray-800 hover:text-primary-600 active:text-accent-400 py-2 font-medium"
              >
                Templates
              </a>
              <a 
                href="/blog/all-articles" 
                onClick={toggleMenu} 
                className="text-gray-800 hover:text-primary-600 active:text-accent-400 py-2 font-medium"
              >
                Blogs
              </a>
              <a 
                href="/about" 
                onClick={toggleMenu} 
                className="text-gray-800 hover:text-primary-600 active:text-accent-400 py-2 font-medium"
              >
                About Us
              </a>
              <HashLink 
                smooth 
                to="/#contact" 
                onClick={toggleMenu} 
                className="text-gray-800 hover:text-primary-600 active:text-accent-400 py-2 font-medium"
              >
                Contact
              </HashLink>
              <button
                onClick={() => {
                  onGetStarted?.();
                  toggleMenu();
                }}
                className="btn btn-primary rounded-full shadow-md hover:shadow-lg transition-all w-full text-center mt-4"
              >
                Get Started
              </button>
              <a
                href="/login"
                onClick={toggleMenu}
                className="w-full text-center mt-2 border border-primary-600 text-primary-600 rounded-full py-2 font-semibold hover:bg-primary-50 transition-colors"
              >
                Login
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;