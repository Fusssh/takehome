
"use client";

import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
    { name: 'Mon', value: 40 },
    { name: 'Tue', value: 70 },
    { name: 'Wed', value: 50 },
    { name: 'Thu', value: 90 },
    { name: 'Fri', value: 60 },
    { name: 'Sat', value: 80 },
    { name: 'Sun', value: 75 },
];

export default function BarChartWidget() {
    return (
        <div className="bg-[#1A1D1F] p-6 rounded-xl border border-gray-800 relative">
            <div className="mb-4">
                <p className="text-sm text-gray-400">Total Earning</p>
                <h3 className="text-2xl font-bold text-white">$112,893.00</h3>
                <p className="text-xs text-green-500 flex items-center mt-1">
                    <span className="mr-1">▲</span> 15.5%
                </p>
            </div>
            <div className="h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                        <Bar dataKey="value" fill="#6C5DD3" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
