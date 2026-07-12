export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  paymentMethod: 'credit_card' | 'paypal' | 'cash_on_delivery';
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingDetails: ShippingDetails;
  subtotal: number;
  total: number;
  date: string;
}

export type ViewState = 'estore' | 'cart' | 'checkout' | 'order-confirmation';
