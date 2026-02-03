
"use client";

import { Twitter, Instagram, Facebook, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-12 bg-[#1A1D1F] border-t border-gray-800 text-gray-400 py-12 px-6">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center mb-4">
                        <div className="h-8 w-8 rounded bg-orange-500 transform rotate-45 flex items-center justify-center mr-3">
                        </div>
                        <span className="text-xl font-bold text-white">Opion</span>
                    </div>
                    <p className="text-sm mb-6">Ease of shopping is our main focus. With powerful search features and customizable filters, you can easily find the products you are looking for.</p>
                    <div className="flex space-x-4">
                        <Facebook className="h-6 w-6 text-gray-500 hover:text-white cursor-pointer" />
                        <Instagram className="h-6 w-6 text-gray-500 hover:text-white cursor-pointer" />
                        <Twitter className="h-6 w-6 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                    <div className="mt-8">
                        <h4 className="font-semibold text-white mb-2">Subscribe to Newsletter</h4>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                            <input type="email" placeholder="Enter Your Email Here" className="w-full bg-black border border-gray-700 rounded-lg py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
                        </div>
                    </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block"></div>

                <div>
                    <h4 className="font-bold text-white mb-4">Get Started</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Service</a></li>
                        <li><a href="#" className="hover:text-white">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white">Affiliate Program</a></li>
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4">Get Started</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Dashboard</a></li>
                        <li><a href="#" className="hover:text-white">Platform</a></li>
                        <li><a href="#" className="hover:text-white">Workout Library</a></li>
                        <li><a href="#" className="hover:text-white">App Design</a></li>
                    </ul>
                </div>

            </div>
            <div className="container mx-auto mt-12 pt-8 border-t border-gray-800 flex justify-between text-sm">
                <p>2024 MaxFit</p>
                <div className="flex space-x-6">
                    <span>Twitter</span>
                    <span>Instagram</span>
                    <span>Facebook</span>
                </div>
            </div>
        </footer>
    );
}
