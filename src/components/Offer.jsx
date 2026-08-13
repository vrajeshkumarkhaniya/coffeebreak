import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Percent, ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Offer({ onShopNowClick }) {
  const containerRef = useRef(null);
  const textContainerRef = useRef(null);
  const bagRefs = useRef([]);

  useEffect(() => {
    // Reveal text container
    gsap.fromTo(textContainerRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // Reveal and animate bags with staggered entrance
    gsap.fromTo(bagRefs.current,
      { opacity: 0, y: 80, scale: 0.9, rotate: -10 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: (i) => (i === 0 ? -6 : i === 1 ? 0 : 6),
        duration: 1.2,
        stagger: 0.15,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // Infinite float for each bag at different frequencies
    bagRefs.current.forEach((bag, idx) => {
      if (bag) {
        gsap.to(bag, {
          y: idx === 0 ? -12 : idx === 1 ? 15 : -8,
          duration: 4.5 + idx * 0.7,
          ease: 'power1.inOut',
          yoyo: true,
          repeat: -1,
          delay: idx * 0.2
        });
      }
    });
  }, []);

  const offerBags = [
    {
      label: 'Reserve Roast',
      beans: 'Sumatra Mandheling',
      color: 'from-[#c8a27b]/20 to-[#130907]',
      border: 'border-[#c8a27b]/30',
      tag: 'Dark',
      img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80'
    },
    {
      label: 'Single Origin',
      beans: 'Ethiopian Yirgacheffe',
      color: 'from-[#b5835a]/25 to-[#130907]',
      border: 'border-[#b5835a]/45',
      tag: 'Medium',
      img: 'https://images.unsplash.com/photo-1610631780828-2b368b790b1e?auto=format&fit=crop&w=300&q=80'
    },
    {
      label: 'House Blend',
      beans: 'Classic Roast Blend',
      color: 'from-[#2a1b18] to-[#130907]',
      border: 'border-[#c8a27b]/15',
      tag: 'Signature',
      img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=300&q=80'
    }
  ];

  return (
    <section
      ref={containerRef}
      id="offers"
      className="py-20 bg-[#1c0f0d] relative overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-[#c8a27b]/6 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-[#b5835a]/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Banner container */}
        <div className="bg-gradient-to-r from-[#130907] to-[#2a1b18] border-2 border-[#c8a27b]/15 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between">
          
          {/* Left: Promotion Info (takes 5 cols on lg) */}
          <div ref={textContainerRef} className="p-8 sm:p-12 lg:p-16 text-left space-y-6 lg:max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-[#c8a27b]/10 text-[#c8a27b] px-4 py-1.5 rounded-full border border-[#c8a27b]/25">
              <Percent className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-wider uppercase">Limited Time Reserve Offer</span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl font-serif font-bold text-[#f7f4ef] leading-tight">
              Up To <span className="text-[#c8a27b]">50% Off</span> Our Selected Blends
            </h2>
            
            <p className="text-base sm:text-lg text-[#e5dfd5]/85 font-light leading-relaxed">
              Experience the highest tier of gourmet coffee. Sign up for our newsletter today or make your first subscription purchase to unlock up to 50% discount on single-origin dark roast collections.
            </p>
            
            <div className="pt-4">
              <button
                onClick={onShopNowClick}
                className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold px-8 py-4.5 rounded-full flex items-center space-x-2.5 shadow-lg hover:shadow-[#c8a27b]/10 transition-all hover:scale-105 cursor-pointer text-base"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Layered Coffee Packaging Composition */}
          <div className="w-full lg:w-1/2 relative min-h-[350px] lg:min-h-[480px] bg-[#130907]/30 flex items-center justify-center p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-[#c8a27b]/10 overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient from-[#c8a27b]/6 to-transparent pointer-events-none" />
            
            {/* Layered stack of coffee bags */}
            <div className="relative flex justify-center items-center w-full max-w-[420px] h-[300px]">
              {offerBags.map((bag, index) => (
                <div
                  key={index}
                  ref={(el) => (bagRefs.current[index] = el)}
                  style={{
                    zIndex: index === 1 ? 10 : 5,
                    transform: `translateX(${(index - 1) * 75}px) rotate(${(index - 1) * 6}deg)`,
                  }}
                  className={`absolute w-[150px] sm:w-[170px] aspect-[2/3] bg-gradient-to-b ${bag.color} border-2 ${bag.border} rounded-2xl p-4 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:scale-105 hover:z-25 group`}
                >
                  {/* Top packaging detail */}
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-semibold tracking-widest text-[#c8a27b] bg-[#c8a27b]/10 px-2 py-0.5 rounded uppercase">
                      {bag.tag}
                    </span>
                    <Sparkles className="h-3 w-3 text-[#c8a27b]/40 group-hover:text-[#c8a27b] transition-colors" />
                  </div>

                  {/* Thumbnail Image inside Bag */}
                  <div className="my-2 h-[80px] w-full rounded-lg overflow-hidden bg-black/30 border border-[#c8a27b]/10">
                    <img
                      src={bag.img}
                      alt={bag.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Label details */}
                  <div className="text-left space-y-1">
                    <h4 className="font-serif text-sm font-bold text-[#f7f4ef] leading-tight">
                      {bag.label}
                    </h4>
                    <p className="text-[10px] text-[#e5dfd5]/60 leading-none">
                      {bag.beans}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
