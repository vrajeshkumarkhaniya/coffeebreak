import React, { useState, useEffect } from 'react';
import { Coffee, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#story' },
    { name: 'Offers', href: '#offers' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#130907]/95 backdrop-blur-lg border-b border-[#c8a27b]/20 py-4 shadow-xl'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2.5 group">
          <div className="p-2 bg-[#c8a27b]/10 rounded-xl group-hover:bg-[#c8a27b]/20 transition-colors duration-300">
            <Coffee className="h-6 w-6 text-[#c8a27b] transition-transform duration-500 group-hover:rotate-12" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-[#f7f4ef]">
            Coffee <span className="text-[#c8a27b]">Break</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-medium text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200 relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c8a27b] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center space-x-6">
          <button className="text-base font-medium text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200 cursor-pointer">
            Sign In
          </button>
          <button className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] text-base font-semibold px-6 py-2.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden p-2 rounded-lg bg-[#c8a27b]/5 hover:bg-[#c8a27b]/10 text-[#f7f4ef] hover:text-[#c8a27b] transition-colors duration-200 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[76px] bg-[#130907]/98 z-40 transition-all duration-400 ease-in-out md:hidden flex flex-col items-center justify-start pt-12 space-y-6 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-serif text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
        <div className="w-4/5 border-t border-[#c8a27b]/10 my-6"></div>
        <div className="flex flex-col items-center space-y-4 w-full px-12 pb-12">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center py-3.5 text-lg font-medium text-[#e5dfd5] hover:text-[#c8a27b] border border-[#c8a27b]/20 rounded-full transition-colors cursor-pointer"
          >
            Sign In
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center py-3.5 text-lg font-semibold bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] rounded-full transition-all shadow-md cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
