
"use client";

import AdminLayout from "@/components/AdminLayout";
import ProductTable from "@/components/products/ProductTable";
import RelatedDataWidgets from "@/components/products/RelatedDataWidgets";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function ProductsPage() {
    return (
        <AdminLayout>
            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Product</h2>
                <Link href="/products/add" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center text-sm font-medium transition-colors">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Product
                </Link>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                    <ProductTable />
                </div>
                <div className="w-full lg:w-80">
                    <RelatedDataWidgets />
                </div>
            </div>
        </AdminLayout>
    );
}
