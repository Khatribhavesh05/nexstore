'use client';

import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface StatsCardsProps {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  avgOrderValue: number;
}

export default function StatsCards({ totalRevenue, totalOrders, totalProducts, avgOrderValue }: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Revenue',
      value: formatPrice(totalRevenue),
      icon: DollarSign,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
      change: '+12.5%',
      changeColor: 'text-green-400',
    },
    {
      label: 'Total Orders',
      value: totalOrders.toString(),
      icon: ShoppingBag,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
      change: '+8.2%',
      changeColor: 'text-blue-400',
    },
    {
      label: 'Total Products',
      value: totalProducts.toString(),
      icon: Package,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
      change: 'Listed',
      changeColor: 'text-purple-400',
    },
    {
      label: 'Avg Order Value',
      value: formatPrice(avgOrderValue),
      icon: TrendingUp,
      color: 'text-orange-400',
      bg: 'bg-orange-400/10',
      change: 'Per order',
      changeColor: 'text-orange-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-[#111] border border-[#222] rounded-2xl p-5 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className={`text-xs font-medium ${stat.changeColor}`}>{stat.change}</span>
            </div>
            <p className="text-[#555] text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-white text-2xl font-bold">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}
