'use client';

import { motion } from 'framer-motion';
import { Package, Plus, ShoppingBag, TrendingUp } from 'lucide-react';

interface ProductStatsProps {
    totalProducts: number;
    onAddNew: () => void;
}

export default function ProductStats({ totalProducts, onAddNew }: ProductStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-0">
            {/* Total Products Card - Compact Premium Dark Design */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3 }}
                style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                className="relative overflow-hidden rounded-2xl bg-[#0F172A] text-white group cursor-default h-24"
            >
                {/* Abstract Glow Effects */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-purple-600/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10 p-4 flex flex-col justify-between h-full">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                            <span className="p-1 bg-white/10 rounded-md backdrop-blur-md">
                                <Package size={14} className="text-blue-300" />
                            </span>
                            <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Total Inventory</span>
                        </div>
                        <div className="p-1 bg-white/5 rounded-full">
                            <ShoppingBag size={14} className="text-slate-500" />
                        </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                            {totalProducts}
                        </span>
                        <span className="text-xs font-medium text-slate-500">Items</span>
                    </div>
                </div>
            </motion.div>

            {/* Add New Product Button - Compact */}
            <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.01, backgroundColor: '#F8FAFC' }}
                whileTap={{ scale: 0.98 }}
                onClick={onAddNew}
                style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                className="relative overflow-hidden rounded-2xl bg-white border-2 border-dashed border-slate-200 hover:border-blue-500 transition-all duration-300 group flex flex-col items-center justify-center h-24 hover:shadow-lg hover:shadow-blue-500/10"
            >
                <div className="flex flex-row items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 group-hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center">
                        <Plus size={20} className="text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="text-left">
                        <span className="block text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                            Add New Product
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                            Create a new listing
                        </span>
                    </div>
                </div>
            </motion.button>
        </div>
    );
}
