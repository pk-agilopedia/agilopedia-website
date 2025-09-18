import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, X as XIcon, Instagram } from 'lucide-react';

interface FooterProps {
  onGetStarted?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onGetStarted }) => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Agilopedia</h3>
            <p className="mb-4">
              Empowering organizations with Agile-led delivery and Gen AI expertise to transform 
              software project management.
            </p>
            <div className="flex space-x-4">
              {/* Social media icons commented out as requested */}
              {/* 
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <XIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              */}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/services/agile-launch-setup" className="hover:text-white transition-colors">
                  Agile Launch Setup
                </a>
              </li>
              <li>
                <a href="/services/agile-pm-enablement" className="hover:text-white transition-colors">
                  Agile PM Enablement
                </a>
              </li>
              <li>
                <a href="/services/agile-transformation-blueprint" className="hover:text-white transition-colors">
                  Agile Transformation Blueprint
                </a>
              </li>
              <li>
                <a href="/services/delivery-excellence-program" className="hover:text-white transition-colors">
                  Delivery Excellence Program
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="/blog/all-articles" className="hover:text-white transition-colors">
                  Blogs
                </a>
              </li>     
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">             
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-primary-400 flex-shrink-0" />
                <button 
                  onClick={onGetStarted}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                  title="Click to send us a message"
                >
                  info@agilopedia.com
                </button>
              </li>
              <li className="text-sm text-gray-400 mt-2">
                Click above to send us your questions or queries
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Agilopedia. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;