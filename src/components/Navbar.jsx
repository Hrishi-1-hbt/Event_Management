import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onCreateClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-orange-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg transform hover:scale-110 transition-transform">
                E
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping" />
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                OmniFairGlobal
              </span>
              <p className="text-xs text-gray-500 font-medium">Premium Events</p>
            </div>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8 text-sm font-semibold">
            <a href="#home" className="text-gray-700 hover:text-orange-600 transition-all hover:scale-110 transform">
              Home
            </a>
            <a href="#services" className="text-gray-700 hover:text-orange-600 transition-all hover:scale-110 transform">
              Services
            </a>
            <a href="#events" className="text-gray-700 hover:text-orange-600 transition-all hover:scale-110 transform">
              Events
            </a>
            <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-all hover:scale-110 transform">
              Contact
            </a>
            <button
              onClick={onCreateClick}
              className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-2 rounded-full text-xs shadow hover:shadow-lg transition-all"
            >
              + Create Event
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-100 rounded-lg transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-orange-100 pt-4 animate-fade-in">
            <a
              href="#home"
              className="block text-gray-700 hover:text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg transition-all font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#services"
              className="block text-gray-700 hover:text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg transition-all font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#events"
              className="block text-gray-700 hover:text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg transition-all font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Events
            </a>
            <a
              href="#contact"
              className="block text-gray-700 hover:text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg transition-all font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <button
              onClick={() => {
                onCreateClick();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-center bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-3 rounded-2xl font-semibold shadow hover:shadow-lg transition-all"
            >
              + Create Event
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
