
"use client";

import AdminLayout from "@/components/AdminLayout";
import AddProductForm from "@/components/products/AddProductForm";
import ImageUploadWidget from "@/components/products/ImageUploadWidget";
import { useState } from "react";
import Link from "next/link";

export default function AddProductPage() {
    // Lifting state to Page level to share with Widget
    const [imageUrl, setImageUrl] = useState("");

    const handleImageChange = (url: string) => {
        setImageUrl(url);
    };

    return (
        <AdminLayout>
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Add Product</h2>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1 space-x-2">
                        <span>Dashboard</span>
                        <span>/</span>
                        <span>Product</span>
                        <span>/</span>
                        <span className="text-indigo-500">Add Product</span>
                    </div>
                </div>
                <div className="flex space-x-3">
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800">Discard Change</button>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium">Save</button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 p-4 bg-white dark:bg-[#1A1D1F] border border-gray-200 dark:border-gray-800 rounded-xl">Add New Product</h3>
                    {/* Pass state setter to Form */}
                    <AddProductForm onImageChange={handleImageChange} />
                </div>
                <div className="w-full lg:w-80">
                    {/* Pass state value to Widget */}
                    <ImageUploadWidget previewUrl={imageUrl} />
                </div>
            </div>
        </AdminLayout>
    );
}
