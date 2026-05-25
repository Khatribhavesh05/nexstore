'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import StatsCards from './StatsCards';
import SalesBarChart from './SalesBarChart';
import OrdersLineChart from './OrdersLineChart';
import TopProductsPieChart from './TopProductsPieChart';
import ProductListTable from './ProductListTable';
import AddProductForm from './AddProductForm';

interface TopProduct {
  name: string;
  revenue: number;
  qty: number;
}

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  topProducts: TopProduct[];
}

interface Order {
  _id: string;
  createdAt: string;
  total: number;
  items: Array<{ name: string; price: number; qty: number; sellerId?: string }>;
  status: string;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  description: string;
}

export default function SellerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      if (!user) { router.push('/login'); return; }
      if (user.role !== 'seller') { router.push('/'); return; }
    }
  }, [user, isLoading, router]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, productsRes] = await Promise.all([
        api.get('/api/orders/stats'),
        api.get('/api/orders/seller'),
        api.get('/api/products/seller'),
      ]);
      setStats(statsRes.data);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'seller') fetchAll();
  }, [user]);

  const avgOrderValue = stats && stats.totalOrders > 0
    ? stats.totalRevenue / stats.totalOrders
    : 0;

  if (isLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="h-8 bg-[#111] rounded animate-pulse w-56 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-32 bg-[#111] rounded-2xl animate-pulse" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3].map((i) => <div key={i} className="h-72 bg-[#111] rounded-2xl animate-pulse" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Seller Dashboard</h1>
          <p className="text-[#555] text-sm mt-1">Welcome back, {user?.name}</p>
        </div>
        <AddProductForm onProductAdded={fetchAll} />
      </div>

      {/* Stats */}
      <StatsCards
        totalRevenue={stats?.totalRevenue || 0}
        totalOrders={stats?.totalOrders || 0}
        totalProducts={products.length}
        avgOrderValue={avgOrderValue}
      />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesBarChart topProducts={stats?.topProducts || []} />
        <TopProductsPieChart topProducts={stats?.topProducts || []} />
      </div>

      <OrdersLineChart orders={orders} sellerId={user?.id || ''} />

      {/* Product Table */}
      <div className="bg-[#111] border border-[#222] rounded-2xl">
        <div className="p-6 border-b border-[#1a1a1a] flex items-center justify-between">
          <div>
            <h2 className="text-white font-semibold text-lg">Your Products</h2>
            <p className="text-[#555] text-sm">{products.length} products listed</p>
          </div>
          <AddProductForm onProductAdded={fetchAll} />
        </div>
        <ProductListTable products={products} onRefresh={fetchAll} />
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="bg-[#111] border border-[#222] rounded-2xl">
          <div className="p-6 border-b border-[#1a1a1a]">
            <h2 className="text-white font-semibold text-lg">Recent Orders</h2>
            <p className="text-[#555] text-sm">Orders containing your products</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  {['Order ID', 'Product', 'Qty', 'Revenue', 'Date', 'Status'].map((h) => (
                    <th key={h} className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-4 pl-6 pr-4 first:pl-6">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {orders.slice(0, 10).map((order) =>
                  order.items.map((item, i) => (
                    <tr key={`${order._id}-${i}`} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 pl-6 pr-4">
                        <span className="text-[#555] text-xs font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="text-white text-sm truncate max-w-[200px]">{item.name}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-[#888] text-sm">×{item.qty}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-white font-medium text-sm">${(item.price * item.qty).toFixed(2)}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-[#888] text-sm">
                          {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </td>
                      <td className="py-3 pr-6">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          order.status === 'delivered' ? 'bg-green-400/10 text-green-400' :
                          order.status === 'shipped' ? 'bg-blue-400/10 text-blue-400' :
                          'bg-yellow-400/10 text-yellow-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
