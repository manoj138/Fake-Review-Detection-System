import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-xl border border-brand-border shadow-popover text-xs">
        <p className="font-semibold font-display text-brand-dark mb-1">{data.category}</p>
        <p className="text-brand-muted">
          Total Reviews: <strong className="text-brand-dark font-mono tabular-nums">{data.total.toLocaleString()}</strong>
        </p>
        <p className="text-brand-muted">
          Suspicious Volume: <strong className="text-brand-danger font-mono tabular-nums">{data.suspicious.toLocaleString()}</strong>
        </p>
        <p className="text-brand-muted">
          Risk Rate: <strong className="text-brand-danger font-mono tabular-nums">{data.suspiciousRate}%</strong>
        </p>
      </div>
    );
  }
  return null;
}

export function CategoryComparisonChart({ data = [], height = 280 }) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 10, right: 20, left: 20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
          <XAxis
            type="number"
            unit="%"
            domain={[0, 40]}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#475569' }}
          />
          <YAxis
            type="category"
            dataKey="category"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#0F172A', fontWeight: 500 }}
            width={105}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="suspiciousRate"
            name="Suspicious Rate %"
            fill="#0D9488"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default CategoryComparisonChart;
