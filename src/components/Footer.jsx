import React from 'react';
import { Coffee } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'About', href: '#story' },
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
  ];

  const supportLinks = [
    { name: 'FAQ', href: '#' },
    { name: 'Shipping', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  const socials = [
    {
      icon: (props) => (
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: 'https://instagram.com'
    },
    {
      icon: (props) => (
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ),
      href: 'https://github.com'
    },
    {
      icon: (props) => (
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
      href: 'https://facebook.com'
    },
    {
      icon: (props) => (
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      ),
      href: 'https://twitter.com'
    }
  ];

  return (
    <footer className="bg-[#130907] border-t border-[#c8a27b]/10 text-[#e5dfd5]/80 relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#c8a27b]/2 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Footer Links & Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 relative z-10">
        
        {/* Brand Description Column */}
        <div className="md:col-span-5 space-y-4 text-left">
          <a href="#home" className="flex items-center space-x-2">
            <Coffee className="h-6 w-6 text-[#c8a27b]" />
            <span className="font-serif text-2xl font-bold tracking-wide text-[#f7f4ef]">
              Coffee <span className="text-[#c8a27b]">Break</span>
            </span>
          </a>
          <p className="text-sm font-light leading-relaxed max-w-sm">
            We are committed to delivering the ultimate coffee experience, from responsibly-sourced beans to artisanal brewing techniques. Take a break and immerse yourself in real flavor.
          </p>
          <div className="flex space-x-4 pt-2">
            {socials.map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-[#c8a27b]/10 hover:border-[#c8a27b] text-[#e5dfd5]/60 hover:text-[#c8a27b] bg-[#1c0f0d]/40 transition-all cursor-pointer"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Company Column */}
        <div className="md:col-span-2 text-left space-y-4">
          <h4 className="font-serif text-lg font-bold text-[#f7f4ef] tracking-wide uppercase text-xs">
            Company
          </h4>
          <ul className="space-y-2 text-sm font-light">
            {companyLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-[#c8a27b] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Column */}
        <div className="md:col-span-2 text-left space-y-4">
          <h4 className="font-serif text-lg font-bold text-[#f7f4ef] tracking-wide uppercase text-xs">
            Support
          </h4>
          <ul className="space-y-2 text-sm font-light">
            {supportLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-[#c8a27b] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div className="md:col-span-3 text-left space-y-4">
          <h4 className="font-serif text-lg font-bold text-[#f7f4ef] tracking-wide uppercase text-xs">
            Contact Us
          </h4>
          <ul className="space-y-2.5 text-sm font-light">
            <li>
              <span className="block text-xs uppercase tracking-wider text-[#e5dfd5]/40 font-semibold mb-0.5">Email</span>
              <a href="mailto:hello@coffeebreak.com" className="hover:text-[#c8a27b] transition-colors">
                hello@coffeebreak.com
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-[#e5dfd5]/40 font-semibold mb-0.5">Phone</span>
              <a href="tel:+1234567890" className="hover:text-[#c8a27b] transition-colors">
                +1 (234) 567-890
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-[#e5dfd5]/40 font-semibold mb-0.5">Location</span>
              <span className="text-[#e5dfd5]/75">
                123 Espresso Way, Manhattan, NY 10001
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Line */}
      <div className="border-t border-[#c8a27b]/10 py-6 text-center text-xs font-light tracking-wide text-[#e5dfd5]/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {currentYear} Coffee Break Inc. All rights reserved.</span>
          <span className="flex space-x-4">
            <a href="#" className="hover:text-[#c8a27b]">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-[#c8a27b]">Terms of Use</a>
          </span>
        </div>
      </div>

    </footer>
  );
}
