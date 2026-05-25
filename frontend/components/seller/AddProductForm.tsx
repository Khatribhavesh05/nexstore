'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import api from '@/lib/api';

interface AddProductFormProps {
  onProductAdded: () => void;
}

const CATEGORIES = ['laptops', 'phones', 'earbuds', 'keyboards', 'monitors', 'wearables', 'cameras', 'tablets'];

export default function AddProductForm({ onProductAdded }: AddProductFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '', price: '', description: '', imageUrl: '', category: 'laptops', stock: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/api/products', {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock) || 0,
      });
      setForm({ name: '', price: '', description: '', imageUrl: '', category: 'laptops', stock: '' });
      setOpen(false);
      onProductAdded();
    } catch (err: unknown) {
      const msg = err && typeof err === 'object' && 'response' in err
        ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
        : undefined;
      setError(msg || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-white text-sm placeholder-[#444] focus:outline-none focus:border-white/30 transition-colors';

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-white text-black font-semibold px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-105 text-sm"
      >
        <Plus className="w-4 h-4" />
        Add Product
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-[#111] border border-[#222] rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-xl">Add New Product</h2>
              <button onClick={() => setOpen(false)} className="text-[#555] hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-red-400 text-sm mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#888] mb-1.5">Product Name</label>
                <input type="text" required placeholder="Apple MacBook Pro 14&quot;" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#888] mb-1.5">Price ($)</label>
                  <input type="number" step="0.01" min="0" required placeholder="999.99" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#888] mb-1.5">Stock</label>
                  <input type="number" min="0" required placeholder="50" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className={inputClass} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#888] mb-1.5">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`${inputClass} capitalize`}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="bg-[#111] capitalize">{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#888] mb-1.5">Image URL</label>
                <input type="url" required placeholder="https://images.unsplash.com/..." value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className={inputClass} />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#888] mb-1.5">Description</label>
                <textarea rows={3} required placeholder="Product description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${inputClass} resize-none`} />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="flex-1 py-3 rounded-xl border border-[#222] text-[#888] hover:text-white hover:border-white/20 transition-all text-sm font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-100 transition-all disabled:opacity-50 text-sm">
                  {loading ? <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" /> : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
