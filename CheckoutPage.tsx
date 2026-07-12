import React from 'react';
import { ShoppingCart, Store, CreditCard, ChevronRight } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-black/10 px-6 py-4 md:px-10 shrink-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => setView('estore')}
          className="text-2xl font-serif italic tracking-tighter text-[#1A1A1A] cursor-pointer"
          id="nav-logo-btn"
        >
          my-estore
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 md:gap-8 text-xs uppercase tracking-[0.2em] font-medium">
          <button
            onClick={() => setView('estore')}
            id="nav-store-btn"
            className={`pb-1 transition-all cursor-pointer ${
              currentView === 'estore'
                ? 'border-b border-black text-[#1A1A1A]'
                : 'opacity-50 hover:opacity-100 border-b border-transparent text-[#1A1A1A]'
            }`}
          >
            Store
          </button>

          <button
            onClick={() => setView('cart')}
            id="nav-cart-btn"
            className={`pb-1 transition-all cursor-pointer relative ${
              currentView === 'cart'
                ? 'border-b border-black text-[#1A1A1A]'
                : 'opacity-50 hover:opacity-100 border-b border-transparent text-[#1A1A1A]'
            }`}
          >
            Cart ({cartCount})
          </button>

          <button
            onClick={() => setView('checkout')}
            id="nav-checkout-btn"
            className={`pb-1 transition-all cursor-pointer ${
              currentView === 'checkout'
                ? 'border-b border-black text-[#1A1A1A]'
                : 'opacity-50 hover:opacity-100 border-b border-transparent text-[#1A1A1A]'
            }`}
          >
            Checkout
          </button>
        </div>
      </div>
    </nav>
  );
};
