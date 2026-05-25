'use client';

import { useEffect, useRef, useState } from 'react';
import api from '@/lib/api';
import ProductCard from './ProductCard';
import { Search, SlidersHorizontal } from 'lucide-react';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  stock: number;
  sellerId?: { _id: string; name: string } | string;
}

const CATEGORIES = ['all', 'laptops', 'phones', 'earbuds', 'keyboards', 'monitors', 'wearables', 'cameras', 'tablets'];

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (activeCategory !== 'all') params.category = activeCategory;
      if (search.trim()) params.search = search.trim();
      const res = await api.get('/api/products', { params });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [activeCategory]);

  useEffect(() => {
    const t = setTimeout(fetchProducts, 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    cardRefs.current.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, [products]);

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Featured Products</h2>
        <p className="text-[#555]">Hand-picked premium tech from the best sellers</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#111] border border-[#222] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-[#111] border border-[#222] text-[#888] hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden">
              <div className="aspect-square bg-[#1a1a1a] animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-3 bg-[#1a1a1a] rounded animate-pulse w-1/3" />
                <div className="h-4 bg-[#1a1a1a] rounded animate-pulse w-3/4" />
                <div className="h-3 bg-[#1a1a1a] rounded animate-pulse w-full" />
                <div className="h-3 bg-[#1a1a1a] rounded animate-pulse w-2/3" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-6 bg-[#1a1a1a] rounded animate-pulse w-20" />
                  <div className="h-8 bg-[#1a1a1a] rounded-lg animate-pulse w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <SlidersHorizontal className="w-12 h-12 text-[#333] mb-4" />
          <p className="text-[#555] text-lg">No products found</p>
          <p className="text-[#333] text-sm mt-1">Try a different category or search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div
              key={product._id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="animate-on-scroll"
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              <ProductCard product={product} onProductDeleted={fetchProducts} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
