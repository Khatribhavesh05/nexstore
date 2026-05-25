'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatPrice } from '@/lib/utils';

interface Order {
  createdAt: string;
  total: number;
  items: Array<{ price: number; qty: number; sellerId?: string }>;
}

interface OrdersLineChartProps {
  orders: Order[];
  sellerId: string;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#333] rounded-xl p-3 shadow-xl">
        <p className="text-[#888] text-xs mb-1">{label}</p>
        <p className="text-white font-semibold text-sm">{formatPrice(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function OrdersLineChart({ orders, sellerId }: OrdersLineChartProps) {
  const grouped: Record<string, number> = {};

  orders.forEach((order) => {
    const date = new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const revenue = order.items
      .filter((i) => !sellerId || i.sellerId === sellerId)
      .reduce((sum, i) => sum + i.price * i.qty, 0);
    grouped[date] = (grouped[date] || 0) + revenue;
  });

  const data = Object.entries(grouped)
    .slice(-14)
    .map(([date, revenue]) => ({ date, revenue: Math.round(revenue * 100) / 100 }));

  return (
    <div className="bg-[#111] border border-[#222] rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Revenue Over Time</h3>
        <p className="text-[#555] text-sm">Daily revenue trend</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[#333] text-sm">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#ffffff"
              strokeWidth={2}
              dot={{ fill: '#ffffff', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#ffffff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
