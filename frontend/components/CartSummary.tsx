'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
  onOrderPlaced: () => void;
}

export default function CartSummary({ subtotal, itemCount, onOrderPlaced }: CartSummaryProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const shipping = subtotal > 0 ? (subtotal > 500 ? 0 : 9.99) : 0;
  const total = subtotal + shipping;

  const placeOrder = async () => {
    setLoading(true);
    try {
      await api.post('/api/orders');
      setSuccess(true);
      onOrderPlaced();
      setTimeout(() => router.push('/orders'), 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#111] border border-[#222] rounded-2xl p-6 sticky top-24">
      <h2 className="text-lg font-bold text-white mb-6">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-[#888]">Items ({itemCount})</span>
          <span className="text-white">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#888]">Shipping</span>
          <span className={shipping === 0 ? 'text-green-400 text-sm font-medium' : 'text-white'}>
            {shipping === 0 ? 'FREE' : formatPrice(shipping)}
          </span>
        </div>
        {shipping === 0 && subtotal > 0 && (
          <p className="text-green-400/70 text-xs">You qualify for free shipping!</p>
        )}
        {shipping > 0 && (
          <p className="text-[#555] text-xs">Free shipping on orders over $500</p>
        )}
        <div className="border-t border-[#222] pt-3">
          <div className="flex justify-between">
            <span className="text-white font-semibold">Total</span>
            <span className="text-white font-bold text-lg">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {success ? (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
          <p className="text-green-400 font-medium text-sm">Order placed! Redirecting...</p>
        </div>
      ) : (
        <button
          onClick={placeOrder}
          disabled={loading || itemCount === 0}
          className="w-full flex items-center justify-center gap-2 bg-white text-black font-semibold py-3.5 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              Place Order
              <ArrowRight className="w-4 h-4 ml-1" />
            </>
          )}
        </button>
      )}

      <p className="text-[#444] text-xs text-center mt-4">
        Secure checkout · Free returns
      </p>
    </div>
  );
}
