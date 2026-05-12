"use client";

// Recharts line chart showing monthly revenue + order count
// Must be client component — Recharts uses browser APIs

import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend,
} from "recharts";

interface DataPoint {
    month: string;
    revenue: number;
    orders: number;
}

interface TooltipEntry {
    value?: number;
}

interface CustomTooltipProps {
    active?: boolean;
    payload?: TooltipEntry[];
    label?: string;
}


// Custom tooltip that matches the dark theme
function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-neutral-800 border border-white/10 rounded-xl px-4 py-3 text-sm">
            <p className="text-neutral-400 mb-2 uppercase tracking-widest text-xs">{label}</p>
            <p className="text-primary font-bold">
                Rs. {(payload[0]?.value as number)?.toLocaleString()}
            </p>
            <p className="text-blue-400">{payload[1]?.value as number} orders</p>
        </div>
    );
}

export default function RevenueChart({ data }: { data: DataPoint[] }) {
    if (!data.length) {
        return (
            <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6
        flex items-center justify-center h-64">
                <p className="text-neutral-600 text-sm">No revenue data yet</p>
            </div>
        );
    }

    return (
        <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6">
            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">
                Last 6 Months
            </p>
            <h3 className="text-xl font-black text-white font-oswald uppercase mb-6">
                Revenue Overview
            </h3>
            <ResponsiveContainer width="100%" height={280}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                        dataKey="month"
                        tick={{ fill: "#737373", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: "#737373", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `Rs.${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        wrapperStyle={{ fontSize: "11px", color: "#737373" }}
                    />
                    <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="var(--color-primary, #f97316)"
                        strokeWidth={2}
                        dot={{ fill: "var(--color-primary, #f97316)", r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="orders"
                        name="Orders"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: "#3b82f6", r: 4 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}