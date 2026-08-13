import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Menu({ onOrderClick }) {
  const [favorites, setFavorites] = useState([]);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );
  }, []);

  const menuItems = [
    {
      id: 'espresso',
      name: 'Espresso',
      tagline: 'Rich & Creamy',
      description: 'Robust, full-bodied single shot with rich hazelnut crema and chocolatey undertones.',
      price: 4.50,
      image: '/menu_espresso.png'
    },
    {
      id: 'mocha',
      name: 'Mocha',
      tagline: 'Velvet Sweet',
      description: 'Perfect balance of espresso, velvety steamed milk, and deep rich chocolate cocoa.',
      price: 5.75,
      image: '/menu_mocha.png'
    },
    {
      id: 'latte',
      name: 'Latte',
      tagline: 'Silky Smooth',
      description: 'Espresso poured over rich steamed microfoam milk with signature hand-poured art.',
      price: 5.25,
      image: '/menu_latte.png'
    },
    {
      id: 'cold_java',
      name: 'Cold Java',
      tagline: 'Bold & Icy',
      description: 'Slow-steeped overnight cold brew served over ice for a crisp, low-acidity punch.',
      price: 6.00,
      image: '/menu_cold_java.png'
    }
  ];

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <section
      id="menu"
      ref={containerRef}
      className="py-20 bg-[#130907] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center space-y-16">
        
        {/* Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-sm font-semibold">
            The Selection
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef]">
            Delight In A New Mix Of The Coffee World
          </h2>
          <p className="text-base sm:text-lg text-[#e5dfd5]/85 font-light leading-relaxed">
            Explore our signature coffees and discover your next favorite. Every cup is brewed to order by certified baristas.
          </p>
        </div>

        {/* Menu Cards Grid - 4 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, idx) => {
            const isFav = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="bg-[#1c0f0d]/90 border border-[#c8a27b]/12 p-2.5 rounded-[2.2rem] transition-all duration-500 group flex flex-col justify-between shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85),0_0_20px_rgba(200,162,123,0.06)] hover:-translate-y-3 hover:border-[#c8a27b]/35"
              >
                <div className="border border-[#c8a27b]/10 rounded-[1.8rem] overflow-hidden flex flex-col justify-between h-full bg-[#130907]/45">
                  {/* Product Image Container (Taller & sharper) */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#2a1b18]/40 border-b border-[#c8a27b]/10">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-[850ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c0f0d] via-[#1c0f0d]/10 to-transparent opacity-75 pointer-events-none" />
                    
                    {/* Category Tag */}
                    <span className="absolute top-5 left-5 text-[10px] sm:text-xs font-semibold tracking-widest text-[#130907] bg-[#c8a27b] px-4 py-1.5 rounded-full uppercase shadow-md">
                      {item.tagline}
                    </span>

                    {/* Favorite Toggle Button */}
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-5 right-5 p-3 rounded-full bg-[#130907]/75 text-[#f7f4ef] hover:text-[#c8a27b] border border-[#c8a27b]/15 transition-all duration-300 hover:scale-110 hover:bg-[#130907] cursor-pointer z-20"
                      aria-label="Add to favorites"
                    >
                      <Heart
                        className={`h-4.5 w-4.5 transition-colors ${
                          isFav ? 'fill-[#c8a27b] text-[#c8a27b]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Details */}
                  <div className="p-6 text-left flex-grow flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline gap-2">
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#f7f4ef] group-hover:text-[#c8a27b] transition-colors duration-300">
                          {item.name}
                        </h3>
                        {/* Glowing gold price tag capsule */}
                        <span className="text-xs font-bold text-[#130907] bg-[#c8a27b] px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      
                      {/* Divider line */}
                      <div className="w-10 h-[1.5px] bg-[#c8a27b]/30 group-hover:w-16 transition-all duration-300" />
                      
                      <p className="text-sm sm:text-base text-[#e5dfd5]/85 font-light leading-relaxed h-[75px] line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <button
                      onClick={() => onOrderClick(item)}
                      className="w-full bg-[#c8a27b]/10 hover:bg-[#c8a27b] text-[#c8a27b] hover:text-[#130907] border border-[#c8a27b]/25 hover:border-transparent py-3.5 rounded-2xl text-base font-semibold transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-md"
                    >
                      Order Now
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
