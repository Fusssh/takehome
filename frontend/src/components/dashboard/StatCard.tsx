
"use client";

import { ArrowUpRight } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    percentage: string;
    trend: "up" | "down";
}

export default function StatCard({ title, value, percentage, trend }: StatCardProps) {
    return (
        <div className="rounded-xl bg-[#1A1D1F] p-6 shadow-sm border border-gray-800">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-gray-400">{title}</h3>
                <button className="text-gray-500 hover:text-white">
                    <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 3">
                        <path d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
                    </svg>
                </button>
            </div>
            <div className="flex items-baseline space-x-2">
                <h2 className="text-2xl font-bold text-white">{value}</h2>
            </div>
            <div className="mt-2 flex items-center text-sm">
                <span className={`flex items-center font-medium ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                    {percentage}
                </span>
                <span className="ml-2 text-gray-500">trend life</span>
            </div>
        </div>
    );
}
