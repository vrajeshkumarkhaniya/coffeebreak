import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    const content = contentRef.current;

    // Fade-in image from the left
    gsap.fromTo(img,
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // Fade-in content from the right
    gsap.fromTo(content,
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-20 bg-[#130907] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Premium Coffee Image with Gold Corners & Luxury Framing */}
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#c8a27b]/25 relative group shadow-2xl shadow-black/80 p-2 bg-[#1c0f0d]/30">
            <div className="relative overflow-hidden rounded-2xl w-full h-[450px] sm:h-[500px] lg:h-[550px]">
              
              {/* Inner Gradient Darkener */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#130907]/80 via-transparent to-transparent z-10 pointer-events-none" />
              
              {/* Gold Corner Brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#c8a27b]/50 z-20 pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#c8a27b]/50 z-20 pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#c8a27b]/50 z-20 pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#c8a27b]/50 z-20 pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              
              <img
                ref={imgRef}
                src="/story_coffee.png"
                alt="Premium coffee roasting beans close up"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right: Story Content */}
          <div ref={contentRef} className="lg:col-span-5 text-left space-y-7">
            <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold">
              Our Legacy
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef] leading-tight">
              Crafting Exceptional Coffee Moments
            </h2>
            <div className="w-16 h-[2px] bg-[#c8a27b]" />
            <p className="text-base sm:text-lg text-[#e5dfd5]/90 font-light leading-relaxed">
              At Coffee Break, our journey begins in the high-altitude, volcanic soils of the world's most renowned coffee-growing regions. We selectively source only the top 1% of Arabica beans, ensuring each crop is harvested sustainably and under fair-trade principles.
            </p>
            <p className="text-sm sm:text-base text-[#e5dfd5]/75 font-light leading-relaxed">
              Our master roasters treat each batch as a unique work of art, roasting in small quantities to unlock the rich chocolate, caramel, and floral notes locked deep within. Whether you are starting your morning or taking a needed pause, we deliver the luxury cup you deserve.
            </p>
            <div className="pt-2">
              <a
                href="#menu"
                className="inline-flex items-center space-x-2.5 text-[#c8a27b] hover:text-[#b5835a] font-semibold tracking-wide transition-colors group cursor-pointer text-base"
              >
                <span>Discover More</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
