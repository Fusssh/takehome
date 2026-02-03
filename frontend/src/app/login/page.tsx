"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                throw new Error("Invalid credentials");
            }

            const data = await res.json();
            login(data.access_token, data.user);
        } catch (err) {
            setError("Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-black text-white font-sans">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 md:p-12 lg:p-16 xl:p-24">
                <div className="w-full max-w-md space-y-6 sm:space-y-8">
                    <div className="text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome Back</h1>
                        <p className="text-sm sm:text-base text-gray-400">Sign Up For Free</p>
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg p-3 sm:p-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors text-sm sm:text-base"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg p-3 sm:p-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors text-sm sm:text-base"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input 
                                type="checkbox" 
                                id="terms" 
                                className="w-4 h-4 rounded border-gray-700 bg-[#0a0a0a] text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600" 
                            />
                            <label htmlFor="terms" className="text-xs sm:text-sm text-gray-400 cursor-pointer">
                                I agree to all Term, Privacy Policy and fees
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#3F3CBB] hover:bg-[#3532a3] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 sm:py-3.5 rounded-lg transition-colors flex items-center justify-center text-sm sm:text-base"
                        >
                            {loading ? "Signing in..." : "Get Started"}
                        </button>
                    </form>

                    <div className="space-y-3 mt-4 sm:mt-6">
                        <button className="w-full flex items-center justify-center py-3 sm:py-3.5 px-4 bg-[#0a0a0a] border border-gray-800 rounded-lg hover:bg-gray-900 transition-colors text-sm text-gray-300 group">
                            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            <span>Sign in with Google</span>
                        </button>
                        
                        <button className="w-full flex items-center justify-center py-3 sm:py-3.5 px-4 bg-[#0a0a0a] border border-gray-800 rounded-lg hover:bg-gray-900 transition-colors text-sm text-gray-300 group">
                            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
                            </svg>
                            <span>Sign in with Google</span>
                        </button>
                    </div>

                    <p className="text-center text-xs sm:text-sm text-gray-500 mt-6 sm:mt-8">
                        Already have an account?{" "}
                        <Link href="#" className="text-blue-500 hover:text-blue-400 font-medium">
                            Login
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right Side - Visual */}
            <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-900/40"></div>
                <Image
                    src="/LoginImage.png"
                    alt="Login visual"
                    fill
                    className="object-cover opacity-70 mix-blend-overlay"
                    priority
                />
                {/* Optional decorative elements */}
                <div className="relative z-10 p-12 text-center">
                    <div className="w-64 h-64 mx-auto"></div>
                </div>
            </div>
        </div>
    );
}