import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <h1 className="text-3xl font-bold text-wedding-gold">Sweet Dreams</h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`${
                isActive('/') ? 'text-wedding-gold' : 'text-gray-700'
              } hover:text-wedding-gold transition-colors duration-300 font-medium`}
            >
              Home
            </Link>
            <Link
              to="/gallery"
              className={`${
                isActive('/gallery') ? 'text-wedding-gold' : 'text-gray-700'
              } hover:text-wedding-gold transition-colors duration-300 font-medium`}
            >
              Gallery
            </Link>
            <Link
              to="/booking"
              className={`${
                isActive('/booking') ? 'text-wedding-gold' : 'text-gray-700'
              } hover:text-wedding-gold transition-colors duration-300 font-medium`}
            >
              Book Now
            </Link>
            <Link
              to="/about"
              className={`${
                isActive('/about') ? 'text-wedding-gold' : 'text-gray-700'
              } hover:text-wedding-gold transition-colors duration-300 font-medium`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`${
                isActive('/contact') ? 'text-wedding-gold' : 'text-gray-700'
              } hover:text-wedding-gold transition-colors duration-300 font-medium`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-wedding-gold focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/') ? 'text-wedding-gold bg-wedding-pink' : 'text-gray-700'
              } block px-3 py-2 rounded-md text-base font-medium hover:text-wedding-gold hover:bg-wedding-pink transition-colors duration-300`}
            >
              Home
            </Link>
            <Link
              to="/gallery"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/gallery') ? 'text-wedding-gold bg-wedding-pink' : 'text-gray-700'
              } block px-3 py-2 rounded-md text-base font-medium hover:text-wedding-gold hover:bg-wedding-pink transition-colors duration-300`}
            >
              Gallery
            </Link>
            <Link
              to="/booking"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/booking') ? 'text-wedding-gold bg-wedding-pink' : 'text-gray-700'
              } block px-3 py-2 rounded-md text-base font-medium hover:text-wedding-gold hover:bg-wedding-pink transition-colors duration-300`}
            >
              Book Now
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/about') ? 'text-wedding-gold bg-wedding-pink' : 'text-gray-700'
              } block px-3 py-2 rounded-md text-base font-medium hover:text-wedding-gold hover:bg-wedding-pink transition-colors duration-300`}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/contact') ? 'text-wedding-gold bg-wedding-pink' : 'text-gray-700'
              } block px-3 py-2 rounded-md text-base font-medium hover:text-wedding-gold hover:bg-wedding-pink transition-colors duration-300`}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
