'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ArrowLeft, Clock, Truck, CheckCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { formatPrice } from '@/lib/utils';

interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

interface Order {
  _id: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

const StatusBadge = ({ status }: { status: Order['status'] }) => {
  const config = {
    pending: { icon: Clock, color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20', label: 'Pending' },
    shipped: { icon: Truck, color: 'text-blue-400 bg-blue-400/10 border-blue-400/20', label: 'Shipped' },
    delivered: { icon: CheckCircle, color: 'text-green-400 bg-green-400/10 border-green-400/20', label: 'Delivered' },
  };
  const { icon: Icon, color, label } = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${color}`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
};

export default function OrdersTable() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!user) return;
    api.get('/api/orders/my').then((res) => {
      setOrders(res.data);
    }).catch(console.error).finally(() => setLoading(false));
  }, [user]);

  if (isLoading || loading) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="h-8 bg-[#111] rounded animate-pulse w-40 mb-8" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-[#111] rounded-2xl animate-pulse" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="flex items-center gap-2 text-[#555] hover:text-white transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-white mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="w-20 h-20 rounded-full bg-[#111] border border-[#222] flex items-center justify-center mb-6">
            <Package className="w-8 h-8 text-[#333]" />
          </div>
          <h2 className="text-white text-xl font-semibold mb-2">No orders yet</h2>
          <p className="text-[#555] text-sm mb-8">Start shopping to see your orders here</p>
          <Link href="/" className="bg-white text-black font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition-all hover:scale-105">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pl-6 pr-4">Order ID</th>
                  <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Items</th>
                  <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Date</th>
                  <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-4">Total</th>
                  <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pr-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 pl-6 pr-4">
                      <span className="text-[#555] text-xs font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="max-w-xs">
                        {order.items.map((item, i) => (
                          <p key={i} className="text-white text-sm truncate">
                            {item.name} <span className="text-[#555]">×{item.qty}</span>
                          </p>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="text-[#888] text-sm">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric', month: 'short', day: 'numeric',
                        })}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="text-white font-semibold text-sm">{formatPrice(order.total)}</span>
                    </td>
                    <td className="py-4 pr-6">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
