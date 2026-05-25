'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatPrice } from '@/lib/utils';

interface TopProduct {
  name: string;
  revenue: number;
  qty: number;
}

interface TopProductsPieChartProps {
  topProducts: TopProduct[];
}

const COLORS = ['#ffffff', '#aaaaaa', '#777777', '#444444', '#222222'];
const BORDER_COLORS = ['#dddddd', '#888888', '#555555', '#333333', '#111111'];

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#333] rounded-xl p-3 shadow-xl">
        <p className="text-white font-medium text-sm">{payload[0].name}</p>
        <p className="text-[#888] text-xs">{formatPrice(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function TopProductsPieChart({ topProducts }: TopProductsPieChartProps) {
  const data = topProducts.map((p) => ({
    name: p.name.length > 20 ? p.name.slice(0, 20) + '…' : p.name,
    value: p.revenue,
  }));

  return (
    <div className="bg-[#111] border border-[#222] rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Revenue Share</h3>
        <p className="text-[#555] text-sm">Top 5 products by sales</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[#333] text-sm">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} stroke={BORDER_COLORS[i % BORDER_COLORS.length]} strokeWidth={1} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => <span style={{ color: '#888', fontSize: 11 }}>{value}</span>}
              iconType="circle"
              iconSize={8}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
