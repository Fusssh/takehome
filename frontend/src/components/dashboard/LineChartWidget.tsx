
"use client";

import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
    { name: 'Mon', value: 200 },
    { name: 'Tue', value: 400 },
    { name: 'Wed', value: 300 },
    { name: 'Thu', value: 600 },
    { name: 'Fri', value: 500 },
    { name: 'Sat', value: 700 },
    { name: 'Sun', value: 650 },
];

export default function LineChartWidget() {
    return (
        <div className="bg-[#1A1D1F] p-6 rounded-xl border border-gray-800 relative overflow-hidden">
            <div className="absolute top-6 left-6 z-10">
                <p className="text-sm text-gray-400">Total Earning</p>
                <h3 className="text-2xl font-bold text-white">$112,893.00</h3>
                <p className="text-xs text-green-500 flex items-center mt-1">
                    <span className="mr-1">▲</span> 15.5%
                </p>
            </div>
            <div className="h-[200px] mt-8 -mx-6 -mb-6">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#111', borderColor: '#333' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line type="monotone" dataKey="value" stroke="#2CBCA5" strokeWidth={3} dot={{ r: 4, fill: '#1A1D1F', stroke: '#2CBCA5', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
