
"use client";

import { useAuth } from "@/lib/auth-context";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/components/AdminLayout";
import StatCard from "@/components/dashboard/StatCard";
import OverviewChart from "@/components/dashboard/OverviewChart";
import RecentSales from "@/components/dashboard/RecentSales";
import LineChartWidget from "@/components/dashboard/LineChartWidget";
import BarChartWidget from "@/components/dashboard/BarChartWidget";

export default function DashboardPage() {
    const { user, token, isLoading } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalStock: 0
    });

    useEffect(() => {
        if (!isLoading) {
            if (!user) {
                router.push("/login");
            } else if (user.role !== "MANAGER") {
                router.push("/products");
            } else if (token) {
                fetchStats();
            }
        }
    }, [user, isLoading, token, router]);

    const fetchStats = async () => {
        try {
            const res = await fetch("http://localhost:3000/products", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const products = await res.json();
                const totalStock = products.reduce((acc: number, curr: any) => acc + curr.stock, 0);
                setStats({
                    totalProducts: products.length,
                    totalStock
                });
            }
        } catch (e) {
            console.error("Failed to fetch stats");
        }
    };

    if (isLoading || !user || user.role !== "MANAGER") {
        return <div className="min-h-screen bg-[#111111] flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <AdminLayout>
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Products" value={stats.totalProducts.toString()} percentage="Active" trend="up" />
                <StatCard title="Total Stock" value={stats.totalStock.toString()} percentage="Items" trend="up" />
                <StatCard title="Total Sales" value="$12,893" percentage="15.5%" trend="up" />
                <StatCard title="Subscriptions" value="+1,000" percentage="15.5%" trend="up" />
            </div>

            {/* Middle Section: Overview & Recent Sales */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                    <OverviewChart />
                </div>
                <div>
                    <RecentSales />
                </div>
            </div>

            {/* Filter/Tabs Row Placeholder */}
            <div className="flex items-center space-x-4 mb-6 text-sm text-gray-400">
                <span className="text-gray-800 dark:text-white font-semibold">Stats</span>
                <button className="bg-white dark:bg-[#1A1D1F] px-4 py-1 rounded-lg border border-gray-200 dark:border-gray-700">Years</button>
                <button className="bg-white dark:bg-[#1A1D1F] px-4 py-1 rounded-lg border border-gray-200 dark:border-gray-700">Aug 20th - Dec 4th</button>
            </div>

            {/* Bottom Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <LineChartWidget />
                <BarChartWidget />
                <div className="bg-white dark:bg-[#1A1D1F] p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
                    <div className="mb-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Subscriptions</p>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">+ 112,893</h3>
                    </div>
                    {/* Simplified Placeholder for the 4th chart type */}
                    <div className="h-[150px] flex items-end justify-center">
                        <div className="w-full border-t border-dashed border-orange-500 relative h-full">
                            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-orange-500/20 to-transparent"></div>
                            <svg viewBox="0 0 100 50" className="w-full h-full stroke-orange-500 fill-none stroke-2">
                                <path d="M0,50 Q25,40 50,20 T100,10" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
