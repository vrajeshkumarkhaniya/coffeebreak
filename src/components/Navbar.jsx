import React, { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X, ShoppingBag, Heart, User, LogOut, Package, Shield, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

export default function Navbar({ onOpenAuth, onOpenCart, onOpenWishlist }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItemCount, setIsCartOpen } = useCart();
  const { wishlistItems, setIsWishlistOpen } = useWishlist();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'Menu', href: '/#menu' },
    { name: 'Our Story', href: '/#story' },
    { name: 'Offers', href: '/#offers' },
    { name: 'Reviews', href: '/#reviews' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#130907]/95 backdrop-blur-lg border-b border-[#c8a27b]/20 py-4 shadow-xl'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2.5 group">
          <div className="p-2 bg-[#c8a27b]/10 rounded-xl group-hover:bg-[#c8a27b]/20 transition-colors duration-300">
            <Coffee className="h-6 w-6 text-[#c8a27b] transition-transform duration-500 group-hover:rotate-12" />
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-[#f7f4ef]">
            Coffee <span className="text-[#c8a27b]">Break</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200 relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c8a27b] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Action Buttons: Wishlist, Cart, Auth / User Profile */}
        <div className="flex items-center space-x-4">
          
          {/* Wishlist Button */}
          <button
            onClick={() => onOpenWishlist ? onOpenWishlist() : setIsWishlistOpen(true)}
            className="relative p-2.5 rounded-full bg-[#1c0f0d]/80 border border-[#c8a27b]/20 hover:border-[#c8a27b] text-[#f7f4ef] hover:text-[#c8a27b] transition-all cursor-pointer"
            title="Wishlist"
          >
            <Heart className={`h-4 w-4 ${wishlistItems.length > 0 ? 'fill-[#c8a27b] text-[#c8a27b]' : ''}`} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#c8a27b] text-[#130907] text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </button>

          {/* Cart Badge Button */}
          <button
            onClick={() => onOpenCart ? onOpenCart() : setIsCartOpen(true)}
            className="relative p-2.5 rounded-full bg-[#c8a27b]/10 border border-[#c8a27b]/30 hover:bg-[#c8a27b] text-[#c8a27b] hover:text-[#130907] transition-all cursor-pointer flex items-center space-x-2 px-4"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="text-xs font-bold hidden sm:inline">Cart</span>
            {totalItemCount > 0 && (
              <span className="bg-[#c8a27b] text-[#130907] text-[10px] font-bold px-2 py-0.5 rounded-full">
                {totalItemCount}
              </span>
            )}
          </button>

          {/* User Profile or Sign In/Sign Up */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center space-x-2 bg-[#1c0f0d] border border-[#c8a27b]/30 text-[#f7f4ef] px-3.5 py-2 rounded-full hover:border-[#c8a27b] transition-all cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-[#c8a27b] text-[#130907] flex items-center justify-center text-xs font-bold">
                  {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
                </div>
                <span className="text-xs font-medium max-w-[100px] truncate hidden sm:inline">
                  {user?.fullName?.split(' ')[0]}
                </span>
                <ChevronDown className="h-3 w-3 text-[#c8a27b]" />
              </button>

              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1c0f0d] border border-[#c8a27b]/25 rounded-2xl shadow-2xl py-2 z-50 text-left space-y-1">
                  <div className="px-4 py-2 border-b border-[#c8a27b]/10">
                    <p className="text-xs font-bold text-[#f7f4ef] truncate">{user?.fullName}</p>
                    <p className="text-[11px] text-[#e5dfd5]/50 truncate">{user?.email}</p>
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-xs text-[#e5dfd5] hover:text-[#c8a27b] hover:bg-[#130907] transition-colors"
                  >
                    <Coffee className="h-4 w-4 text-[#c8a27b]" />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-xs text-[#e5dfd5] hover:text-[#c8a27b] hover:bg-[#130907] transition-colors"
                  >
                    <User className="h-4 w-4 text-[#c8a27b]" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    to="/my-orders"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-xs text-[#e5dfd5] hover:text-[#c8a27b] hover:bg-[#130907] transition-colors"
                  >
                    <Package className="h-4 w-4 text-[#c8a27b]" />
                    <span>My Orders</span>
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs text-[#c8a27b] font-semibold hover:bg-[#130907] transition-colors"
                    >
                      <Shield className="h-4 w-4" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setIsProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-xs text-red-400 hover:bg-[#130907] transition-colors cursor-pointer text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-3">
              {onOpenAuth ? (
                <>
                  <button
                    onClick={() => onOpenAuth('login')}
                    className="text-sm font-medium text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200 cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onOpenAuth('register')}
                    className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] text-sm font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-medium text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-[#c8a27b] hover:bg-[#b5835a] text-[#130907] text-sm font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg bg-[#c8a27b]/5 hover:bg-[#c8a27b]/10 text-[#f7f4ef] hover:text-[#c8a27b] transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[76px] bg-[#130907]/98 z-40 transition-all duration-400 ease-in-out md:hidden flex flex-col items-center justify-start pt-8 space-y-5 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-xl font-serif text-[#e5dfd5] hover:text-[#c8a27b] transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
        <div className="w-4/5 border-t border-[#c8a27b]/10 my-4"></div>

        {!isAuthenticated ? (
          <div className="flex flex-col items-center space-y-3 w-full px-12 pb-12">
            <button
              onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('login'); }}
              className="w-full text-center py-3 text-sm font-medium text-[#e5dfd5] border border-[#c8a27b]/20 rounded-full cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('register'); }}
              className="w-full text-center py-3 text-sm font-semibold bg-[#c8a27b] text-[#130907] rounded-full cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3 w-full px-12 pb-12">
            <Link
              to="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 text-sm font-medium text-[#f7f4ef] border border-[#c8a27b]/30 rounded-full"
            >
              Dashboard
            </Link>
            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 text-sm font-medium text-[#e5dfd5] border border-[#c8a27b]/20 rounded-full"
            >
              My Profile
            </Link>
            <Link
              to="/my-orders"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 text-sm font-medium text-[#c8a27b] border border-[#c8a27b]/30 rounded-full"
            >
              My Orders History
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-3 text-sm font-bold bg-[#c8a27b] text-[#130907] rounded-full"
              >
                Admin Dashboard
              </Link>
            )}
            <button
              onClick={() => { logout(); setIsMobileMenuOpen(false); }}
              className="w-full text-center py-3 text-sm text-red-400 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
