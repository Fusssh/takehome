
"use client";

import { Edit, Trash2, Smartphone, Laptop, Box, Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    sku: string;
    image?: string;
    views?: string; // Mocked for now
    revenue?: string; // Mocked for now
}

export default function ProductTable() {
    const { token } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, [token]);

    const fetchProducts = async () => {
        try {
            const res = await fetch("http://localhost:3000/products", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setProducts(data);
            }
        } catch (err) {
            console.error("Failed to fetch products", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`http://localhost:3000/products/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(products.filter(p => p.id !== id));
        } catch (e) {
            alert("Failed to delete");
        }
    };

    if (loading) return <div className="p-6 text-gray-500">Loading products...</div>;

    return (
        <div className="bg-white dark:bg-[#1A1D1F] rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex-1 transition-colors">
            <div className="flex items-center justify-between mb-6">
                <div className="flex space-x-4">
                    <button className="text-gray-900 dark:text-white font-semibold border-b-2 border-indigo-500 pb-1">Published</button>
                    <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 pb-1">Draft</button>
                </div>
                <div className="flex space-x-2">
                    <button className="px-3 py-1.5 text-xs border border-gray-300 dark:border-gray-700 rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Filter</button>
                    <button className="px-3 py-1.5 text-xs border border-gray-300 dark:border-gray-700 rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Download</button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-[#1A1D1F] border-b border-gray-200 dark:border-gray-700 dark:text-gray-400">
                        <tr>
                            <th className="p-4 w-4">
                                <input type="checkbox" className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600" />
                            </th>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3">Stock & SKU</th>
                            <th scope="col" className="px-6 py-3">Pricing</th>
                            <th scope="col" className="px-6 py-3">Revenue</th>
                            <th scope="col" className="px-6 py-3">Manage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-4">No products found</td></tr>
                        ) : products.map((product) => {
                            return (
                                <tr key={product.id} className="border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="p-4 w-4">
                                        <input type="checkbox" className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600" />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg h-10 w-10 overflow-hidden flex items-center justify-center">
                                                {product.image ? (
                                                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                                ) : (
                                                    <Box className="w-5 h-5 text-gray-500 dark:text-gray-300" />
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-semibold">{product.name}</div>
                                                <div className="text-xs text-gray-500">{product.category || 'Uncategorized'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>{product.stock} in stock</div>
                                        <div className="text-xs text-gray-500">{product.sku}</div>
                                    </td>
                                    <td className="px-6 py-4">${product.price}</td>
                                    <td className="px-6 py-4">$0.00</td>
                                    <td className="px-6 py-4">
                                        <div className="flex space-x-2">
                                            <button className="p-1 px-2 text-xs border border-gray-300 dark:border-gray-600 rounded text-gray-500 hover:text-white hover:bg-gray-700">Edit</button>
                                            <button onClick={() => handleDelete(product.id)} className="p-1 px-2 text-xs border border-gray-300 dark:border-gray-600 rounded text-gray-500 hover:text-white hover:bg-red-600 hover:border-red-600">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {/* Pagination Placeholder */}
            <div className="flex justify-end mt-4 space-x-1">
                {[1, 2, 3].map(page => (
                    <button key={page} className={`w-8 h-8 flex items-center justify-center text-xs rounded border ${page === 1 ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-700 text-gray-400'}`}>
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
}
