'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  description: string;
}

interface ProductListTableProps {
  products: Product[];
  onRefresh: () => void;
}

export default function ProductListTable({ products, onRefresh }: ProductListTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const startEdit = (p: Product) => {
    setEditingId(p._id);
    setEditForm({ name: p.name, price: p.price, stock: p.stock, category: p.category });
  };

  const saveEdit = async (id: string) => {
    try {
      await api.put(`/api/products/${id}`, editForm);
      setEditingId(null);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id: string) => {
    setDeletingId(id);
    try {
      await api.delete(`/api/products/${id}`);
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  if (products.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-[#555]">No products yet. Add your first product above.</p>
      </div>
    );
  }

  const inputClass = 'bg-[#0a0a0a] border border-[#333] rounded-lg px-2 py-1 text-white text-sm w-full focus:outline-none focus:border-white/30';

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#1a1a1a]">
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pl-6 pr-4 w-16">Image</th>
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Name</th>
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Category</th>
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Price</th>
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Stock</th>
            <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-6">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1a1a1a]">
          {products.map((product) => {
            const isEditing = editingId === product._id;
            const isDeleting = deletingId === product._id;
            return (
              <tr key={product._id} className={`hover:bg-white/[0.02] transition-all ${isDeleting ? 'opacity-40' : ''}`}>
                <td className="py-4 pl-6 pr-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#1a1a1a] relative">
                    <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="48px" onError={() => {}} />
                  </div>
                </td>
                <td className="py-4 pr-4 max-w-[200px]">
                  {isEditing ? (
                    <input value={editForm.name || ''} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className={inputClass} />
                  ) : (
                    <p className="text-white text-sm font-medium truncate">{product.name}</p>
                  )}
                </td>
                <td className="py-4 pr-4">
                  <span className="text-[#888] text-sm capitalize">{product.category}</span>
                </td>
                <td className="py-4 pr-4">
                  {isEditing ? (
                    <input type="number" step="0.01" value={editForm.price || ''} onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })} className={`${inputClass} w-24`} />
                  ) : (
                    <span className="text-white text-sm font-medium">{formatPrice(product.price)}</span>
                  )}
                </td>
                <td className="py-4 pr-4">
                  {isEditing ? (
                    <input type="number" value={editForm.stock ?? ''} onChange={(e) => setEditForm({ ...editForm, stock: parseInt(e.target.value) })} className={`${inputClass} w-20`} />
                  ) : (
                    <span className={`text-sm font-medium ${product.stock <= 5 ? 'text-orange-400' : 'text-[#888]'}`}>
                      {product.stock}
                    </span>
                  )}
                </td>
                <td className="py-4 pr-6">
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <>
                        <button onClick={() => saveEdit(product._id)} className="p-1.5 text-green-400 hover:text-green-300 transition-colors">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-1.5 text-[#555] hover:text-white transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(product)} className="p-1.5 text-[#555] hover:text-white transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteProduct(product._id)} disabled={isDeleting} className="p-1.5 text-[#555] hover:text-red-400 transition-colors disabled:opacity-40">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
