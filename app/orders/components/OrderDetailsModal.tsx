'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, MapPin, CreditCard, Box, Calendar, DollarSign, Package, Mail, Phone, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';

interface OrderDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    orderId: string | null;
}

export default function OrderDetailsModal({ isOpen, onClose, orderId }: OrderDetailsModalProps) {
    const [mounted, setMounted] = useState(false);
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [payLoading, setPayLoading] = useState(false);
    const [transPassword, setTransPassword] = useState('');

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isOpen && orderId) {
            fetchOrderDetails(orderId);
        } else {
            setOrder(null);
        }
    }, [isOpen, orderId]);

    const fetchOrderDetails = async (id: string) => {
        try {
            setLoading(true);
            const { data } = await api.get(`/orders/${id}`);
            setOrder(data);
        } catch (error) {
            console.error('Error fetching order details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePayStorehouse = async () => {
        if (!order) return;
        if (!transPassword) {
            toast.error('Please enter transaction password');
            return;
        }

        try {
            setPayLoading(true);
            await api.put(`/orders/${order._id || order.id}/pay-storehouse`, {
                trans_password: transPassword
            });
            toast.success('Paid to storehouse successfully! Order marked as Picked Up.');
            fetchOrderDetails(order._id || order.id); // Refresh data
            setTransPassword('');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Payment failed');
        } finally {
            setPayLoading(false);
        }
    };

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[8px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] flex flex-col relative"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-10">
                            <div>
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                    Order Details
                                    {order && (
                                        <span className="text-xl px-3 py-1 bg-gray-100 text-gray-600 rounded-lg font-bold">
                                            #{order.order_code}
                                        </span>
                                    )}
                                </h2>
                                {order && <p className="text-gray-500 font-bold text-sm mt-1 ml-1">{new Date(order.createdAt).toLocaleString()}</p>}
                            </div>
                            <button
                                onClick={onClose}
                                className="p-3 hover:bg-gray-100 rounded-2xl transition-all border border-transparent hover:border-gray-200 text-gray-400 hover:text-gray-900 group"
                            >
                                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                            <style jsx>{`
                                .scrollbar-hide::-webkit-scrollbar {
                                    display: none;
                                }
                                .scrollbar-hide {
                                    -ms-overflow-style: none;
                                    scrollbar-width: none;
                                }
                            `}</style>

                            {loading ? (
                                <div className="flex flex-col items-center justify-center h-64 gap-4">
                                    <Loader2 className="w-10 h-10 animate-spin text-primary-500" />
                                    <p className="font-bold text-gray-400">Loading order details...</p>
                                </div>
                            ) : order ? (
                                <div className="space-y-8">
                                    {/* Top Row: Customer & Payment Info */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Customer Details */}
                                        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 space-y-4">
                                            <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                                <User size={16} className="text-blue-500" /> Customer Details
                                            </h3>
                                            <div className="space-y-3">
                                                <div>
                                                    <p className="text-lg font-black text-gray-900">{order.customer_name}</p>
                                                    <div className="flex items-center gap-2 text-gray-500 font-medium text-sm mt-0.5">
                                                        <Mail size={14} /> {order.customer_email || 'No Email'}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-500 font-medium text-sm mt-0.5">
                                                        <Phone size={14} /> {order.customer_phone || 'No Phone'}
                                                    </div>
                                                </div>
                                                <div className="pt-3 border-t border-gray-200">
                                                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">Shipping Address</p>
                                                    <div className="flex items-start gap-2 text-gray-700 font-bold">
                                                        <MapPin size={16} className="mt-0.5 shrink-0 text-gray-400" />
                                                        {order.customer_address}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Payment & Order Status */}
                                        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 space-y-4">
                                            <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                                <CreditCard size={16} className="text-emerald-500" /> Payment Info
                                            </h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 uppercase">Total Amount</p>
                                                    <p className="text-2xl font-black text-gray-900">${parseFloat(order.order_total).toLocaleString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 uppercase">Payment Method</p>
                                                    <p className="text-lg font-bold text-gray-800 capitalize">{order.payment_method || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 uppercase">Payment Status</p>
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold capitalize mt-1 ${order.payment_status?.toLowerCase() === 'paid'
                                                        ? 'bg-emerald-100 text-emerald-700'
                                                        : 'bg-rose-100 text-rose-700'
                                                        }`}>
                                                        {order.payment_status || 'Unpaid'}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 uppercase">Order Status</p>
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold capitalize mt-1 ${order.status === 'completed' || order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                                                        order.status === 'processing' ? 'bg-amber-100 text-amber-700' :
                                                            order.status === 'cancelled' ? 'bg-rose-100 text-rose-700' :
                                                                'bg-gray-200 text-gray-700'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Storehouse Status (New) */}
                                    <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 space-y-4">
                                        <h3 className="text-sm font-black text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                                            <Package size={16} className="text-indigo-500" /> Storehouse Status
                                        </h3>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold text-gray-500 uppercase">Cost Price</span>
                                                <span className="text-xl font-black text-gray-900">
                                                    ${(order.cost_amount || 0).toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold text-gray-500 uppercase">Pickup Status</span>
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold capitalize ${order.pick_up_status === 'Picked Up'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {order.pick_up_status || 'Unpicked-Up'}
                                                </span>
                                            </div>

                                            {order.pick_up_status !== 'Picked Up' && (
                                                <div className="space-y-3 pt-2">
                                                    <input
                                                        type="password"
                                                        value={transPassword}
                                                        onChange={(e) => setTransPassword(e.target.value)}
                                                        placeholder="Transaction Password"
                                                        className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-xl text-sm font-bold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                                                    />
                                                    <button
                                                        onClick={handlePayStorehouse}
                                                        disabled={payLoading || !transPassword}
                                                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                                                    >
                                                        {payLoading ? <Loader2 className="animate-spin w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                                                        Pay to Storehouse
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Products Table */}
                                    <div>
                                        <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                                            <Box className="text-indigo-500" /> Products
                                        </h3>
                                        <div className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100">
                                            <table className="w-full text-left">
                                                <thead className="bg-gray-100/50 border-b border-gray-200">
                                                    <tr>
                                                        <th className="px-6 py-4 text-xs font-black text-gray-500 uppercase">Product</th>
                                                        <th className="px-6 py-4 text-xs font-black text-gray-500 uppercase text-center">Unit Price</th>
                                                        <th className="px-6 py-4 text-xs font-black text-gray-500 uppercase text-center">Qty</th>
                                                        <th className="px-6 py-4 text-xs font-black text-gray-500 uppercase text-right">Subtotal</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    {order.orderItems && order.orderItems.length > 0 ? (
                                                        order.orderItems.map((item: any, idx: number) => (
                                                            <tr key={idx} className="hover:bg-white transition-colors">
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-4">
                                                                        <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 p-1 shrink-0 overflow-hidden">
                                                                            {item.product?.image ? (
                                                                                <img
                                                                                    src={item.product.image}
                                                                                    alt={item.product.name}
                                                                                    className="w-full h-full object-cover rounded-lg"
                                                                                />
                                                                            ) : (
                                                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center rounded-lg">
                                                                                    <Package size={20} className="text-gray-300" />
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <p className="font-bold text-gray-900 line-clamp-2 max-w-[250px]">
                                                                            {item.product?.name || 'Unknown Product'}
                                                                        </p>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 text-center font-medium text-gray-600">
                                                                    ${item.price?.toLocaleString()}
                                                                </td>
                                                                <td className="px-6 py-4 text-center font-bold text-gray-900">
                                                                    x{item.quantity}
                                                                </td>
                                                                <td className="px-6 py-4 text-right font-black text-gray-900">
                                                                    ${(item.price * item.quantity).toLocaleString()}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={4} className="px-6 py-8 text-center text-gray-400 font-bold italic">
                                                                No specific items recorded for this order.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                                <tfoot className="bg-indigo-50/50 border-t border-indigo-100">
                                                    <tr>
                                                        <td colSpan={3} className="px-6 py-4 text-right font-black text-indigo-900 text-sm uppercase tracking-wide">
                                                            Total
                                                        </td>
                                                        <td className="px-6 py-4 text-right font-black text-2xl text-indigo-600">
                                                            ${parseFloat(order.order_total).toLocaleString()}
                                                        </td>
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-20 text-gray-400 font-bold">
                                    Failed to load order data.
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
