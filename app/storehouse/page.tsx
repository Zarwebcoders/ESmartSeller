'use client';

import { useState, useEffect } from 'react';
import Shell from '@/components/layout/Shell';
import { Search, Loader2, Package, Plus, Check } from 'lucide-react';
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

export default function StorehousePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [addingIds, setAddingIds] = useState<string[]>([]); // Track which products are being added

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/products');
            if (data.success) {
                setProducts(data.data);
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to load storehouse products');
        } finally {
            setLoading(false);
        }
    };

    const addToMyStore = async (product: Product) => {
        const productId = product.id || product._id;
        setAddingIds(prev => [...prev, String(productId)]);

        try {
            const { data } = await api.post('/products/add-to-store', {
                product_id: productId
            });

            if (data.success) {
                toast.success('Product added to your store!');
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to add product');
        } finally {
            setAddingIds(prev => prev.filter(id => id !== String(productId)));
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Shell>
            <div className="max-w-[1600px] mx-auto space-y-8 pb-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-black text-gray-900">Storehouse</h2>
                        <p className="text-gray-600 mt-2">Browse the global catalog and add products to your store.</p>
                    </div>
                </div>

                {/* Search */}
                <div className="relative max-w-xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search global products..."
                        value={searchQuery}
                        style={{
                            boxShadow: '0 0px 10px rgba(0, 0, 0, 0.5)',
                        }}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                        <p className="text-gray-500 font-bold">Loading catalog...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <motion.div
                                key={product._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    boxShadow: '0 0px 10px rgba(0, 0, 0, 0.5)',
                                }}
                                className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 hover:shadow-lg transition-all group"
                            >
                                <div className="relative aspect-square rounded-xl bg-gray-50 overflow-hidden mb-4">
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Package className="w-10 h-10 text-gray-300" />
                                        </div>
                                    )}
                                    <div className="absolute top-2 right-2">
                                        <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-gray-700 shadow-sm">
                                            ₹{Number(product.price).toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div>
                                        <div className="text-xs font-bold text-indigo-500 uppercase mb-1">{product.category}</div>
                                        <h3 className="font-bold text-gray-900 line-clamp-2 h-10 leading-snug">{product.name}</h3>
                                    </div>

                                    <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-gray-400 font-bold uppercase">Profit</span>
                                            <span className="text-emerald-600 font-black">+₹{product.profit}</span>
                                        </div>

                                        <button
                                            onClick={() => addToMyStore(product)}
                                            disabled={addingIds.includes(String(product.id || product._id))}
                                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            {addingIds.includes(String(product.id || product._id)) ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Plus className="w-4 h-4" />
                                            )}
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </Shell>
    );
}
