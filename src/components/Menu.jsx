import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ShoppingBag, Search, Eye } from 'lucide-react';
import { productService } from '../services/productService';
import { useWishlist } from '../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

export default function Menu({ onOrderClick, onQuickViewClick }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { toggleWishlist, isInWishlist } = useWishlist();

  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const defaultMenuItems = [
    { id: 'espresso', name: 'Espresso', tagline: 'Rich & Crema', category: 'hot', description: 'Robust, full-bodied single shot with rich hazelnut crema and chocolatey undertones.', price: 4.50, image: '/menu_espresso.png', stock: 50 },
    { id: 'cappuccino', name: 'Cappuccino', tagline: 'Velvet Foam', category: 'hot', description: 'Equal parts espresso, silky steamed milk, and a dense layer of airy microfoam froth.', price: 5.50, image: '/menu_cappuccino.png', stock: 40 },
    { id: 'latte', name: 'Caffè Latte', tagline: 'Silky Smooth', category: 'hot', description: 'Espresso poured over rich steamed microfoam milk with signature hand-poured bar art.', price: 5.90, image: '/menu_latte.png', stock: 60 },
    { id: 'mocha', name: 'Mocha', tagline: 'Decadent Cocoa', category: 'hot', description: 'Perfect balance of espresso, velvety steamed milk, and deep rich Dutch dark chocolate.', price: 6.20, image: '/menu_mocha.png', stock: 35 },
    { id: 'americano', name: 'Americano', tagline: 'Bold & Pure', category: 'hot', description: 'Double shot of rich espresso diluted with hot filtered water for a clean, intense flavor.', price: 4.20, image: '/menu_americano.png', stock: 50 },
    { id: 'flat_white', name: 'Flat White', tagline: 'Microfoam Pure', category: 'hot', description: 'Ristretto espresso shots poured with fine microfoam milk for a velvety espresso finish.', price: 5.80, image: '/menu_flat_white.png', stock: 30 },
    { id: 'caramel_macchiato', name: 'Caramel Macchiato', tagline: 'Golden Sweetness', category: 'specialty', description: 'Freshly steamed vanilla-infused milk marked with dark espresso and golden caramel drizzle.', price: 6.50, image: '/menu_caramel_macchiato.png', stock: 25 },
    { id: 'vanilla_latte', name: 'Vanilla Latte', tagline: 'Aromatic Blend', category: 'specialty', description: 'Smooth espresso blended with Madagascar vanilla bean syrup and velvety microfoam milk.', price: 6.20, image: '/menu_vanilla_latte.png', stock: 30 },
    { id: 'hazelnut_coffee', name: 'Hazelnut Coffee', tagline: 'Nutty Delight', category: 'specialty', description: 'Signature dark roast coffee infused with natural roasted hazelnut extract and warm spices.', price: 6.40, image: '/menu_hazelnut_coffee.png', stock: 28 },
    { id: 'cold_brew', name: 'Cold Brew', tagline: 'Steeped Perfection', category: 'cold', description: 'Slow-steeped for 20 hours overnight for a crisp, low-acidity punch and smooth profile.', price: 5.90, image: '/menu_cold_brew.png', stock: 40 },
    { id: 'iced_mocha', name: 'Iced Mocha', tagline: 'Chilled Decadence', category: 'cold', description: 'Espresso combined with bittersweet chocolate sauce, chilled milk, and served over ice.', price: 6.50, image: '/menu_iced_mocha.png', stock: 35 },
    { id: 'cold_java', name: 'Cold Java', tagline: 'Bold & Icy', category: 'cold', description: 'Handcrafted cold coffee brew infused with cream, dark cocoa, and chilled to icy perfection.', price: 6.40, image: '/menu_cold_java.png', stock: 45 }
  ];

  // Fetch products from backend API
  useEffect(() => {
    const fetchApiProducts = async () => {
      setLoading(true);
      try {
        const res = await productService.getProducts();
        if (res.success && res.data && res.data.length > 0) {
          setProducts(res.data);
        } else {
          setProducts(defaultMenuItems);
        }
      } catch (err) {
        setProducts(defaultMenuItems);
      } finally {
        setLoading(false);
      }
    };

    fetchApiProducts();
  }, []);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'hot', label: 'Hot Coffee' },
    { id: 'cold', label: 'Cold Coffee' },
    { id: 'specialty', label: 'Specialty' }
  ];

  // Filter products by category and search
  const filteredItems = products.filter(item => {
    const itemCat = (item.category || '').toLowerCase();
    const matchesCat = activeCategory === 'all' ||
      (activeCategory === 'hot' && (itemCat.includes('hot') || itemCat === 'hot')) ||
      (activeCategory === 'cold' && (itemCat.includes('cold') || itemCat === 'cold')) ||
      (activeCategory === 'specialty' && (itemCat.includes('specialty') || itemCat === 'specialty'));

    const matchesSearch = !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  // Initial ScrollTrigger animation
  useEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length > 0) {
      gsap.fromTo(
        validCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  }, [loading]);

  // Filter change handler with GSAP transition
  const handleCategoryChange = (catId) => {
    if (catId === activeCategory) return;
    const validCards = cardsRef.current.filter(Boolean);
    gsap.to(validCards, {
      opacity: 0,
      scale: 0.94,
      y: 15,
      duration: 0.22,
      stagger: 0.02,
      ease: 'power2.in',
      onComplete: () => {
        setActiveCategory(catId);
      }
    });
  };

  useEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length > 0) {
      gsap.fromTo(
        validCards,
        { opacity: 0, y: 25, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      ref={containerRef}
      className="py-24 bg-[#130907] relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#c8a27b]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center space-y-12">
        
        {/* Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-[#c8a27b] uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
            The Complete Selection
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f7f4ef]">
            Delight In A New Mix Of The Coffee World
          </h2>
          <p className="text-base sm:text-lg text-[#e5dfd5]/85 font-light leading-relaxed">
            Explore our artisanal coffees, roasted to order and prepared using organic ingredients.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#c8a27b] text-[#130907] font-bold shadow-[0_0_20px_rgba(200,162,123,0.35)] scale-105'
                      : 'bg-[#1c0f0d]/80 text-[#e5dfd5]/80 hover:text-[#c8a27b] border border-[#c8a27b]/20 hover:border-[#c8a27b]/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee menu..."
              className="w-full bg-[#1c0f0d] border border-[#c8a27b]/20 focus:border-[#c8a27b] text-[#f7f4ef] text-xs px-4 py-2.5 pl-9 rounded-full outline-none transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#c8a27b]/60" />
          </div>
        </div>

        {/* Menu Cards Grid - 4 columns on desktop, 2 on tablet, 1 on mobile */}
        {loading ? (
          <div className="py-16 text-[#e5dfd5]/50 animate-pulse text-sm">
            Fetching freshly brewed coffee menu from database...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-[#e5dfd5]/60 text-sm">
            No coffee products match your filter search. Try another query!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {filteredItems.map((item, idx) => {
              const productId = item._id || item.id;
              const isFav = isInWishlist(productId);

              return (
                <div
                  key={productId}
                  ref={(el) => (cardsRef.current[idx] = el)}
                  className="bg-[#1c0f0d]/90 border border-[#c8a27b]/15 p-3 rounded-[2.2rem] transition-all duration-500 group flex flex-col justify-between shadow-xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85),0_0_25px_rgba(200,162,123,0.15)] hover:-translate-y-3 hover:border-[#c8a27b]/40"
                >
                  <div className="border border-[#c8a27b]/10 rounded-[1.8rem] overflow-hidden flex flex-col justify-between h-full bg-[#130907]/60 backdrop-blur-sm">
                    
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2a1b18]/40 border-b border-[#c8a27b]/10">
                      <img
                        src={item.image || '/menu_latte.png'}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = '/menu_latte.png';
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1c0f0d] via-transparent to-transparent opacity-80 pointer-events-none" />
                      
                      {/* Tagline / Category */}
                      <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-widest text-[#130907] bg-[#c8a27b] px-3 py-1 rounded-full uppercase shadow-md">
                        {item.tagline || item.category}
                      </span>

                      {/* Favorite Toggle Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(item);
                        }}
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-[#130907]/80 text-[#f7f4ef] hover:text-[#c8a27b] border border-[#c8a27b]/20 transition-all duration-300 hover:scale-110 cursor-pointer z-20"
                        aria-label={`Add ${item.name} to favorites`}
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors ${
                            isFav ? 'fill-[#c8a27b] text-[#c8a27b]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <h3 className="text-xl font-serif font-bold text-[#f7f4ef] group-hover:text-[#c8a27b] transition-colors duration-300">
                            {item.name}
                          </h3>
                          <span className="text-xs font-bold text-[#130907] bg-[#c8a27b] px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                            ${Number(item.price).toFixed(2)}
                          </span>
                        </div>
                        
                        <div className="w-8 h-[1.5px] bg-[#c8a27b]/30 group-hover:w-14 transition-all duration-300" />
                        
                        <p className="text-xs sm:text-sm text-[#e5dfd5]/80 font-light leading-relaxed min-h-[48px] line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-5 gap-2">
                        {onQuickViewClick && (
                          <button
                            onClick={() => onQuickViewClick(item)}
                            className="col-span-2 bg-[#130907] hover:bg-[#c8a27b]/20 text-[#e5dfd5] hover:text-[#c8a27b] border border-[#c8a27b]/20 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-center space-x-1"
                            title="Quick Specs & Reviews"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Info</span>
                          </button>
                        )}
                        <button
                          onClick={() => onOrderClick(item)}
                          className={`${onQuickViewClick ? 'col-span-3' : 'col-span-5'} bg-[#c8a27b]/10 hover:bg-[#c8a27b] text-[#c8a27b] hover:text-[#130907] border border-[#c8a27b]/30 hover:border-transparent py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-md flex items-center justify-center space-x-1.5 group/btn`}
                        >
                          <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover/btn:scale-110" />
                          <span>Order Now</span>
                        </button>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}


