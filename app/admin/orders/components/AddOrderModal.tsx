'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, User, Mail, Phone, MapPin, CreditCard, Save } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

interface AddOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: () => void;
}

export default function AddOrderModal({ isOpen, onClose, onAdd }: AddOrderModalProps) {
    const [mounted, setMounted] = useState(false);
    const [sellers, setSellers] = useState<any[]>([]);
    const [loadingSellers, setLoadingSellers] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        seller_id: '',
        customer_name: '',
        customer_email: '',
        customer_number: '',
        customer_address: '',
        payment_method: '',
        total_price: '',
    });

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            fetchSellers();
        }
    }, [isOpen]);

    const fetchSellers = async () => {
        try {
            setLoadingSellers(true);
            const { data } = await api.get('/sellers');
            setSellers(data.sellers || []);
        } catch (error) {
            console.error('Error fetching sellers:', error);
            toast.error('Failed to load sellers');
        } finally {
            setLoadingSellers(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.seller_id) {
            toast.error('Please select a seller');
            return;
        }

        try {
            setIsSubmitting(true);

            // Note: The backend addOrderItems expect specific structure
            // Making it compatible with the user's manual entry
            const orderData = {
                seller_id: formData.seller_id,
                customer_name: formData.customer_name,
                customer_email: formData.customer_email,
                customer_phone: formData.customer_number,
                shippingAddress: formData.customer_address,
                paymentMethod: formData.payment_method,
                totalPrice: parseFloat(formData.total_price),
                orderItems: [] // Manual admin orders might not have specific items in this simplified view
            };

            await api.post('/orders', orderData);
            toast.success('Order created successfully!');
            onAdd();
            onClose();
            setFormData({
                seller_id: '',
                customer_name: '',
                customer_email: '',
                customer_number: '',
                customer_address: '',
                payment_method: '',
                total_price: '',
            });
        } catch (error: any) {
            console.error('Error creating order:', error);
            toast.error(error.response?.data?.message || 'Failed to create order');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[8px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[92vh] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] flex flex-col relative"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-10">
                            <div>
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                    <div className="p-2 bg-blue-500 rounded-2xl">
                                        <ShoppingBag size={24} className="text-white" />
                                    </div>
                                    New Order
                                </h2>
                                <p className="text-gray-500 font-bold text-sm mt-1 ml-11">Manually create a new customer order</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-3 hover:bg-gray-100 rounded-2xl transition-all border border-transparent hover:border-gray-200 text-gray-400 hover:text-gray-900 group"
                            >
                                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                            <style jsx>{`
                                .scrollbar-hide::-webkit-scrollbar {
                                    display: none;
                                }
                                .scrollbar-hide {
                                    -ms-overflow-style: none;
                                    scrollbar-width: none;
                                }
                            `}</style>

                            {/* Section: Seller Info */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                    <User size={14} className="text-blue-500" />
                                    Seller Details
                                </h3>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Seller Name</label>
                                    <div className="relative group">
                                        <select
                                            name="seller_id"
                                            value={formData.seller_id}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 appearance-none shadow-sm"
                                        >
                                            <option value="">Select Seller</option>
                                            {sellers.map((seller: any) => (
                                                <option key={seller._id} value={seller._id}>
                                                    {seller.name} ({seller.shop_name || 'No Shop Name'})
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                    {loadingSellers && <p className="text-[10px] text-blue-500 font-bold ml-1">Fetching sellers...</p>}
                                </div>
                            </div>

                            {/* Section: Customer Info */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                    <MapPin size={14} className="text-emerald-500" />
                                    Customer Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Customer Name *</label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                name="customer_name"
                                                value={formData.customer_name}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 shadow-sm"
                                                placeholder="John Doe"
                                            />
                                            <User className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Customer Email *</label>
                                        <div className="relative group">
                                            <input
                                                type="email"
                                                name="customer_email"
                                                value={formData.customer_email}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 shadow-sm"
                                                placeholder="john@example.com"
                                            />
                                            <Mail className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Customer Number *</label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                name="customer_number"
                                                value={formData.customer_number}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 shadow-sm"
                                                placeholder="+1 234 567 890"
                                            />
                                            <Phone className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                        </div>
                                    </div>
                                    <div className="space-y-1 flex flex-col">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Customer Address *</label>
                                        <div className="relative group flex-1">
                                            <textarea
                                                name="customer_address"
                                                value={formData.customer_address}
                                                onChange={handleChange}
                                                required
                                                rows={1}
                                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 shadow-sm resize-none"
                                                placeholder="123 Street, City, Country"
                                            />
                                            <MapPin className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section: Payment Info */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                                    <CreditCard size={14} className="text-purple-500" />
                                    Payment Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Payment Method</label>
                                        <div className="relative group">
                                            <select
                                                name="payment_method"
                                                value={formData.payment_method}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-purple-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 appearance-none shadow-sm"
                                            >
                                                <option value="">Select Payment Method</option>
                                                <option value="Card">Card</option>
                                                <option value="Cash On Delivery">Cash On Delivery</option>
                                                <option value="Wallet">Wallet</option>
                                            </select>
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-purple-500 transition-colors">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Total Price</label>
                                        <div className="relative group">
                                            <input
                                                type="number"
                                                step="0.01"
                                                name="total_price"
                                                value={formData.total_price}
                                                onChange={handleChange}
                                                required
                                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-transparent focus:border-purple-500 focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800 shadow-sm"
                                                placeholder="0.00"
                                            />
                                            <div className="absolute left-4 top-4 text-gray-400 font-bold group-focus-within:text-purple-500 transition-colors">$</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <div className="pt-8">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-black rounded-3xl shadow-[0_20px_40px_-12px_rgba(59,130,246,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(59,130,246,0.4)] transition-all flex items-center justify-center gap-3 disabled:opacity-70 group"
                                >
                                    {isSubmitting ? (
                                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Save size={24} className="group-hover:-translate-y-1 group-hover:scale-110 transition-all" />
                                            <span className="text-lg">Add Order</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
