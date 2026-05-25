'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatPrice } from '@/lib/utils';

interface TopProduct {
  name: string;
  revenue: number;
  qty: number;
}

interface SalesBarChartProps {
  topProducts: TopProduct[];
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

export default function SalesBarChart({ topProducts }: SalesBarChartProps) {
  const data = topProducts.map((p) => ({
    name: p.name.length > 18 ? p.name.slice(0, 18) + '…' : p.name,
    revenue: p.revenue,
  }));

  const COLORS = ['#ffffff', '#cccccc', '#999999', '#666666', '#444444'];

  return (
    <div className="bg-[#111] border border-[#222] rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Revenue by Product</h3>
        <p className="text-[#555] text-sm">Top performing products</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[#333] text-sm">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="name" tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
