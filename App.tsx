import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, Check, Search, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data/products';

interface StorePageProps {
  onAddToCart: (product: Product) => void;
  addedItems: Record<string, boolean>; // track temporary added animation state
}

export const StorePage: React.FC<StorePageProps> = ({ onAddToCart, addedItems }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // Available categories
  const categories = useMemo(() => {
    const list = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search term
    if (searchTerm.trim() !== '') {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
      {/* Hero Header in Editorial Style */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/10">
        <h1 className="text-4xl md:text-5xl font-serif leading-none tracking-tight text-[#1A1A1A]">
          New Arrivals<br/>
          <span className="text-xl italic opacity-60 font-normal font-serif">Spring / Summer Catalog</span>
        </h1>
        <div className="text-[10px] uppercase tracking-widest opacity-50">
          Viewing {filteredProducts.length} Products
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-black/10 mb-10">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-transparent border-b border-black/20 text-xs focus:outline-none focus:border-black transition-colors"
          />
        </div>

        {/* Category Filter & Sorting */}
        <div className="flex flex-wrap items-center gap-8">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.2em] font-medium">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`pb-1 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-b border-black text-[#1A1A1A]'
                    : 'opacity-50 hover:opacity-100 border-b border-transparent text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#FAF9F6] border-b border-black/20 text-[10px] uppercase tracking-wider py-1 focus:outline-none focus:border-black cursor-pointer text-neutral-600"
            >
              <option value="default">Default Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#F2F1EE] border border-black/10">
          <p className="text-neutral-500 font-serif italic text-lg mb-2">No products match your search.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSortBy('default');
            }}
            className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10" id="product-grid">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const isAdded = addedItems[product.id];
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-3 group"
                  id={`product-card-${product.id}`}
                >
                  {/* Image Container */}
                  <div className="aspect-[3/4] bg-[#E8E7E3] relative overflow-hidden flex items-center justify-center p-8">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full border border-black/5 mix-blend-multiply transition-transform duration-500 group-hover:scale-102"
                    />
                    <div className="absolute top-3 left-3 bg-black text-white px-2 py-1 text-[8px] tracking-widest uppercase">
                      {product.category}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-neutral-400 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                    <span className="font-semibold text-neutral-800">
                      {product.rating.rate}
                    </span>
                    <span>
                      ({product.rating.count} reviews)
                    </span>
                  </div>

                  {/* Title & Price */}
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-medium text-[#1A1A1A]">
                        {product.name}
                      </h3>
                      <span className="text-xs font-serif italic text-[#1A1A1A]">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-[10px] opacity-60 mt-1 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>

                    {/* Add To Cart Button */}
                    <button
                      onClick={() => onAddToCart(product)}
                      id={`add-to-cart-btn-${product.id}`}
                      className="mt-4 w-full border border-black py-2.5 text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
