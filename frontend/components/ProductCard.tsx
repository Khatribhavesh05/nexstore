'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ShoppingCart, Check, Pencil, Trash2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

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

interface ProductCardProps {
  product: Product;
  onProductDeleted?: () => void;
}

const categoryColors: Record<string, string> = {
  laptops: 'bg-blue-500/10 text-blue-400',
  phones: 'bg-purple-500/10 text-purple-400',
  earbuds: 'bg-green-500/10 text-green-400',
  keyboards: 'bg-orange-500/10 text-orange-400',
  monitors: 'bg-cyan-500/10 text-cyan-400',
  wearables: 'bg-pink-500/10 text-pink-400',
  cameras: 'bg-yellow-500/10 text-yellow-400',
  tablets: 'bg-indigo-500/10 text-indigo-400',
};

export default function ProductCard({ product, onProductDeleted }: ProductCardProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const sellerIdStr =
    typeof product.sellerId === 'object' && product.sellerId !== null
      ? product.sellerId._id
      : product.sellerId;
  const isOwnProduct = user?.role === 'seller' && sellerIdStr === user.id;
  const isOtherSellerProduct = user?.role === 'seller' && !isOwnProduct;

  const handleAddToCart = async () => {
    if (!user) { router.push('/login'); return; }
    if (user.role !== 'customer') return;
    setLoading(true);
    try {
      await api.post('/api/cart/add', { productId: product._id, qty: 1 });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.name}"?`)) return;
    setDeleting(true);
    try {
      await api.delete(`/api/products/${product._id}`);
      onProductDeleted?.();
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  };

  return (
    <div className="group relative bg-[#111] border border-[#222] rounded-2xl overflow-hidden card-hover">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#0a0a0a]">
        {!imgError ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#333]">
            <ShoppingCart className="w-16 h-16" />
          </div>
        )}
        {/* Stock badge */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-3 left-3 bg-orange-500/90 text-white text-xs font-medium px-2 py-1 rounded-full">
            Only {product.stock} left
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[product.category] || 'bg-white/10 text-white/60'}`}>
              {product.category}
            </span>
            <h3 className="text-white font-semibold mt-2 text-sm leading-tight line-clamp-2 group-hover:text-gray-100">
              {product.name}
            </h3>
          </div>
        </div>

        <p className="text-[#555] text-xs leading-relaxed line-clamp-2 mb-4">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-lg">{formatPrice(product.price)}</span>

          {/* Own product: Edit + Delete */}
          {isOwnProduct && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => router.push('/seller')}
                className="flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg bg-[#1a1a1a] border border-[#333] text-[#888] hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <Pencil className="w-3 h-3" />
                Edit
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all duration-200 disabled:opacity-40"
              >
                {deleting ? (
                  <span className="w-3 h-3 border border-red-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Trash2 className="w-3 h-3" />
                )}
                Delete
              </button>
            </div>
          )}

          {/* Other seller's product: no action */}
          {isOtherSellerProduct && null}

          {/* Customer or guest: Add to Cart */}
          {!user?.role || user.role === 'customer' ? (
            <button
              onClick={handleAddToCart}
              disabled={loading || product.stock === 0}
              className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                added
                  ? 'bg-green-500 text-white scale-105'
                  : product.stock === 0
                  ? 'bg-[#1a1a1a] text-[#555] cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-100 hover:scale-105 active:scale-95'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Added
                </>
              ) : loading ? (
                <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Add
                </>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
