
"use client";

import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navigation() {
    const { user, logout } = useAuth();
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark");
            setIsDark(true);
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDark(false);
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true);
        }
    };

    if (!user) return null;

    return (
        <nav className="bg-white shadow dark:bg-gray-800">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-xl font-bold text-gray-800 dark:text-white">CMS</div>
                <div className="flex space-x-4 items-center">
                    {user.role === "MANAGER" && (
                        <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600 dark:text-gray-300">
                            Dashboard
                        </Link>
                    )}
                    <Link href="/products" className="text-gray-700 hover:text-indigo-600 dark:text-gray-300">
                        Products
                    </Link>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                        {isDark ? "🌞" : "🌙"}
                    </button>
                    <button
                        onClick={logout}
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
