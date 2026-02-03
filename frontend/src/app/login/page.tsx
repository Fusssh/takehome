
"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
// We'll use lucide-react icons, assuming standard ones for now. 
// Note: Lucide doesn't have Google/Facebook brand icons by default usually, so I might use text or generic icons if needed, 
// but for "Image Match" I'll try to visually approximate or use SVG directly if suitable. 
// For safety/standard, I will use text buttons with simple colored circles or just CSS.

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
        <div className="flex min-h-screen bg-black text-white font-sans overflow-hidden">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative z-10">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                        <p className="text-gray-400">Sign Up For Free</p>
                    </div>

                    {error && <div className="p-3 bg-red-500/10 border border-red-500 rounded text-red-500 text-sm text-center">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[#111111] border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#111111] border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-700 bg-[#111111] text-indigo-600 focus:ring-indigo-500" />
                            <label htmlFor="terms" className="text-xs text-gray-400">I agree to all Term, Privacy Policy and fees</label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#3F3CBB] hover:bg-[#3532a3] text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center"
                        >
                            {loading ? "Signing in..." : "Get Started"}
                        </button>
                    </form>

                    <div className="space-y-3 mt-6">
                        <button className="w-full flex items-center justify-center py-3 px-4 bg-[#111111] border border-gray-800 rounded-lg hover:bg-gray-900 transition-colors text-sm text-gray-300">
                            <span className="mr-2 text-xl font-bold text-red-500">G</span> Sign in with Google
                        </button>
                        <button className="w-full flex items-center justify-center py-3 px-4 bg-[#111111] border border-gray-800 rounded-lg hover:bg-gray-900 transition-colors text-sm text-gray-300">
                            <span className="mr-2 text-xl font-bold text-blue-500">f</span> Sign in with Facebook
                        </button>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-8">
                        Already have an account? <Link href="#" className="text-blue-500 hover:text-blue-400">Login</Link>
                    </p>
                </div>
            </div>

            {/* Right Side - Visual */}
            <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-900 items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-overlay"></div>
                <div className="relative z-10 w-full max-w-lg aspect-square">
                    {/* Abstract Glassmorphism Shapes Mockup */}
                    <div className="relative w-full h-full">
                        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl transform rotate-12"></div>
                        <div className="absolute top-1/3 left-1/3 w-1/2 h-1/2 bg-indigo-500/30 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl transform -rotate-12"></div>
                        <div className="absolute top-1/2 left-1/4 w-1/2 h-1/2 bg-blue-500/20 backdrop-blur-xl rounded-full border border-white/20 shadow-2xl animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
