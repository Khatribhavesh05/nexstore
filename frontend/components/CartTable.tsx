'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import CartRow from './CartRow';
import CartSummary from './CartSummary';

interface CartItem {
  productId: {
    _id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
  };
  qty: number;
}

export default function CartTable() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
  }, [user, isLoading, router]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/cart');
      setItems(res.data?.items || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const subtotal = items.reduce((sum, i) => sum + (i.productId?.price || 0) * i.qty, 0);
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  if (isLoading || loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="h-8 bg-[#111] rounded animate-pulse w-48 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-24 bg-[#111] rounded-2xl animate-pulse" />)}
          </div>
          <div className="h-64 bg-[#111] rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="flex items-center gap-2 text-[#555] hover:text-white transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-white mb-8">
        Your Cart
        {itemCount > 0 && <span className="text-[#555] text-lg font-normal ml-3">({itemCount} items)</span>}
      </h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="w-20 h-20 rounded-full bg-[#111] border border-[#222] flex items-center justify-center mb-6">
            <ShoppingCart className="w-8 h-8 text-[#333]" />
          </div>
          <h2 className="text-white text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-[#555] text-sm mb-8">Add some amazing tech to get started</p>
          <Link href="/" className="bg-white text-black font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition-all hover:scale-105">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#1a1a1a]">
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pl-6 pr-4 w-20">Image</th>
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Product</th>
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Price</th>
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Quantity</th>
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Total</th>
                      <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-6">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items
                      .filter((item) => item.productId)
                      .map((item) => (
                        <CartRow key={item.productId._id} item={item} onUpdate={fetchCart} />
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div>
            <CartSummary
              subtotal={subtotal}
              itemCount={itemCount}
              onOrderPlaced={() => setItems([])}
            />
          </div>
        </div>
      )}
    </div>
  );
}
