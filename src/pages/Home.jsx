import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Story from '../components/Story';
import Menu from '../components/Menu';
import Offer from '../components/Offer';
import Testimonials from '../components/Testimonials';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';
import OrderModal from '../components/OrderModal';
import AuthModal from '../components/AuthModal';
import CartDrawer from '../components/CartDrawer';
import WishlistDrawer from '../components/WishlistDrawer';
import CheckoutModal from '../components/CheckoutModal';
import ProductDetailsModal from '../components/ProductDetailsModal';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Home() {
  const { addToCart, setIsCartOpen } = useCart();
  const { setIsWishlistOpen } = useWishlist();

  // Modal State Control
  const [authModalState, setAuthModalState] = useState({ isOpen: false, tab: 'login' });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductForView, setSelectedProductForView] = useState(null);
  const [selectedProductForCustomize, setSelectedProductForCustomize] = useState(null);

  const handleOpenAuth = (tab = 'login') => {
    setAuthModalState({ isOpen: true, tab });
  };

  const handleCloseAuth = () => {
    setAuthModalState({ isOpen: false, tab: 'login' });
  };

  const handleOrderClick = (product) => {
    if (product) {
      addToCart(product, 1);
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] font-sans antialiased overflow-x-hidden selection:bg-[#c8a27b] selection:text-[#130907]">
      {/* Header / Navigation */}
      <Navbar
        onOpenAuth={handleOpenAuth}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Hero Section */}
      <Hero onOrderClick={() => setIsCartOpen(true)} />

      {/* Our Story Section */}
      <Story />

      {/* Why Are We Different Section */}
      <Features />

      {/* Dynamic Coffee Menu Section */}
      <Menu
        onOrderClick={handleOrderClick}
        onQuickViewClick={(product) => setSelectedProductForView(product)}
      />

      {/* Special Offer Banner Section */}
      <Offer
        onShopNowClick={() => handleOrderClick({
          id: 'cold_java',
          name: 'Cold Java (Special Offer)',
          description: 'Handcrafted cold coffee brew infused with cream, dark cocoa, and chilled to icy perfection.',
          price: 3.20,
          image: '/menu_cold_java.png'
        })}
      />

      {/* Customer Reviews Section */}
      <Testimonials />

      {/* Contact CTA & Newsletter Section */}
      <ContactCTA />

      {/* Footer */}
      <Footer />

      {/* Auth Modal (Sign In / Sign Up) */}
      <AuthModal
        isOpen={authModalState.isOpen}
        onClose={handleCloseAuth}
        initialTab={authModalState.tab}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Product Details & Reviews Modal */}
      <ProductDetailsModal
        isOpen={!!selectedProductForView}
        onClose={() => setSelectedProductForView(null)}
        product={selectedProductForView}
      />

      {/* Classic Cup Customizer Modal */}
      <OrderModal
        isOpen={!!selectedProductForCustomize}
        onClose={() => setSelectedProductForCustomize(null)}
        selectedItem={selectedProductForCustomize}
      />
    </div>
  );
}
