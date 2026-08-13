import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Story from './components/Story';
import Menu from './components/Menu';
import Offer from './components/Offer';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Recommended signature item for generic "Order Now" triggers
  const signatureItem = {
    id: 'latte',
    name: 'Latte',
    tagline: 'Silky Smooth',
    description: 'Espresso poured over rich steamed microfoam milk with signature hand-poured art.',
    price: 5.25,
    image: '/menu_latte.png'
  };

  const handleOpenOrder = (item) => {
    setSelectedItem(item || signatureItem);
    setIsOrderModalOpen(true);
  };

  const handleCloseOrder = () => {
    setIsOrderModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-[#130907] text-[#f7f4ef] font-sans antialiased overflow-x-hidden selection:bg-[#c8a27b] selection:text-[#130907]">
      {/* Premium Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero onOrderClick={() => handleOpenOrder(null)} />

      {/* Our Story Section */}
      <Story />

      {/* Why Are We Different Section */}
      <Features />

      {/* Coffee Menu Section */}
      <Menu onOrderClick={handleOpenOrder} />

      {/* Special Offer Banner Section */}
      <Offer onShopNowClick={() => handleOpenOrder({
        id: 'cold_java',
        name: 'Cold Java (Special Offer)',
        tagline: 'Bold & Icy',
        description: 'Slow-steeped overnight cold brew served over ice for a crisp, low-acidity punch.',
        price: 3.00, // 50% off $6.00
        image: '/menu_cold_java.png'
      })} />

      {/* Customer Reviews Section */}
      <Testimonials />

      {/* Contact CTA Section */}
      <ContactCTA />

      {/* Premium Dark Footer */}
      <Footer />

      {/* Custom Customization Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrder}
        selectedItem={selectedItem}
      />
    </div>
  );
}

export default App;
