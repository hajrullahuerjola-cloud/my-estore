import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingBag, CreditCard, ShieldCheck } from 'lucide-react';
import { CartItem, ShippingDetails } from '../types';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onNavigate: (view: 'estore' | 'cart') => void;
  onPlaceOrder: (details: ShippingDetails) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartItems,
  onNavigate,
  onPlaceOrder,
}) => {
  const [formData, setFormData] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'credit_card',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : subtotal > 0 ? 15.0 : 0;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof ShippingDetails]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingDetails, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Shipping address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onPlaceOrder(formData);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
        <div className="bg-neutral-50 p-6 rounded-full border border-neutral-100 mb-6">
          <ShoppingBag className="w-10 h-10 text-neutral-400" />
        </div>
        <h2 className="font-sans font-bold text-2xl text-neutral-900 mb-2">No items to checkout</h2>
        <p className="text-neutral-500 mb-8 max-w-sm">
          You don't have any items in your shopping cart. Go back to our store and add some products!
        </p>
        <button
          onClick={() => onNavigate('estore')}
          className="bg-neutral-900 text-white py-3 px-6 rounded-xl font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-md flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Store</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
      {/* Return link */}
      <button
        onClick={() => onNavigate('cart')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:underline mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </button>

      <h1 className="text-4xl md:text-5xl font-serif leading-none tracking-tight text-[#1A1A1A] mb-12 pb-4 border-b border-black/10">
        Secure Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Form (Col span 7) */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8" id="checkout-form">
            {/* Shipping section */}
            <div className="space-y-5 bg-[#F2F1EE] border border-black/10 p-6 md:p-8">
              <h2 className="font-serif italic text-xl text-[#1A1A1A] mb-4 flex items-center gap-3 pb-3 border-b border-black/5">
                <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-sans font-normal">1</span>
                <span>Shipping Details</span>
              </h2>

              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-2" htmlFor="fullName">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={`w-full px-4 py-3 bg-transparent border text-xs focus:outline-none focus:border-black transition-colors ${
                    errors.fullName ? 'border-red-400 bg-red-50/10' : 'border-black/20'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-[10px] mt-1.5 font-medium uppercase tracking-wider">{errors.fullName}</p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-2" htmlFor="email">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  className={`w-full px-4 py-3 bg-transparent border text-xs focus:outline-none focus:border-black transition-colors ${
                    errors.email ? 'border-red-400 bg-red-50/10' : 'border-black/20'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-[10px] mt-1.5 font-medium uppercase tracking-wider">{errors.email}</p>
                )}
              </div>

              {/* Grid for Address and City */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-2" htmlFor="address">
                    Street Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="e.g. 123 Main St, Apt 4B"
                    className={`w-full px-4 py-3 bg-transparent border text-xs focus:outline-none focus:border-black transition-colors ${
                      errors.address ? 'border-red-400 bg-red-50/10' : 'border-black/20'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-[10px] mt-1.5 font-medium uppercase tracking-wider">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] mb-2" htmlFor="city">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. New York"
                    className={`w-full px-4 py-3 bg-transparent border text-xs focus:outline-none focus:border-black transition-colors ${
                      errors.city ? 'border-red-400 bg-red-50/10' : 'border-black/20'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-[10px] mt-1.5 font-medium uppercase tracking-wider">{errors.city}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method section */}
            <div className="space-y-5 bg-[#F2F1EE] border border-black/10 p-6 md:p-8">
              <h2 className="font-serif italic text-xl text-[#1A1A1A] mb-4 flex items-center gap-3 pb-3 border-b border-black/5">
                <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-sans font-normal">2</span>
                <span>Payment Method</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Credit Card */}
                <label className={`border p-4 flex flex-col justify-between h-28 cursor-pointer transition-all duration-200 select-none ${
                  formData.paymentMethod === 'credit_card'
                    ? 'border-black bg-black/5'
                    : 'border-black/10 hover:border-black/30'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit_card"
                    checked={formData.paymentMethod === 'credit_card'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-bold">Credit Card</span>
                    <CreditCard className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <span className="text-[9px] text-neutral-500 leading-relaxed">Pay securely with Visa, MasterCard or Amex.</span>
                </label>

                {/* PayPal */}
                <label className={`border p-4 flex flex-col justify-between h-28 cursor-pointer transition-all duration-200 select-none ${
                  formData.paymentMethod === 'paypal'
                    ? 'border-black bg-black/5'
                    : 'border-black/10 hover:border-black/30'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-bold">PayPal</span>
                    <span className="text-[10px] font-bold tracking-tight">PP</span>
                  </div>
                  <span className="text-[9px] text-neutral-500 leading-relaxed">Instant login to complete your payment with PayPal.</span>
                </label>

                {/* Cash on Delivery */}
                <label className={`border p-4 flex flex-col justify-between h-28 cursor-pointer transition-all duration-200 select-none ${
                  formData.paymentMethod === 'cash_on_delivery'
                    ? 'border-black bg-black/5'
                    : 'border-black/10 hover:border-black/30'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash_on_delivery"
                    checked={formData.paymentMethod === 'cash_on_delivery'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-bold">Cash Delivery</span>
                    <span className="text-[8px] font-bold border border-black px-1">COD</span>
                  </div>
                  <span className="text-[9px] text-neutral-500 leading-relaxed">Pay cash upon parcel delivery to your doorstep.</span>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Sidebar Summary (Col span 5) */}
        <div className="lg:col-span-5">
          <div className="bg-[#F2F1EE] border border-black/10 p-6 space-y-6 sticky top-28">
            <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black/10 pb-4">Order Selection</h2>

            {/* List of checkout items */}
            <div className="max-h-60 overflow-y-auto space-y-4 pr-1 divide-y divide-black/5">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4 text-xs justify-between pt-3 first:pt-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-12 bg-white border border-black/5 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="object-cover w-full h-full mix-blend-multiply"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-[#1A1A1A] truncate max-w-[150px]">
                        {item.product.name}
                      </h4>
                      <span className="text-[10px] text-neutral-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-serif italic text-xs text-[#1A1A1A]">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Math breakdown */}
            <div className="space-y-4 pt-4 border-t border-black/10">
              <div className="flex justify-between items-center text-xs text-neutral-600">
                <span>Subtotal</span>
                <span className="font-serif italic text-[#1A1A1A]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-neutral-600">
                <span>Shipping</span>
                <span className="font-serif italic text-[#1A1A1A]">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-black/10">
                <span className="text-sm font-medium text-[#1A1A1A]">Total Price</span>
                <span className="text-2xl font-serif italic text-[#1A1A1A]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Secure Badge */}
            <div className="flex items-center justify-center gap-2 bg-[#FAF9F6] p-3 border border-black/5 text-neutral-500 text-[10px] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-neutral-600" />
              <span>Secure Encrypted Transaction</span>
            </div>

            {/* Submit CTA */}
            <button
              onClick={handleSubmit}
              id="place-order-btn"
              className="w-full bg-black hover:opacity-90 text-white font-medium py-4 text-xs uppercase tracking-[0.2em] transition-opacity cursor-pointer"
            >
              Place Order (${total.toFixed(2)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
