import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'nike',
    name: 'Nike Air Max Sneakers',
    price: 129.99,
    description: 'Premium comfort and iconic design with modern reactive cushioning and sleek modern lines.',
    image: '/produktet/nike.jpg',
    category: 'Shoes',
    rating: { rate: 4.8, count: 124 }
  },
  {
    id: 'adidas',
    name: 'Adidas Superstar Classics',
    price: 89.99,
    description: 'Classic street style with the legendary rubber shell toe and premium smooth leather upper.',
    image: '/produktet/adidas.jpg',
    category: 'Shoes',
    rating: { rate: 4.6, count: 98 }
  },
  {
    id: 'levis',
    name: "Levi's 501 Original Jeans",
    price: 79.99,
    description: 'The absolute blueprint for denim since 1873, featuring an iconic straight fit and durable heavy denim.',
    image: '/produktet/levis.jpg',
    category: 'Apparel',
    rating: { rate: 4.7, count: 142 }
  },
  {
    id: 'puma',
    name: 'Puma Core Athletic Hoodie',
    price: 59.99,
    description: 'A cozy, high-performance hooded sweatshirt styled for daily casual comfort and active mobility.',
    image: '/produktet/puma.jpg',
    category: 'Apparel',
    rating: { rate: 4.5, count: 86 }
  },
  {
    id: 'channel',
    name: 'Chanel No. 5 Luxury Perfume',
    price: 145.00,
    description: 'The ultimate essence of feminine elegance and timeless classic luxury, featuring a sparkling floral bouquet.',
    image: '/produktet/channel.png',
    category: 'Luxury',
    rating: { rate: 4.9, count: 210 }
  }
];
