'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Edit, Trash2, Filter, ArrowUpDown } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import ProductStats from './components/ProductStats';
import ProductModal from './components/ProductModal';

export default function ProductsManagement() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filtered products based on search
    const filteredProducts = (products || []).filter((product: any) =>
        product.name?.toLowerCase().includes(search.toLowerCase()) ||
        product.brand?.toLowerCase().includes(search.toLowerCase()) ||
        product.category?.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/products?limit=1000');
            if (data.data) {
                setProducts(data.data);
            } else if (Array.isArray(data)) {
                setProducts(data);
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching products');
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleEditProduct = (product: any) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const { data } = await api.delete(`/products/${id}`);
            if (data.success) {
                toast.success('Product deleted successfully');
                fetchProducts();
            } else {
                toast.error(data.message || 'Failed to delete product');
            }
        } catch (error) {
            toast.error('Error deleting product');
        }
    };

    const handleModalSubmit = async (formData: any) => {
        setIsSubmitting(true);
        try {
            const url = editingProduct
                ? `/products/${editingProduct._id}`
                : '/products';

            const method = editingProduct ? 'put' : 'post';

            const { data } = await api[method](url, formData);

            if (data.success) {
                toast.success(editingProduct ? 'Product updated' : 'Product created');
                setIsModalOpen(false);
                fetchProducts();
            } else {
                toast.error(data.message || 'Operation failed');
            }
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    };

    const calculateProfit = (cost: number, selling: number) => {
        if (!cost || !selling) return 0;
        return Math.round(((selling - cost) / cost) * 100);
    };

    const containerVars = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVars = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8">
            <ProductStats totalProducts={products.length} onAddNew={handleAddProduct} />

            <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] border border-white/20 shadow-xl shadow-gray-200/50 overflow-hidden">
                {/* Header Toolbar */}
                <div className="p-6 border-b border-gray-400 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Inventory Management</h2>
                        <p className="text-gray-500 text-sm mt-1">Manage and track your store products</p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto bg-gray-50/50 p-1.5 rounded-2xl border border-gray-100">
                        <div className="relative group flex-1 md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-500/20 text-sm transition-all shadow-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-8 py-4 bg-gray-50/50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider items-center whitespace-nowrap">
                    <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-gray-700">
                        #
                    </div>
                    <div className="col-span-3 flex items-center gap-1 cursor-pointer hover:text-gray-700">
                        Name & Description
                    </div>
                    <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-gray-700">
                        Cost / Selling Price
                    </div>
                    <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-gray-700">
                        Profit %
                    </div>
                    <div className="col-span-1 flex items-center justify-center gap-1 cursor-pointer hover:text-gray-700">
                        Brand
                    </div>
                    <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-gray-700">
                        Category
                    </div>
                    <div className="col-span-2 flex justify-center gap-1 cursor-pointer hover:text-gray-700">
                        Main Image
                    </div>
                    <div className="col-span-1 text-right flex items-center justify-center gap-1 cursor-pointer hover:text-gray-700">
                        Edit
                    </div>
                </div>

                {/* Table Body */}
                <div className="max-h-[800px] overflow-y-auto custom-scrollbar">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4" />
                            <p className="text-gray-400 text-sm animate-pulse">Loading amazing products...</p>
                        </div>
                    ) : (
                        <motion.div
                            variants={containerVars}
                            initial="hidden"
                            animate="show"
                            className="divide-y divide-gray-50"
                        >
                            <AnimatePresence>
                                {filteredProducts.map((product: any, index: number) => (
                                    <motion.div
                                        key={product._id}
                                        variants={itemVars}
                                        layout
                                        className="group grid grid-cols-12 gap-4 px-8 py-5 items-center hover:bg-blue-50/30 transition-colors duration-200"
                                    >
                                        <div className="col-span-1 text-gray-400 font-mono text-xs items-center font-medium">{index + 1}</div>

                                        <div className="col-span-3 items-center">
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                                                    {product.name}
                                                </h3>
                                                <p className="text-gray-500 text-xs truncate mt-0.5 max-w-[200px]">
                                                    {product.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="col-span-2">
                                            <div className="flex flex-col gap-1 items-center">
                                                <div className="text-sm font-bold text-gray-900">₹{product.selling_price}</div>
                                                <div className="text-xs text-gray-400">Cost: ₹{product.price}</div>
                                            </div>
                                        </div>

                                        <div className="col-span-1">
                                            <span className="bg-emerald-200 justify-center items-center flex text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold border border-emerald-100">
                                                {calculateProfit(product.price, product.selling_price)}%
                                            </span>
                                        </div>

                                        <div className="col-span-1">
                                            <span className="text-sm justify-center items-center flex font-medium text-gray-700">
                                                {product.brand || '-'}
                                            </span>
                                        </div>

                                        <div className="col-span-1">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                                                {product.category || 'General'}
                                            </span>
                                        </div>

                                        <div className="col-span-2 justify-center items-center flex">
                                            <div className="w-16 h-12 rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm group-hover:scale-105 transition-transform">
                                                <img
                                                    src={product.image || 'https://placehold.co/100'}
                                                    alt=""
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        <div className="col-span-1 flex justify-center items-center gap-1">
                                            <button
                                                onClick={() => handleEditProduct(product)}
                                                className="p-2 bg-blue-50/50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-all shadow-sm"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProduct(product._id)}
                                                className="p-2 bg-red-50/50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-all shadow-sm"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}

                    {!loading && filteredProducts.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                <Search className="text-gray-300" size={32} />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                            <p className="text-gray-500 text-sm mt-1 max-w-xs">
                                Try adjusting your search query or add a new product to your inventory.
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <div>Showing <strong>{filteredProducts.length}</strong> products</div>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors shadow-sm">Previous</button>
                        <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors shadow-sm">Next</button>
                    </div>
                </div>
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleModalSubmit}
                initialData={editingProduct}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
