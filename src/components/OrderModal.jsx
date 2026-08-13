import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export default function OrderModal({ isOpen, onClose, selectedItem }) {
  if (!isOpen || !selectedItem) return null;

  const [size, setSize] = useState('medium');
  const [milk, setMilk] = useState('whole');
  const [sweetness, setSweetness] = useState('normal');
  const [orderState, setOrderState] = useState('idle'); // idle, processing, success
  const [customPrice, setCustomPrice] = useState(selectedItem.price);

  useEffect(() => {
    let extra = 0;
    // Calculate Size pricing
    if (size === 'small') extra -= 0.50;
    if (size === 'large') extra += 1.00;

    // Calculate Milk pricing
    if (milk === 'almond') extra += 0.60;
    if (milk === 'oat') extra += 0.75;
    if (milk === 'soy') extra += 0.50;

    setCustomPrice(selectedItem.price + extra);
  }, [size, milk, selectedItem, sweetness]);

  const handlePlaceOrder = () => {
    setOrderState('processing');
    setTimeout(() => {
      setOrderState('success');
    }, 2000);
  };

  const handleClose = () => {
    // Reset modal state
    setOrderState('idle');
    setSize('medium');
    setMilk('whole');
    setSweetness('normal');
    onClose();
  };

  const sizes = [
    { id: 'small', name: 'Small', details: '8 oz' },
    { id: 'medium', name: 'Medium', details: '12 oz' },
    { id: 'large', name: 'Large', details: '16 oz' }
  ];

  const milks = [
    { id: 'whole', name: 'Whole Milk', extra: 0 },
    { id: 'almond', name: 'Almond Milk', extra: 0.60 },
    { id: 'oat', name: 'Oat Milk', extra: 0.75 },
    { id: 'soy', name: 'Soy Milk', extra: 0.50 }
  ];

  const sweetLevels = [
    { id: 'none', name: 'None' },
    { id: 'less', name: 'Less' },
    { id: 'normal', name: 'Normal' },
    { id: 'extra', name: 'Extra' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={handleClose}
        className="absolute inset-0 bg-[#130907]/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative bg-[#1c0f0d] border border-[#c8a27b]/20 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible">
        
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#130907]/60 hover:bg-[#c8a27b] text-[#f7f4ef] hover:text-[#130907] transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {orderState === 'success' ? (
          /* Success Screen */
          <div className="w-full py-16 px-8 flex flex-col items-center justify-center text-center space-y-6">
            <div className="p-4 bg-[#c8a27b]/10 rounded-full text-[#c8a27b] animate-bounce">
              <CheckCircle2 className="h-16 w-16" />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-serif font-bold text-[#f7f4ef]">
                Your Coffee is Brewing!
              </h3>
              <p className="text-sm text-[#e5dfd5]/80 max-w-sm mx-auto">
                Thank you for your order! Our baristas are preparing your custom <span className="text-[#c8a27b] font-medium">{selectedItem.name}</span>. It will be ready in 5-10 minutes.
              </p>
            </div>
            <div className="p-4 bg-[#130907] border border-[#c8a27b]/10 rounded-2xl max-w-xs w-full text-left text-xs space-y-2 font-mono text-[#e5dfd5]/70">
              <div className="flex justify-between">
                <span>Item:</span>
                <span className="text-[#f7f4ef] font-sans font-medium">{selectedItem.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Size:</span>
                <span className="text-[#f7f4ef] font-sans font-medium capitalize">{size}</span>
              </div>
              <div className="flex justify-between">
                <span>Milk:</span>
                <span className="text-[#f7f4ef] font-sans font-medium capitalize">{milk} Milk</span>
              </div>
              <div className="flex justify-between">
                <span>Sweet:</span>
                <span className="text-[#f7f4ef] font-sans font-medium capitalize">{sweetness}</span>
              </div>
              <div className="border-t border-[#c8a27b]/20 my-2 pt-2 flex justify-between font-sans text-sm font-semibold text-[#c8a27b]">
                <span>Total Paid:</span>
                <span>${customPrice.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] px-8 py-3 rounded-full font-semibold transition-all cursor-pointer"
            >
              Back to Menu
            </button>
          </div>
        ) : (
          /* Configuration Screen */
          <>
            {/* Left: Product Preview */}
            <div className="md:w-1/2 bg-[#130907] relative flex items-center justify-center p-8 min-h-[250px] md:min-h-0">
              <div className="absolute inset-0 bg-radial-gradient from-[#c8a27b]/10 to-transparent pointer-events-none" />
              <img 
                src={selectedItem.image} 
                alt={selectedItem.name} 
                className="w-4/5 h-auto max-w-[200px] md:max-w-none object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
              />
              <div className="absolute bottom-4 left-6 text-left">
                <span className="text-xs text-[#c8a27b] tracking-wider uppercase font-semibold">Signature Brew</span>
                <h3 className="text-3xl font-serif font-bold text-[#f7f4ef]">{selectedItem.name}</h3>
              </div>
            </div>

            {/* Right: Choices */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h4 className="text-lg font-serif font-semibold text-[#c8a27b] border-b border-[#c8a27b]/10 pb-2">
                  Customize Your Cup
                </h4>

                {/* Size Selector */}
                <div className="space-y-2 text-left">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#e5dfd5]/60">Select Size</span>
                  <div className="grid grid-cols-3 gap-2">
                    {sizes.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSize(s.id)}
                        className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                          size === s.id
                            ? 'border-[#c8a27b] bg-[#c8a27b]/10 text-[#c8a27b]'
                            : 'border-[#c8a27b]/10 bg-transparent text-[#e5dfd5]/70 hover:border-[#c8a27b]/30'
                        }`}
                      >
                        <span className="block text-xs font-medium">{s.name}</span>
                        <span className="block text-[10px] opacity-60">{s.details}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Milk Selector */}
                <div className="space-y-2 text-left">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#e5dfd5]/60">Milk Options</span>
                  <div className="grid grid-cols-2 gap-2">
                    {milks.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMilk(m.id)}
                        className={`py-2 px-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer ${
                          milk === m.id
                            ? 'border-[#c8a27b] bg-[#c8a27b]/10 text-[#c8a27b]'
                            : 'border-[#c8a27b]/10 bg-transparent text-[#e5dfd5]/70 hover:border-[#c8a27b]/30'
                        }`}
                      >
                        <span className="text-xs font-medium">{m.name}</span>
                        {m.extra > 0 && (
                          <span className="text-[10px] opacity-75 font-semibold text-[#c8a27b]">
                            +${m.extra.toFixed(2)}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sweetness Selector */}
                <div className="space-y-2 text-left">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#e5dfd5]/60">Sweetness Level</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {sweetLevels.map((sw) => (
                      <button
                        key={sw.id}
                        onClick={() => setSweetness(sw.id)}
                        className={`py-2 px-1 rounded-xl border text-center text-xs transition-all cursor-pointer ${
                          sweetness === sw.id
                            ? 'border-[#c8a27b] bg-[#c8a27b]/10 text-[#c8a27b]'
                            : 'border-[#c8a27b]/10 bg-transparent text-[#e5dfd5]/60 hover:border-[#c8a27b]/30'
                        }`}
                      >
                        {sw.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Checkout Action */}
              <div className="border-t border-[#c8a27b]/20 pt-4 flex items-center justify-between">
                <div>
                  <span className="block text-xs text-[#e5dfd5]/50">Subtotal</span>
                  <span className="text-2xl font-bold text-[#c8a27b]">${customPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  disabled={orderState === 'processing'}
                  className="bg-[#c8a27b] hover:bg-[#b5835a] disabled:bg-[#c8a27b]/50 text-[#130907] font-semibold px-8 py-3 rounded-full shadow-lg flex items-center space-x-2 transition-all hover:scale-105 cursor-pointer"
                >
                  {orderState === 'processing' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Brewing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Place Order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
