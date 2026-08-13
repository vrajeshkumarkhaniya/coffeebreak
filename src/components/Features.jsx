import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bean, Award, Coffee, Gem } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardRefs.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  const featureList = [
    {
      num: '01',
      title: 'Supreme Beans',
      description: 'Carefully selected beans from single-origin farms for a rich and memorable flavor.',
      icon: Bean,
    },
    {
      num: '02',
      title: 'High Quality',
      description: 'Strict standards, organic farming, and meticulous micro-batch roasting in every cup.',
      icon: Award,
    },
    {
      num: '03',
      title: 'Extraordinary Taste',
      description: 'Rich profiles crafted for passionate coffee lovers who appreciate refined notes.',
      icon: Coffee,
    },
    {
      num: '04',
      title: 'Affordable Luxury',
      description: 'An elevated, luxurious sensory experience without the unreasonable high price tags.',
      icon: Gem,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="py-20 bg-[#1c0f0d] relative overflow-hidden"
    >
      {/* Subtle details */}
      <div className="absolute top-[40%] left-[5%] w-[400px] h-[400px] bg-[#c8a27b]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center space-y-16">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold">
            Our Standards
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef]">
            Why Are We Different?
          </h2>
          <p className="text-base sm:text-lg text-[#e5dfd5]/85 font-light leading-relaxed">
            We do not just make coffee, we curate daily moments. Our dedication to perfection is expressed in every single step.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.num}
                ref={(el) => (cardRefs.current[idx] = el)}
                className="bg-[#130907]/70 border border-[#c8a27b]/15 p-2.5 rounded-[2rem] transition-all duration-500 relative group shadow-xl hover:-translate-y-3 hover:border-[#c8a27b]/40 hover:shadow-[0_20px_45px_rgba(0,0,0,0.85),0_0_20px_rgba(200,162,123,0.08)]"
              >
                {/* Glowing subtle card indicator on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#c8a27b]/8 rounded-bl-full filter blur-[15px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Double layered inner gold outline container */}
                <div className="border border-[#c8a27b]/10 rounded-[1.5rem] p-6 h-[300px] flex flex-col justify-between items-stretch">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-[#c8a27b]/8 border border-[#c8a27b]/15 rounded-2xl text-[#c8a27b] transition-all duration-300 group-hover:bg-[#c8a27b] group-hover:text-[#130907] group-hover:scale-105 shadow-md">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span 
                        style={{ textShadow: '0 0 10px rgba(200, 162, 123, 0.15)' }}
                        className="font-serif text-3xl font-bold text-[#c8a27b]/20 group-hover:text-[#c8a27b]/40 transition-colors duration-300"
                      >
                        {feature.num}
                      </span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#f7f4ef] mb-3 group-hover:text-[#c8a27b] transition-colors duration-250">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#e5dfd5]/80 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                  
                  <div className="w-12 h-[2px] bg-[#c8a27b]/25 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
