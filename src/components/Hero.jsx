import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero({ onOrderClick }) {
  const containerRef = useRef(null);
  const subtitleRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const buttonsRef = useRef(null);
  const cupRef = useRef(null);
  const beansRef = useRef([]);
  const steam1Ref = useRef(null);
  const steam2Ref = useRef(null);
  const steam3Ref = useRef(null);

  useEffect(() => {
    // Entrance animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.fromTo(subtitleRef.current, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.3 }
    );
    
    tl.fromTo(headingRef.current,
      { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 1.0 },
      '-=0.6'
    );

    tl.fromTo(textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.6'
    );

    tl.fromTo(buttonsRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.5'
    );

    tl.fromTo(cupRef.current,
      { opacity: 0, scale: 0.85, rotate: -3 },
      { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: 'back.out(1.1)' },
      '-=0.9'
    );

    // Floating animations for the cup
    gsap.to(cupRef.current, {
      y: -12,
      duration: 3.5,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1
    });

    // Steam rising wave animations
    gsap.fromTo([steam1Ref.current, steam2Ref.current, steam3Ref.current],
      { y: 10, opacity: 0, scaleX: 0.9 },
      {
        y: -15,
        opacity: 0.6,
        scaleX: 1.1,
        duration: 3.5,
        stagger: 0.7,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true
      }
    );

    // Floating animations for the beans
    beansRef.current.forEach((bean, idx) => {
      if (bean) {
        gsap.to(bean, {
          y: idx % 2 === 0 ? -22 : 20,
          x: idx % 3 === 0 ? 12 : -12,
          rotation: idx % 2 === 0 ? 35 : -35,
          duration: 4.2 + idx * 0.8,
          ease: 'power1.inOut',
          yoyo: true,
          repeat: -1,
          delay: idx * 0.3
        });
      }
    });
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#1c0f0d] to-[#130907]"
    >
      {/* Decorative ambient gold glow */}
      <div className="absolute top-[20%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#c8a27b]/8 blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-[#b5835a]/5 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Content Column (6 cols) */}
        <div className="lg:col-span-6 text-left space-y-7 max-w-2xl">
          <p
            ref={subtitleRef}
            className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold"
          >
            Discover the Power of Real
          </p>
          <h1
            ref={headingRef}
            className="text-8xl sm:text-9xl lg:text-[10rem] font-bold tracking-tight text-[#f7f4ef] leading-[0.85]"
          >
            Coffee
          </h1>
          <p
            ref={textRef}
            className="text-lg sm:text-xl text-[#e5dfd5]/90 leading-relaxed font-light"
          >
            Our carefully curated coffee is designed to give you the
            energy and focus you need to make every moment count. Experience
            luxury in every sip.
          </p>
          <div ref={buttonsRef} className="flex flex-wrap gap-5 pt-3">
            <button
              onClick={onOrderClick}
              className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] font-bold px-10 py-4.5 rounded-full shadow-2xl hover:shadow-[#c8a27b]/30 transition-all duration-300 hover:scale-105 cursor-pointer text-base"
            >
              Order Now
            </button>
            <a
              href="#menu"
              className="border border-[#c8a27b]/40 hover:border-[#c8a27b] text-[#f7f4ef] hover:text-[#c8a27b] font-semibold px-10 py-4.5 rounded-full transition-all duration-300 hover:bg-[#c8a27b]/5 cursor-pointer text-center text-base"
            >
              Explore Menu
            </a>
          </div>
        </div>

        {/* Right Visuals Column (6 cols) */}
        <div className="lg:col-span-6 relative flex justify-center items-center h-[350px] sm:h-[450px] lg:h-[550px] w-full">
          
          {/* Layered Floating Coffee Beans */}
          <div
            ref={(el) => (beansRef.current[0] = el)}
            className="absolute top-[8%] left-[8%] z-20 w-16 h-11 pointer-events-none"
          >
            <svg viewBox="0 0 50 35" fill="none" className="w-full h-full opacity-90 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              <ellipse cx="25" cy="17.5" rx="25" ry="17.5" fill="#2a1b18" />
              <path d="M5 17.5 C15 5, 35 30, 45 17.5" stroke="#c8a27b" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div
            ref={(el) => (beansRef.current[1] = el)}
            className="absolute top-[12%] right-[10%] z-20 w-11 h-8 pointer-events-none"
          >
            <svg viewBox="0 0 50 35" fill="none" className="w-full h-full opacity-80 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              <ellipse cx="25" cy="17.5" rx="25" ry="17.5" fill="#1c0f0d" />
              <path d="M5 17.5 C12 8, 38 27, 45 17.5" stroke="#b5835a" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <div
            ref={(el) => (beansRef.current[2] = el)}
            className="absolute bottom-[18%] left-[10%] z-20 w-14 h-10 pointer-events-none"
          >
            <svg viewBox="0 0 50 35" fill="none" className="w-full h-full opacity-85 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              <ellipse cx="25" cy="17.5" rx="25" ry="17.5" fill="#2a1b18" />
              <path d="M5 17.5 C15 25, 35 10, 45 17.5" stroke="#c8a27b" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div
            ref={(el) => (beansRef.current[3] = el)}
            className="absolute bottom-[22%] right-[12%] z-20 w-16 h-11 pointer-events-none"
          >
            <svg viewBox="0 0 50 35" fill="none" className="w-full h-full opacity-90 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
              <ellipse cx="25" cy="17.5" rx="25" ry="17.5" fill="#130907" stroke="#c8a27b" strokeWidth="0.5" />
              <path d="M5 17.5 C15 10, 35 25, 45 17.5" stroke="#b5835a" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Floating Gold Dust Particles */}
          <div className="absolute top-[30%] right-[15%] w-2.5 h-2.5 rounded-full bg-[#c8a27b] opacity-40 blur-[1px] floating-element-fast pointer-events-none" />
          <div className="absolute bottom-[35%] left-[25%] w-1.5 h-1.5 rounded-full bg-[#b5835a] opacity-50 blur-[0.5px] floating-element-slow pointer-events-none" />
          <div className="absolute top-[45%] left-[15%] w-2 h-2 rounded-full bg-[#c8a27b] opacity-35 blur-[1px] floating-element pointer-events-none" />

          {/* Coffee Cup Container with radial gold glow & animated SVG Steam */}
          <div
            ref={cupRef}
            className="relative w-full max-w-[480px] sm:max-w-[550px] lg:max-w-[620px] aspect-square flex items-center justify-center"
          >
            {/* Sunburst radial gold backglow */}
            <div className="absolute inset-0 bg-radial-gradient from-[#c8a27b]/25 via-[#c8a27b]/5 to-transparent rounded-full filter blur-[90px] mix-blend-screen opacity-75 pointer-events-none" />
            
            {/* Animated Rising SVG Steam (perfect overlay positioned at lip of cup) */}
            <svg className="absolute bottom-[58%] sm:bottom-[60%] lg:bottom-[62%] left-[48%] -translate-x-1/2 w-32 h-36 z-25 pointer-events-none" viewBox="0 0 100 150">
              <path ref={steam1Ref} d="M30 130 C 20 100, 45 70, 30 40 T 35 10" fill="none" stroke="url(#steam-glow)" strokeWidth="3" strokeLinecap="round" />
              <path ref={steam2Ref} d="M50 145 C 65 110, 40 80, 55 50 T 45 15" fill="none" stroke="url(#steam-glow)" strokeWidth="2.5" strokeLinecap="round" />
              <path ref={steam3Ref} d="M68 135 C 55 105, 75 75, 60 45 T 65 12" fill="none" stroke="url(#steam-glow)" strokeWidth="2" strokeLinecap="round" />
              <defs>
                <linearGradient id="steam-glow" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#c8a27b" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#f7f4ef" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#f7f4ef" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <img
              src="/hero_coffee.png"
              alt="Luxury Coffee Break Cup"
              className="w-full h-auto object-contain filter drop-shadow-[0_30px_60px_rgba(0,0,0,0.95)] relative z-10"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
