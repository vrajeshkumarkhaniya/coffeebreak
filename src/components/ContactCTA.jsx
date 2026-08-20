import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, CheckCircle } from 'lucide-react';
import { contactService } from '../services/contactService';

gsap.registerPlugin(ScrollTrigger);

export default function ContactCTA() {
  const containerRef = useRef(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await contactService.subscribeNewsletter(email);
    } catch (err) {
      // Ignore
    }
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-16 bg-[#1c0f0d] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] bg-[#c8a27b]/4 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-5%] w-[300px] h-[300px] bg-[#b5835a]/3 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
        
        {/* Texts */}
        <div className="space-y-4">
          <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold">
            Join the Experience
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef]">
            Your Perfect Coffee Moment Starts Here.
          </h2>
          <p className="text-base sm:text-lg text-[#e5dfd5]/85 font-light max-w-2xl mx-auto">
            Discover handcrafted coffee made for your everyday moments. Subscribe to our luxury reserve list and stay updated on rare single-origin beans.
          </p>
        </div>

        {/* Newsletter/Contact Form */}
        <div className="max-w-lg mx-auto">
          {submitted ? (
            <div className="flex items-center justify-center space-x-2.5 text-[#c8a27b] p-4.5 border border-[#c8a27b]/30 bg-[#c8a27b]/5 rounded-full animate-pulse">
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm sm:text-base font-semibold">You have been subscribed successfully!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="relative flex-grow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-[#130907] border-2 border-[#c8a27b]/20 focus:border-[#c8a27b] focus:ring-1 focus:ring-[#c8a27b] text-[#f7f4ef] text-base px-6 py-4 pl-14 rounded-full outline-none transition-all duration-300 shadow-inner"
                />
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#e5dfd5]/45" />
              </div>
              <button
                type="submit"
                className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold px-10 py-4.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-103 cursor-pointer shrink-0 text-base"
              >
                Reserve Access
              </button>
            </form>
          )}
        </div>

        {/* Secondary Links */}
        <div className="flex justify-center items-center space-x-8 pt-4 text-xs font-semibold tracking-wider uppercase text-[#e5dfd5]/60">
          <a href="#menu" className="hover:text-[#c8a27b] transition-colors duration-200">Explore Menu</a>
          <span className="h-1.5 w-1.5 rounded-full bg-[#c8a27b]/40" />
          <a href="mailto:hello@coffeebreak.com" className="hover:text-[#c8a27b] transition-colors duration-200">Contact Us</a>
        </div>

      </div>
    </section>
  );
}
