
"use client";

const recentSales = [
    { id: 1, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "I" },
    { id: 2, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "I" },
    { id: 3, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "I" },
    { id: 4, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "X" },
    { id: 5, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "-" },
    { id: 6, name: "Indra Maulana", email: "indramualana@gmail.com", amount: "+$1500.00", initial: "I" },
];

export default function RecentSales() {
    return (
        <div className="bg-[#1A1D1F] p-6 rounded-xl border border-gray-800 h-[400px] overflow-y-auto">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-white">Recent Sales</h3>
                <p className="text-sm text-gray-500">You made 128 sales this month</p>
            </div>
            <div className="space-y-4">
                {recentSales.map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-700 text-white font-bold mr-3">
                                {sale.initial}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">{sale.name}</p>
                                <p className="text-xs text-gray-500">{sale.email}</p>
                            </div>
                        </div>
                        <span className="text-sm font-medium text-white">{sale.amount}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
