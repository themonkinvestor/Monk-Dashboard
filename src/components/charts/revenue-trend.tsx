"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type RevenueTrendPoint = {
  period: string;
  actual: number;
  expected: number;
};

export function RevenueTrend({ data }: { data: RevenueTrendPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 12, right: 18, bottom: 4, left: 0 }}>
        <CartesianGrid stroke="#e4e7ec" strokeDasharray="4 4" />
        <XAxis dataKey="period" tickLine={false} axisLine={false} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
        />
        <Tooltip
          formatter={(value) => `$${Number(value).toLocaleString()}`}
          labelStyle={{ color: "#15171a" }}
        />
        <Line
          type="monotone"
          dataKey="actual"
          stroke="#0f766e"
          strokeWidth={2.5}
          dot={false}
          name="Actual"
        />
        <Line
          type="monotone"
          dataKey="expected"
          stroke="#2563eb"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          name="Expected"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
