'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Store, CreditCard } from 'lucide-react';
import { useCart } from '../app/context/CartContext';

export default function Navbar() {
  const pathname = usePathname();
  const { cartItems } = useCart();
  
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <Link href="/estore" className="brand-logo">
          <div style={{
            backgroundColor: '#171717',
            color: '#ffffff',
            padding: '8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ShoppingCart style={{ width: '20px', height: '20px' }} />
          </div>
          <span>
            my-<span className="brand-accent">estore</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link href="/estore" className={`nav-btn ${pathname === '/estore' ? 'active' : ''}`}>
            <Store style={{ width: '16px', height: '16px' }} />
            <span>Store</span>
          </Link>

          <Link href="/cart" className={`nav-btn ${pathname === '/cart' ? 'active' : ''}`}>
            <ShoppingCart style={{ width: '16px', height: '16px' }} />
            <span>Cart</span>
            {totalCartCount > 0 && (
              <span className="cart-badge">
                {totalCartCount}
              </span>
            )}
          </Link>

          <Link href="/checkout" className={`nav-btn ${pathname === '/checkout' ? 'active' : ''}`}>
            <CreditCard style={{ width: '16px', height: '16px' }} />
            <span>Checkout</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
