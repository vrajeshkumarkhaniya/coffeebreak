import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(1); // Center card active by default
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 40 },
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

  const reviews = [
    {
      id: 0,
      name: 'Tyler Sterling',
      role: 'Coffee Connoisseur',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Sourcing my espresso beans from Coffee Break has completely elevated my morning ritual. The beans arrive incredibly fresh, with rich aromas and subtle chocolatey notes. Truly premium.'
    },
    {
      id: 1,
      name: 'Sophia Laurent',
      role: 'Gastronomy Critic',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'The Mocha and Latte blends are outstanding. Coffee Break successfully captures the warmth and luxury of an artisanal café. Their attention to bean origin is exceptional.'
    },
    {
      id: 2,
      name: 'Julian Vance',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Their Cold Java is what fuels my long creative sessions. It is incredibly smooth and low-acid, but packed with focus. The premium brand design translates fully into the product quality.'
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      ref={containerRef}
      className="py-20 bg-[#130907] relative overflow-hidden"
    >
      {/* Ambient background details */}
      <div className="absolute top-[30%] right-[-5%] w-[350px] h-[350px] bg-[#c8a27b]/4 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-5%] w-[300px] h-[300px] bg-[#b5835a]/3 rounded-full blur-[85px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="space-y-4 text-center">
          <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef]">
            Customer Reviews
          </h2>
          <p className="text-base sm:text-lg text-[#e5dfd5]/80 font-light max-w-xl mx-auto">
            Read what coffee lovers and gastronomy critics are saying about the Coffee Break lifestyle.
          </p>
        </div>

        {/* Testimonials Layout */}
        {/* Desktop View: 3 cards side-by-side, hovered/active card is highlighted */}
        <div className="hidden lg:grid grid-cols-3 gap-8 items-stretch pt-4">
          {reviews.map((review, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={review.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`bg-[#1c0f0d]/80 border-2 rounded-3xl p-8 flex flex-col justify-between space-y-6 transition-all duration-500 relative cursor-pointer shadow-xl ${
                  isActive
                    ? 'border-[#c8a27b] scale-103 shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(200,162,123,0.06)]'
                    : 'border-[#c8a27b]/12 opacity-60 hover:opacity-100 hover:border-[#c8a27b]/45'
                }`}
              >
                <div className="absolute top-6 right-8 text-[#c8a27b]/10">
                  <Quote className="h-12 w-12 rotate-180" />
                </div>

                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex space-x-1 text-left">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-[#c8a27b] text-[#c8a27b]" />
                    ))}
                  </div>
                  <p className="text-base sm:text-lg text-[#e5dfd5] font-light italic leading-relaxed text-left">
                    "{review.text}"
                  </p>
                </div>

                {/* Avatar info */}
                <div className="flex items-center space-x-4 pt-4 border-t border-[#c8a27b]/10">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className={`w-14 h-14 rounded-full object-cover border-2 transition-colors duration-500 ${
                      isActive ? 'border-[#c8a27b]' : 'border-[#c8a27b]/20'
                    }`}
                  />
                  <div className="text-left">
                    <h4 className="text-[#f7f4ef] font-serif font-bold text-base">
                      {review.name}
                    </h4>
                    <p className="text-[#e5dfd5]/60 text-xs uppercase tracking-wider">
                      {review.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet View: Animated Carousel */}
        <div className="lg:hidden relative max-w-xl mx-auto bg-[#1c0f0d]/80 border-2 border-[#c8a27b]/25 p-8 sm:p-12 rounded-3xl backdrop-blur-sm shadow-xl">
          <div className="absolute top-6 right-8 text-[#c8a27b]/10">
            <Quote className="h-12 w-12 rotate-180" />
          </div>

          <div className="space-y-6">
            <div className="flex justify-center space-x-1">
              {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-[#c8a27b] text-[#c8a27b]" />
              ))}
            </div>

            <p className="text-base sm:text-lg text-[#e5dfd5] font-light italic leading-relaxed text-center">
              "{reviews[activeIndex].text}"
            </p>

            <div className="flex items-center justify-center space-x-4 pt-4 border-t border-[#c8a27b]/10">
              <img
                src={reviews[activeIndex].avatar}
                alt={reviews[activeIndex].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#c8a27b]"
              />
              <div className="text-left">
                <h4 className="text-[#f7f4ef] font-serif font-bold text-base">
                  {reviews[activeIndex].name}
                </h4>
                <p className="text-[#e5dfd5]/60 text-xs uppercase tracking-wider">
                  {reviews[activeIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-[#c8a27b]/15 bg-[#130907] text-[#c8a27b] hover:bg-[#c8a27b] hover:text-[#130907] transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-[#c8a27b]/15 bg-[#130907] text-[#c8a27b] hover:bg-[#c8a27b] hover:text-[#130907] transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Carousel indicators (mobile only) */}
        <div className="flex justify-center space-x-2 lg:hidden">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-[#c8a27b]' : 'w-1.5 bg-[#c8a27b]/30'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
