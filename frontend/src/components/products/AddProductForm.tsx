
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function AddProductForm({ onImageChange }: { onImageChange?: (url: string) => void }) {
    const router = useRouter();
    const { token } = useAuth();
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        tags: "",
        price: "",
        discount: "",
        stock: "10", // Default stock
        discountCategory: "",
        image: "",
        sku: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.dataset.name as string]: e.target.value });
    };

    // Direct handler for inputs without dataset
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const name = e.target.name || e.target.dataset.name;
        if (name) {
            setFormData({ ...formData, [name]: e.target.value });
            if (name === 'image' && onImageChange) {
                onImageChange(e.target.value);
            }
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const sku = formData.sku || `SKU-${Date.now()}`;

            // Helper function to convert empty strings to undefined
            const emptyToUndefined = (value: string) => value.trim() === "" ? undefined : value;

            const payload = {
                name: formData.name,
                category: emptyToUndefined(formData.category),
                description: emptyToUndefined(formData.description),
                price: parseFloat(formData.price) || 0,
                stock: parseInt(formData.stock) || 0,
                sku: sku,
                image: formData.image || "https://images.unsplash.com/photo-1605236453806-6ff36a86fa2e?w=800&q=80",
                discount: parseFloat(formData.discount) || 0,
                discountCategory: emptyToUndefined(formData.discountCategory)
            };

            console.log("AddProductForm: Submitting payload:", payload);
            console.log("AddProductForm: Token:", token);

            const res = await fetch("http://localhost:3000/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                alert("Product Added Successfully");
                router.push("/products");
            } else {
                const err = await res.json();
                console.error("Error response:", err);
                const errorMessage = err.message || JSON.stringify(err);
                alert(`Failed to add product: ${errorMessage}`);
            }
        } catch (e) {
            console.error("Error submitting form:", e);
            alert("Error submitting form: " + (e instanceof Error ? e.message : String(e)));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* General Info */}
            <div className="bg-white dark:bg-[#1A1D1F] p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">General Information</h3>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Product Name"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Product Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="">Select Category</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Clothing">Clothing</option>
                        <option value="Accessories">Accessories</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">SKU</label>
                    <input
                        type="text"
                        name="sku"
                        value={formData.sku}
                        onChange={handleInputChange}
                        placeholder="Unique SKU (Optional)"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Description</label>
                    <textarea
                        rows={4}
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Description"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500">
                    </textarea>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Tag Product</label>
                    <input
                        type="text"
                        name="tags"
                        value={formData.tags}
                        onChange={handleInputChange}
                        placeholder="Tag Keyword"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Image URL (Demo)</label>
                    <input
                        type="text"
                        name="image"
                        value={formData.image}
                        onChange={handleInputChange}
                        placeholder="https://example.com/image.jpg"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
            </div>

            {/* Pricing */}
            <div className="bg-white dark:bg-[#1A1D1F] p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Pricing & Stock</h3>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        placeholder="Pricing"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Stock</label>
                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleInputChange}
                        placeholder="Stock Count"
                        className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Discount</label>
                        <input
                            type="number"
                            name="discount"
                            value={formData.discount}
                            onChange={handleInputChange}
                            placeholder="Discount %"
                            className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Discount Category</label>
                        <select
                            name="discountCategory"
                            value={formData.discountCategory}
                            onChange={(e) => setFormData({ ...formData, discountCategory: e.target.value })}
                            className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="">Select Category</option>
                            <option value="Seasonal">Seasonal</option>
                            <option value="Clearance">Clearance</option>
                            <option value="Employee">Employee</option>
                            <option value="Loyalty">Loyalty</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Product"}
                </button>
            </div>
        </div>
    );
}
