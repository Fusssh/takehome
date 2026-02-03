
"use client";

import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const data = [
    { name: "Nov 20th", val: 50 },
    { name: "21", val: 80 },
    { name: "22", val: 40 },
    { name: "23", val: 70 },
    { name: "24", val: 60 },
    { name: "25", val: 90 },
    { name: "26", val: 85 },
    { name: "27", val: 95 },
    { name: "Dec 4th", val: 100 },
];

const Widget = ({ title, value, percentage, color }: { title: string, value: string, percentage: string, color: string }) => (
    <div className="bg-white dark:bg-[#1A1D1F] p-4 rounded-xl border border-gray-200 dark:border-gray-800 mb-4 transition-colors">
        <div className="mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
            <p className="text-xs text-green-500 flex items-center mt-1">
                <span className="mr-1">▲</span> {percentage}
            </p>
        </div>
        <div className="h-[80px]">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} itemStyle={{ color: '#fff' }} cursor={false} />
                    <Line
                        type="monotone"
                        dataKey="val"
                        stroke={color}
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-[10px] text-gray-400 mt-2">
            <span>Nov 20th</span>
            <span>Dec 20th</span>
        </div>
    </div>
);

export default function RelatedDataWidgets() {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Relate Data</h3>

            <Widget title="Total Views" value="+ 112,893" percentage="15.5%" color="#F2994A" />
            <Widget title="Total Sales" value="+ 112,893" percentage="15.5%" color="#6C5DD3" />
            <Widget title="Total Earning" value="+ 112,893" percentage="15.5%" color="#2CBCA5" />
        </div>
    );
}
