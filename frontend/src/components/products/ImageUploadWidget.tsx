
"use client";

import { Image as ImageIcon } from "lucide-react";

export default function ImageUploadWidget({ previewUrl }: { previewUrl?: string }) {
    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-[#1A1D1F] p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Previews Product</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Drag And Your Image Here</p>

                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl h-48 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:border-indigo-500 transition-colors cursor-pointer bg-gray-50 dark:bg-black/20 overflow-hidden relative">
                    {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <>
                            <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                            <span className="text-sm">Drag and drop here</span>
                        </>
                    )}
                </div>
            </div>

            <div className="bg-white dark:bg-[#1A1D1F] p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Thumbnail Product</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Drag And Your Image Here</p>

                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl h-48 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:border-indigo-500 transition-colors cursor-pointer bg-gray-50 dark:bg-black/20 overflow-hidden">
                    {/* Thumbnail is usually smaller version or same, showing same preview for now if available */}
                    {previewUrl ? (
                        <img src={previewUrl} alt="Thumbnail" className="w-full h-full object-cover opacity-80" />
                    ) : (
                        <>
                            <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                            <span className="text-sm">Drag and drop here</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
