'use client';

import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';
import { useState } from 'react';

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

interface CartRowProps {
  item: CartItem;
  onUpdate: () => void;
}

export default function CartRow({ item, onUpdate }: CartRowProps) {
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);
  const product = item.productId;

  const updateQty = async (newQty: number) => {
    if (newQty < 1) return;
    setLoading(true);
    try {
      await api.post('/api/cart/add', { productId: product._id, qty: newQty });
      onUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async () => {
    setLoading(true);
    try {
      await api.delete(`/api/cart/remove/${product._id}`);
      onUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr className={`border-b border-[#1a1a1a] transition-opacity ${loading ? 'opacity-50' : 'opacity-100'}`}>
      <td className="py-4 pl-6 pr-4">
        <div className="w-16 h-16 relative rounded-xl overflow-hidden bg-[#1a1a1a] flex-shrink-0">
          {!imgError ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              onError={() => setImgError(true)}
              sizes="64px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#333] text-xs">IMG</div>
          )}
        </div>
      </td>

      <td className="py-4 pr-4">
        <div>
          <p className="text-white font-medium text-sm leading-tight">{product.name}</p>
          <p className="text-[#555] text-xs capitalize mt-0.5">{product.category}</p>
        </div>
      </td>

      <td className="py-4 pr-4">
        <span className="text-[#888] text-sm">{formatPrice(product.price)}</span>
      </td>

      <td className="py-4 pr-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateQty(item.qty - 1)}
            disabled={loading || item.qty <= 1}
            className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#222] flex items-center justify-center text-[#888] hover:text-white hover:border-white/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-white font-medium text-sm w-6 text-center">{item.qty}</span>
          <button
            onClick={() => updateQty(item.qty + 1)}
            disabled={loading}
            className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#222] flex items-center justify-center text-[#888] hover:text-white hover:border-white/20 transition-all disabled:opacity-40"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </td>

      <td className="py-4 pr-4">
        <span className="text-white font-semibold text-sm">{formatPrice(product.price * item.qty)}</span>
      </td>

      <td className="py-4">
        <button
          onClick={removeItem}
          disabled={loading}
          className="p-2 text-[#555] hover:text-red-400 transition-colors disabled:opacity-40"
          title="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}
