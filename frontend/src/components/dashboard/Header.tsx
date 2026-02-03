"use client";

import { Search, Bell, Grid, User, Moon, Sun, LogOut } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/lib/auth-context";

export default function Header() {
    const [isDark, setIsDark] = useState(false);
    const { logout } = useAuth();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark" || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add("dark");
            setIsDark(true);
        } else {
            document.documentElement.classList.remove("dark");
            setIsDark(false);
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

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-[#111111] border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-white hidden md:block">Dashboard</h1>

            <div className="flex items-center space-x-6 flex-1 justify-end">
                <div className="relative w-full max-w-md hidden md:block">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <Search className="h-4 w-4 text-gray-500" />
                    </div>
                    <input
                        type="search"
                        className="block w-full p-2.5 pl-10 text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-500 transition-colors"
                        placeholder="Search"
                    />
                </div>

                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                    Button
                </button>

                <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-gray-700 pl-6">

                    <button onClick={toggleTheme} className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>

                    <div className="flex items-center space-x-1 cursor-pointer">
                        <span className="text-sm font-medium text-gray-700 dark:text-white">Admin</span>
                        <svg className="w-2.5 h-2.5 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                        </svg>
                    </div>

                    <button className="text-gray-400 hover:text-white relative">
                        <Grid className="h-5 w-5" />
                    </button>

                    <button className="text-gray-400 hover:text-white relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-gray-900 transform translate-x-1/2 -translate-y-1/2"></span>
                    </button>

                    <div className="relative" ref={dropdownRef}>
                        <div
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="h-8 w-8 rounded-full bg-gray-700 overflow-hidden ring-2 ring-indigo-500 cursor-pointer"
                        >
                            <User className="h-full w-full p-1 text-gray-400" />
                        </div>

                        {isProfileOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1A1D1F] border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg py-1 z-50">
                                <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-800">
                                    <p className="font-medium">My Account</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsProfileOpen(false);
                                        logout();
                                    }}
                                    className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Log Out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
