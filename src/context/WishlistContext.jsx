import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { wishlistService } from '../services/wishlistService';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    const syncWishlist = async () => {
      if (isAuthenticated) {
        try {
          const res = await wishlistService.getWishlist();
          if (res.success) {
            setWishlistItems(res.data || []);
          }
        } catch (error) {
          console.error('Wishlist sync failed:', error);
        }
      } else {
        const local = JSON.parse(localStorage.getItem('cb_guest_wishlist') || '[]');
        setWishlistItems(local);
      }
    };

    syncWishlist();
  }, [isAuthenticated]);

  const toggleWishlist = async (product) => {
    const productId = product._id || product.id;
    const isFav = wishlistItems.some(item => (item._id || item.id || item) === productId);

    if (isAuthenticated) {
      try {
        if (isFav) {
          const res = await wishlistService.removeFromWishlist(productId);
          if (res.success) setWishlistItems(res.data);
        } else {
          const res = await wishlistService.addToWishlist(productId);
          if (res.success) setWishlistItems(res.data);
        }
      } catch (err) {
        console.error('Wishlist toggle error:', err);
      }
    } else {
      setWishlistItems(prev => {
        let updated;
        if (isFav) {
          updated = prev.filter(item => (item._id || item.id || item) !== productId);
        } else {
          updated = [...prev, product];
        }
        localStorage.setItem('cb_guest_wishlist', JSON.stringify(updated));
        return updated;
      });
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => (item._id || item.id || item) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        isWishlistOpen,
        setIsWishlistOpen,
        toggleWishlist,
        isInWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
