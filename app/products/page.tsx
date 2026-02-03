'use client';

import { useState, useEffect, useCallback } from 'react';
import Shell from '@/components/layout/Shell';
import {
    Search,
    Filter,
    Grid,
    List,
    MoreVertical,
    Tag,
    Loader2,
    ChevronLeft,
    ChevronRight,
    Package,
    TrendingUp,
    ShieldCheck,
    Box,
    ExternalLink,
    ShoppingCart
} from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
    _id: string;
    id: string;
    name: string;
    description: string;
    price: string | number;
    selling_price: string | number;
    profit: string | number;
    category: string;
    image: string;
    created_at: string;
}

export default function ProductsPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    // Pagination state
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/products/my-products', {
                params: {
                    page,
                    limit,
                    keyword: searchQuery || undefined
                }
            });

            if (data.success) {
                setProducts(data.data);
                setTotalPages(data.totalPages);
                setTotalCount(data.totalCount);
            }
        } catch (error: any) {
            console.error(error);
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    }, [page, limit, searchQuery]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProducts();
        }, 300); // Debounce search
        return () => clearTimeout(timer);
    }, [fetchProducts]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setPage(1); // Reset to first page on search
    };

    return (
        <Shell>
            <div className="max-w-[1600px] mx-auto space-y-8 pb-12">
                {/* Creative Header */}
                <div className="relative p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl animate-pulse" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full -ml-8 -mb-8 blur-2xl" />

                    <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div className="space-y-3">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 text-blue-100 font-bold uppercase tracking-widest text-xs"
                            >
                                <ShoppingCart className="w-4 h-4" />
                                Inventory Management
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl font-black text-white tracking-tight"
                            >
                                All Products<span className="text-blue-300">.</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-blue-100 text-lg font-medium opacity-90 max-w-md"
                            >
                                Explore and manage your entire product catalog from the global database.
                            </motion.p>
                        </div>

                        {/* Quick Stats in Header */}
                        <div className="flex gap-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl min-w-[140px]"
                            >
                                <div className="text-blue-200 text-sm font-bold mb-1">Total Items</div>
                                <div className="text-3xl font-black text-white">{totalCount}</div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl min-w-[140px]"
                            >
                                <div className="text-blue-200 text-sm font-bold mb-1">Page</div>
                                <div className="text-3xl font-black text-white">{page}<span className="text-lg opacity-40">/{totalPages}</span></div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Sub-Header / Search Bar */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 px-2">
                    <div className="w-full lg:max-w-2xl relative group">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Find any product across the entire database..."
                            value={searchQuery}
                            onChange={handleSearch}
                            className="block w-full pl-14 pr-6 py-5 bg-white border border-gray-100 text-gray-900 placeholder-gray-400 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold outline-none text-base"
                        />
                        {loading && (
                            <div className="absolute inset-y-0 right-6 flex items-center">
                                <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100/50 p-1.5 rounded-2xl flex gap-1 border border-gray-200/50">
                            {[
                                { id: 'list', icon: List, label: 'Table View' },
                                { id: 'grid', icon: Grid, label: 'Visual View' },
                            ].map((mode) => (
                                <button
                                    key={mode.id}
                                    onClick={() => setViewMode(mode.id as any)}
                                    className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-sm ${viewMode === mode.id ? 'bg-white shadow-lg text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    <mode.icon className="w-4 h-4" />
                                    {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <AnimatePresence mode="wait">
                    {loading && products.length === 0 ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-20 gap-4"
                        >
                            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" strokeWidth={2.5} />
                            <p className="text-gray-500 font-bold animate-pulse">Syncing catalog data...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key={viewMode}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full"
                        >
                            {products.length === 0 ? (
                                <div className="bg-white rounded-[2rem] border border-dashed border-gray-300 p-20 flex flex-col items-center text-center">
                                    <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6">
                                        <Search className="w-10 h-10 text-gray-300" />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-2">No matching products</h3>
                                    <p className="text-gray-500 font-medium">Try broadening your search criteria.</p>
                                </div>
                            ) : viewMode === 'list' ? (
                                <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-gray-50/50">
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400">ID</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400">Product Info</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400 text-center">Category</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400 text-right">Base Price</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400 text-right">Selling Price</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400 text-right">Profit</th>
                                                    <th className="px-8 py-6 text-xs uppercase tracking-widest font-black text-gray-400 text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {products.map((product) => (
                                                    <tr key={product._id} className="group hover:bg-gray-50/80 transition-all duration-300">
                                                        <td className="px-8 py-6">
                                                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-black">
                                                                #{product.id || 'N/A'}
                                                            </span>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-100 group-hover:border-indigo-100 transition-colors">
                                                                    {product.image ? (
                                                                        <img src={product.image} alt="" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/150')} />
                                                                    ) : (
                                                                        <div className="w-full h-full flex items-center justify-center">
                                                                            <Package className="w-5 h-5 text-gray-300" />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</span>
                                                                    <span className="text-[10px] text-gray-400 font-bold uppercase">{new Date(product.created_at).toLocaleDateString()}</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6 text-center">
                                                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase ring-1 ring-blue-100">
                                                                {product.category?.replace('_', ' ')}
                                                            </span>
                                                        </td>
                                                        <td className="px-8 py-6 text-right font-bold text-gray-600">
                                                            ₹{Number(product.price).toFixed(2)}
                                                        </td>
                                                        <td className="px-8 py-6 text-right font-black text-gray-900">
                                                            ₹{Number(product.selling_price).toFixed(2)}
                                                        </td>
                                                        <td className="px-8 py-6 text-right">
                                                            <div className="flex items-center justify-end gap-1 text-emerald-600 font-black">
                                                                <TrendingUp className="w-3 h-3" />
                                                                ₹{Number(product.profit).toFixed(2)}
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6 text-center">
                                                            <button className="p-2 hover:bg-white hover:shadow-md rounded-xl text-gray-400 hover:text-indigo-600 transition-all">
                                                                <ExternalLink className="w-5 h-5" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                    {products.map((product) => (
                                        <motion.div
                                            key={product._id}
                                            whileHover={{ y: -10 }}
                                            className="bg-white rounded-[2rem] p-4 shadow-xl shadow-gray-200/50 border border-gray-100 group"
                                        >
                                            <div className="relative aspect-square rounded-[1.5rem] bg-gray-50 overflow-hidden mb-5">
                                                {product.image ? (
                                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Box className="w-12 h-12 text-gray-200" />
                                                    </div>
                                                )}
                                                <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur rounded-lg shadow-sm text-[10px] font-black uppercase text-indigo-600">
                                                    #{product.id}
                                                </div>
                                            </div>
                                            <div className="px-2 space-y-4">
                                                <div>
                                                    <div className="text-[10px] font-black text-indigo-500 uppercase mb-1 tracking-wider">{product.category}</div>
                                                    <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight h-10">{product.name}</h3>
                                                </div>

                                                <div className="flex items-end justify-between pt-2 border-t border-gray-50">
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] font-bold text-gray-400 uppercase">Selling At</span>
                                                        <span className="text-2xl font-black text-gray-900">₹{Number(product.selling_price).toFixed(2)}</span>
                                                    </div>
                                                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1">
                                                        <TrendingUp className="w-3 h-3" />
                                                        +₹{product.profit}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Pagination Creative Controls */}
                {!loading && products.length > 0 && (
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-100">
                        <div className="text-gray-500 font-bold text-sm">
                            Showing <span className="text-gray-900">{(page - 1) * limit + 1}</span> to <span className="text-gray-900">{Math.min(page * limit, totalCount)}</span> of <span className="text-indigo-600">{totalCount}</span> items
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            <div className="flex gap-2 bg-gray-100/50 p-1.5 rounded-2xl border border-gray-200/50">
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    let pageNum = page;
                                    if (totalPages <= 5) pageNum = i + 1;
                                    else if (page <= 3) pageNum = i + 1;
                                    else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
                                    else pageNum = page - 2 + i;

                                    return (
                                        <button
                                            key={i}
                                            onClick={() => setPage(pageNum)}
                                            className={`w-12 h-12 rounded-xl text-sm font-black transition-all ${page === pageNum ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110' : 'text-gray-400 hover:text-gray-700 hover:bg-white'}`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="hidden lg:flex items-center gap-2 text-gray-400 font-bold text-xs">
                            <ShieldCheck className="w-4 h-4" />
                            Secure Catalog Access Verified
                        </div>
                    </div>
                )}
            </div>
        </Shell>
    );
}
