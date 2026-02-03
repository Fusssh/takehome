
"use client";

import { LayoutDashboard, ShoppingBag, Home, BarChart2, DollarSign, Settings, HelpCircle, ChevronDown, ChevronRight, Box, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function Sidebar() {
    const pathname = usePathname();
    const [openGroups, setOpenGroups] = useState<{ [key: string]: boolean }>({
        "Store": true, // Default open
        "Analytic": false,
        "Finances": false,
        "Account Setting": false
    });

    const toggleGroup = (group: string) => {
        setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }));
    };

    return (
        <aside className="w-64 bg-white dark:bg-[#111111] border-r border-gray-200 dark:border-gray-800 transition-colors duration-300 flex-shrink-0">
            <div className="flex flex-col h-full px-4 py-6">
                {/* Logo */}
                <div className="mb-8 flex items-center px-2">
                    <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center mr-3 text-gray-600 dark:text-gray-300">
                        <span className="font-bold">B</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800 dark:text-white">Bitstore</span>
                </div>

                {/* Menu */}
                <nav className="space-y-1">
                    {/* Top Level Items */}
                    <div className={`flex items-center justify-between px-4 py-3 rounded-xl mb-1 cursor-pointer transition-colors ${pathname === '/home' ? 'bg-[#1A1D1F]' : 'hover:bg-gray-100 dark:hover:bg-[#1A1D1F]'}`}>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                            <Home className="h-5 w-5 mr-3" />
                            <span className="font-medium text-sm">Home</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                    </div>

                    <div className={`flex items-center justify-between px-4 py-3 rounded-xl mb-1 cursor-pointer transition-colors ${pathname === '/dashboard' ? 'bg-[#1A1D1F] text-white' : 'hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400'}`}>
                        <Link href="/dashboard" className="flex items-center flex-1">
                            <LayoutDashboard className="h-5 w-5 mr-3" />
                            <span className="font-medium text-sm">Dashboard</span>
                        </Link>
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                    </div>

                    {/* Store Group */}
                    <div>
                        <div
                            onClick={() => toggleGroup("Store")}
                            className="flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400"
                        >
                            <div className="flex items-center">
                                <ShoppingBag className="h-5 w-5 mr-3" />
                                <span className="font-medium text-sm">Store</span>
                            </div>
                            {openGroups["Store"] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </div>

                        {/* Submenu with Tree Line */}
                        {openGroups["Store"] && (
                            <div className="relative ml-6 pl-4 border-l border-gray-200 dark:border-gray-800 mt-1 space-y-1">
                                <Link href="/products" className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg ${pathname === '/products' ? 'bg-[#2A2D30] text-white' : 'text-gray-500 hover:text-white'}`}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-3 opacity-50"></span>
                                    Product
                                </Link>
                                <Link href="/products/add" className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg ${pathname === '/products/add' ? 'bg-[#2A2D30] text-white' : 'text-gray-500 hover:text-white'}`}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-3 opacity-50"></span>
                                    Add Product
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Analytic Group */}
                    <div>
                        <div
                            onClick={() => toggleGroup("Analytic")}
                            className="flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400"
                        >
                            <div className="flex items-center">
                                <BarChart2 className="h-5 w-5 mr-3" />
                                <span className="font-medium text-sm">Analytic</span>
                            </div>
                            {openGroups["Analytic"] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </div>
                        {openGroups["Analytic"] && (
                            <div className="relative ml-6 pl-4 border-l border-gray-200 dark:border-gray-800 mt-1 space-y-1">
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">Traffic</div>
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">Earning</div>
                            </div>
                        )}
                    </div>

                    {/* Finances Group */}
                    <div>
                        <div
                            onClick={() => toggleGroup("Finances")}
                            className="flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400"
                        >
                            <div className="flex items-center">
                                <DollarSign className="h-5 w-5 mr-3" />
                                <span className="font-medium text-sm">Finances</span>
                            </div>
                            {openGroups["Finances"] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </div>
                        {openGroups["Finances"] && (
                            <div className="relative ml-6 pl-4 border-l border-gray-200 dark:border-gray-800 mt-1 space-y-1">
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">Payment</div>
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">Payout</div>
                            </div>
                        )}
                    </div>

                    {/* Account Setting Group */}
                    <div>
                        <div
                            onClick={() => toggleGroup("Account Setting")}
                            className="flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400"
                        >
                            <div className="flex items-center">
                                <Settings className="h-5 w-5 mr-3" />
                                <span className="font-medium text-sm">Account Setting</span>
                            </div>
                            {openGroups["Account Setting"] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </div>
                        {openGroups["Account Setting"] && (
                            <div className="relative ml-6 pl-4 border-l border-gray-200 dark:border-gray-800 mt-1 space-y-1">
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">My Profile</div>
                                <div className="px-4 py-2 text-sm text-gray-500 cursor-not-allowed">Security</div>
                            </div>
                        )}
                    </div>

                    {/* Help */}
                    <div className="flex items-center justify-between px-4 py-3 rounded-xl mb-1 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1A1D1F] text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                            <HelpCircle className="h-5 w-5 mr-3" />
                            <span className="font-medium text-sm">Help And Support</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                    </div>

                </nav>
            </div>

            {/* Logout Section removed (Moved to Header) */}

        </aside>
    );
}
