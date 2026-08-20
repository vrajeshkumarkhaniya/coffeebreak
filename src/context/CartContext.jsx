import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { cartService } from '../services/cartService';
import { couponService } from '../services/couponService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch or sync cart
  useEffect(() => {
    const syncCart = async () => {
      setLoading(true);
      if (isAuthenticated) {
        try {
          // Fetch user DB cart
          const res = await cartService.getCart();
          if (res.success && res.data && res.data.items) {
            // Map items
            const dbItems = res.data.items.map(item => ({
              product: item.product,
              productId: item.product?._id || item.product,
              name: item.product?.name || 'Coffee Brew',
              price: item.product?.price || item.price,
              image: item.product?.image || '/menu_latte.png',
              quantity: item.quantity
            }));

            // Merge local guest cart if exists
            const local = JSON.parse(localStorage.getItem('cb_guest_cart') || '[]');
            if (local.length > 0) {
              for (const guestItem of local) {
                await cartService.addToCart(guestItem.productId || guestItem.product._id, guestItem.quantity);
              }
              localStorage.removeItem('cb_guest_cart');
              const reFetch = await cartService.getCart();
              if (reFetch.success) {
                setCartItems(reFetch.data.items.map(i => ({
                  product: i.product,
                  productId: i.product?._id || i.product,
                  name: i.product?.name,
                  price: i.product?.price || i.price,
                  image: i.product?.image || '/menu_latte.png',
                  quantity: i.quantity
                })));
              }
            } else {
              setCartItems(dbItems);
            }
          }
        } catch (error) {
          console.error('Failed to sync DB cart:', error);
        }
      } else {
        // Guest user cart from localStorage
        const local = JSON.parse(localStorage.getItem('cb_guest_cart') || '[]');
        setCartItems(local);
      }
      setLoading(false);
    };

    syncCart();
  }, [isAuthenticated, user]);

  // Persist guest cart
  const saveGuestCart = (items) => {
    localStorage.setItem('cb_guest_cart', JSON.stringify(items));
  };

  const addToCart = async (product, quantity = 1) => {
    const productId = product._id || product.id || product.productId;
    const price = product.price;

    if (isAuthenticated) {
      try {
        const res = await cartService.addToCart(productId, quantity);
        if (res.success) {
          const dbItems = res.data.items.map(i => ({
            product: i.product,
            productId: i.product?._id || i.product,
            name: i.product?.name || product.name,
            price: i.product?.price || price,
            image: i.product?.image || product.image,
            quantity: i.quantity
          }));
          setCartItems(dbItems);
        }
      } catch (err) {
        console.error('Add to cart failed:', err);
      }
    } else {
      setCartItems(prev => {
        const existingIdx = prev.findIndex(item => (item.productId || item.product?._id) === productId);
        let updated;
        if (existingIdx > -1) {
          updated = [...prev];
          updated[existingIdx].quantity += quantity;
        } else {
          updated = [...prev, {
            product,
            productId,
            name: product.name,
            price,
            image: product.image,
            quantity
          }];
        }
        saveGuestCart(updated);
        return updated;
      });
    }
    setIsCartOpen(true);
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }

    if (isAuthenticated) {
      try {
        const res = await cartService.updateCartItem(productId, quantity);
        if (res.success) {
          setCartItems(res.data.items.map(i => ({
            product: i.product,
            productId: i.product?._id || i.product,
            name: i.product?.name,
            price: i.product?.price || i.price,
            image: i.product?.image || '/menu_latte.png',
            quantity: i.quantity
          })));
        }
      } catch (err) {
        console.error('Update qty failed:', err);
      }
    } else {
      setCartItems(prev => {
        const updated = prev.map(item =>
          (item.productId || item.product?._id) === productId
            ? { ...item, quantity }
            : item
        );
        saveGuestCart(updated);
        return updated;
      });
    }
  };

  const removeFromCart = async (productId) => {
    if (isAuthenticated) {
      try {
        const res = await cartService.removeFromCart(productId);
        if (res.success) {
          setCartItems(res.data.items.map(i => ({
            product: i.product,
            productId: i.product?._id || i.product,
            name: i.product?.name,
            price: i.product?.price || i.price,
            image: i.product?.image || '/menu_latte.png',
            quantity: i.quantity
          })));
        }
      } catch (err) {
        console.error('Remove from cart failed:', err);
      }
    } else {
      setCartItems(prev => {
        const updated = prev.filter(item => (item.productId || item.product?._id) !== productId);
        saveGuestCart(updated);
        return updated;
      });
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await cartService.clearCart();
      } catch (err) {
        // Ignore
      }
    } else {
      localStorage.removeItem('cb_guest_cart');
    }
    setCartItems([]);
    setAppliedCoupon(null);
  };

  // Totals calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const applyCoupon = async (code) => {
    setCouponError('');
    if (!code || !code.trim()) {
      setCouponError('Please enter a coupon code');
      return false;
    }
    try {
      const res = await couponService.validateCoupon(code, subtotal);
      if (res.success) {
        setAppliedCoupon(res.data);
        return true;
      }
    } catch (err) {
      setCouponError(err.response?.data?.message || 'Invalid coupon code');
    }
    return false;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemCount,
        subtotal,
        discountAmount,
        finalTotal,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        couponError,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon: () => setAppliedCoupon(null)
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
