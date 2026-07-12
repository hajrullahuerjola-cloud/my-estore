'use client';

import React from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cartItems, updateQuantity, removeItem } = useCart();

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : subtotal > 0 ? 15.0 : 0;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="empty-state">
          <div className="empty-icon-box">
            <Trash2 style={{ width: '32px', height: '32px' }} />
          </div>
          <h2 className="empty-title">Your cart is empty</h2>
          <p className="empty-text">
            Looks like you haven't added anything to your cart yet. Head back to our store and find something you like!
          </p>
          <Link href="/estore" className="add-btn" style={{ textDecoration: 'none', display: 'inline-flex' }}>
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            <span>Back to Store</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h1 className="cart-title">Your Shopping Cart</h1>

      <div className="cart-layout">
        {/* Cart items listing */}
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div key={item.product.id} className="cart-item-card">
              <div className="cart-item-info">
                <div className="cart-item-img-wrapper">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <p className="cart-item-cat">{item.product.category}</p>
                  <span className="cart-item-price">${item.product.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Quantity selector and actions */}
              <div className="cart-item-controls">
                <div className="quantity-stepper">
                  <button
                    onClick={() => updateQuantity(item.product.id, -1)}
                    disabled={item.quantity <= 1}
                    className="step-btn"
                  >
                    <Minus style={{ width: '14px', height: '14px' }} />
                  </button>
                  <span className="quantity-val">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, 1)}
                    className="step-btn"
                  >
                    <Plus style={{ width: '14px', height: '14px' }} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span className="cart-item-subtotal">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="remove-btn"
                  >
                    <Trash2 style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link href="/estore" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--color-text-secondary)',
            marginTop: '24px'
          }}>
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Sidebar Summary */}
        <div>
          <div className="summary-box">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span className="summary-price">${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row" style={{ paddingBottom: '16px' }}>
              <span>Shipping</span>
              <span className="summary-price">
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {shipping > 0 && (
              <div style={{
                fontSize: '11px',
                color: 'var(--color-text-secondary)',
                backgroundColor: '#ffffff',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px',
                marginBottom: '16px',
                lineHeight: '1.4'
              }}>
                💡 Add <span style={{ fontWeight: '700', color: 'var(--color-text-primary)' }}>${(150 - subtotal).toFixed(2)}</span> more to unlock FREE shipping!
              </div>
            )}

            <div className="summary-row total">
              <span>Total Price</span>
              <span className="summary-price large">${total.toFixed(2)}</span>
            </div>

            <Link href="/checkout" className="checkout-cta">
              <CreditCard style={{ width: '16px', height: '16px' }} />
              <span>Proceed to Checkout</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
