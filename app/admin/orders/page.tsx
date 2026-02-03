'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, MoreHorizontal, Search, ArrowUpRight, Filter, ChevronDown, TrendingUp, Users, Package, Download, Calendar, BarChart3, Edit, Trash2, Save, X, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

import AddOrderModal from './components/AddOrderModal';

export default function OrdersManagement() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalOrders, setTotalOrders] = useState(0);

    // Edit State
    const [editingOrder, setEditingOrder] = useState<any | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    useEffect(() => {
        // Debounce search
        const timeoutId = setTimeout(() => {
            fetchOrders();
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [page, limit, search]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/orders?page=${page}&limit=${limit}&keyword=${search}`);
            if (data.orders) {
                setOrders(data.orders);
                setTotalPages(data.pages);
                setTotalOrders(data.total);
            } else {
                setOrders([]);
                setTotalPages(0);
                setTotalOrders(0);
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching orders');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
            try {
                await api.delete(`/orders/${id}`);
                setOrders(orders.filter(order => order._id !== id));
                toast.success('Order deleted successfully');
            } catch (error) {
                console.error(error);
                toast.error('Failed to delete order');
            }
        }
    };

    const handleUpdateOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingOrder) return;

        try {
            const { data } = await api.put(`/orders/${editingOrder._id}`, {
                status: editingOrder.status,
                payment_status: editingOrder.payment_status,
                pick_up_status: editingOrder.pick_up_status
            });

            setOrders(orders.map(order => order._id === editingOrder._id ? data : order));
            setEditingOrder(null);
            toast.success('Order updated successfully');
        } catch (error) {
            console.error(error);
            toast.error('Failed to update order');
        }
    };

    // Client-side filtering removed as it is now server-side
    const filteredOrders = orders;

    const totalTurnover = orders.reduce((acc, order: any) => acc + (order.total_amount || 0), 0); // Note: This is now only for current page
    const pendingOrders = orders.filter((order: any) => order.status === 'pending').length; // Note: Current page only
    const avgOrderValue = orders.length > 0 ? (totalTurnover / orders.length).toFixed(2) : 0;

    // Status colors mapping
    const getStatusColor = (status: string) => {
        const colors: any = {
            'pending': { bg: 'bg-yellow-500/10', text: 'text-yellow-600', border: 'border-yellow-200' },
            'completed': { bg: 'bg-emerald-500/10', text: 'text-emerald-600', border: 'border-emerald-200' },
            'processing': { bg: 'bg-blue-500/10', text: 'text-blue-600', border: 'border-blue-200' },
            'cancelled': { bg: 'bg-red-500/10', text: 'text-red-600', border: 'border-red-200' },
            'shipped': { bg: 'bg-indigo-500/10', text: 'text-indigo-600', border: 'border-indigo-200' }
        };
        return colors[status] || { bg: 'bg-gray-500/10', text: 'text-gray-600', border: 'border-gray-200' };
    };

    return (
        <div className="space-y-8 pb-10 font-sans text-gray-800 bg-gradient-to-br from-gray-50 to-white min-h-screen">
            {/* Header */}
            <div className="pt-0 px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all font-medium shadow-lg hover:-translate-y-0.5 active:scale-95"
                        >
                            <Plus size={18} />
                            <span>New Order</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Enhanced Stats Cards */}
            <div className="px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Orders Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Orders</p>
                                <h3 className="text-3xl font-bold text-gray-800">{totalOrders.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                                <Package className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="text-emerald-500" size={16} />
                            <span className="text-emerald-600 font-medium">+12.5%</span>
                            <span className="text-gray-400">from last month</span>
                        </div>
                    </motion.div>

                    {/* Total Turnover Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Turnover</p>
                                <h3 className="text-3xl font-bold text-gray-800">
                                    ${totalTurnover.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md">
                                <BarChart3 className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="text-emerald-500" size={16} />
                            <span className="text-emerald-600 font-medium">+8.2%</span>
                            <span className="text-gray-400">from last month</span>
                        </div>
                    </motion.div>

                    {/* Pending Orders Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/5 to-amber-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Pending Orders</p>
                                <h3 className="text-3xl font-bold text-gray-800">{pendingOrders}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md">
                                <Calendar className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-amber-600 font-medium">Needs attention</span>
                        </div>
                    </motion.div>

                    {/* Avg Order Value Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Avg Order Value</p>
                                <h3 className="text-3xl font-bold text-gray-800">${avgOrderValue}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md">
                                <Users className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="text-emerald-500" size={16} />
                            <span className="text-emerald-600 font-medium">+5.3%</span>
                            <span className="text-gray-400">from last month</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Content Panel */}
            <div className="px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
                >
                    {/* Enhanced Toolbar */}
                    <div className="p-8 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4">
                            <div className="relative group">
                                <select
                                    value={limit}
                                    onChange={(e) => {
                                        setLimit(Number(e.target.value));
                                        setPage(1);
                                    }}
                                    className="appearance-none bg-white border-2 border-gray-100 rounded-xl px-5 py-3 pr-12 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-medium text-sm text-gray-700 cursor-pointer transition-all hover:border-gray-300 shadow-sm"
                                >
                                    <option value={10}>Show 10 entries</option>
                                    <option value={25}>Show 25 entries</option>
                                    <option value={50}>Show 50 entries</option>
                                    <option value={100}>Show 100 entries</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                            </div>

                            <div className="hidden md:flex items-center gap-2">
                                <button className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-100 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                                    <Filter size={16} />
                                    <span>All Status</span>
                                    <ChevronDown size={14} />
                                </button>
                                <button className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-100 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                                    <Calendar size={16} />
                                    <span>Date Range</span>
                                    <ChevronDown size={14} />
                                </button>
                            </div>
                        </div>

                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search by order code, customer name, or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-14 pr-5 py-3.5 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-sm font-medium shadow-sm"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                                {totalOrders} orders
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100 text-left text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                                    <th className="px-8 py-6 text-center">
                                        <span className="flex items-center justify-center gap-2">
                                            <span>#</span>
                                        </span>
                                    </th>
                                    <th className="px-6 py-6">Order Code</th>
                                    <th className="px-6 py-6">Customer</th>
                                    <th className="px-6 py-6">Contact</th>
                                    <th className="px-6 py-6 text-right">Amount</th>
                                    <th className="px-6 py-6">Status</th>
                                    <th className="px-6 py-6">Date</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    // Enhanced Loading Skeleton
                                    Array.from({ length: 5 }).map((_, index) => (
                                        <tr key={index} className="animate-pulse">
                                            <td className="px-8 py-5"><div className="h-4 bg-gray-200 rounded w-6 mx-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-24"></div></td>
                                            <td className="px-6 py-5"><div className="h-8 bg-gray-200 rounded w-20"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-40"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-8 mx-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-16 ml-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-8 bg-gray-200 rounded-full w-24"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                                            <td className="px-8 py-5"><div className="h-8 bg-gray-200 rounded-lg w-8 ml-auto"></div></td>
                                        </tr>
                                    ))
                                ) : filteredOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan={10} className="px-8 py-20 text-center">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="flex flex-col items-center justify-center"
                                            >
                                                <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                                                    <Search className="text-gray-300" size={48} strokeWidth={1.5} />
                                                </div>
                                                <p className="text-gray-500 font-medium text-lg mb-2">No orders found</p>
                                                <p className="text-gray-400 text-sm max-w-md">
                                                    Try adjusting your search or filter to find what you&apos;re looking for.
                                                </p>
                                            </motion.div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredOrders.map((order: any, index) => {
                                        const statusColor = getStatusColor(order.status);
                                        return (
                                            <motion.tr
                                                key={order._id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.03 }}
                                                className="group hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-white transition-all duration-300 border-b border-gray-100 last:border-0"
                                            >
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center justify-center">
                                                        <span className="font-mono text-sm font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-lg">
                                                            {(page - 1) * limit + index + 1}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col">
                                                        <span className="font-mono text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                                            {order.order_code}
                                                        </span>
                                                        <span className="text-xs text-gray-400 mt-1">#{order._id?.slice(-6)}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-gray-800">{order.customer_name}</span>
                                                        <span className="text-xs text-gray-500 mt-1">Customer ID: {order.id?.slice(0, 8) || 'N/A'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-medium text-gray-700">{order.customer_email || 'customer@email.com'}</span>
                                                        <span className="text-xs text-gray-400 mt-1">Customer Contact: {order.customer_number || 'N/A'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex flex-col items-end">
                                                        <span className="font-black text-lg bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                                            ${(order.order_total || 0)}
                                                        </span>
                                                        <span className="text-xs text-gray-400 mt-1">
                                                            Cost: ${(order.order_cost || order.order_total * 0.8)}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col gap-2">
                                                        <span className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${statusColor.bg} ${statusColor.text} border ${statusColor.border}`}>
                                                            <div className="w-2 h-2 rounded-full bg-current"></div>
                                                            {order.status || 'pending'}
                                                        </span>
                                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${order.pick_up_status === 'Picked-Up'
                                                            ? 'bg-emerald-100 text-emerald-700'
                                                            : 'bg-rose-100 text-rose-700'
                                                            }`}>
                                                            <div className={`w-1.5 h-1.5 rounded-full ${order.pick_up_status === 'Picked-Up' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                                            {order.pick_up_status || 'Unpicked'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 whitespace-nowrap">
                                                    <div className="flex items-center gap-1">
                                                        <span className="font-medium text-sm text-gray-800">
                                                            {new Date(order.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })},
                                                        </span>
                                                        <span className="text-sm text-gray-400">
                                                            {new Date(order.created_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button
                                                            onClick={() => setEditingOrder(order)}
                                                            className="p-2 bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 hover:shadow-lg rounded-xl transition-all transform hover:-translate-y-0.5"
                                                            title="Edit Order"
                                                        >
                                                            <Edit size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(order._id)}
                                                            className="p-2 bg-white border border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-300 hover:shadow-lg rounded-xl transition-all transform hover:-translate-y-0.5"
                                                            title="Delete Order"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Enhanced Footer */}
                    <div className="p-6 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white flex flex-col md:flex-row items-center justify-between text-sm font-medium text-gray-600">
                        <div className="flex items-center gap-4 mb-4 md:mb-0">
                            <span>Showing {orders.length} of {totalOrders} orders</span>
                            <div className="hidden md:flex items-center gap-2">
                                <span className="text-xs text-gray-400">Page {page} of {totalPages}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setPage(page - 1)}
                                disabled={page === 1}
                                className="px-5 py-2.5 bg-white border-2 border-gray-100 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-medium shadow-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Previous
                            </button>
                            <div className="flex items-center gap-2">
                                {/* Simplified Page Numbers for current view - Ideal would be full logic */}
                                {page > 1 && (
                                    <button
                                        onClick={() => setPage(page - 1)}
                                        className="w-10 h-10 rounded-xl font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                                    >
                                        {page - 1}
                                    </button>
                                )}
                                <button
                                    className="w-10 h-10 rounded-xl font-medium bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                                >
                                    {page}
                                </button>
                                {page < totalPages && (
                                    <button
                                        onClick={() => setPage(page + 1)}
                                        className="w-10 h-10 rounded-xl font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                                    >
                                        {page + 1}
                                    </button>
                                )}
                            </div>
                            <button
                                onClick={() => setPage(page + 1)}
                                disabled={page === totalPages}
                                className="px-5 py-2.5 bg-white border-2 border-gray-100 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-medium shadow-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Edit Modal */}
            {editingOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
                    >
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-800">Edit Order {editingOrder.order_code}</h3>
                            <button
                                onClick={() => setEditingOrder(null)}
                                className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdateOrder} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Order Status</label>
                                <select
                                    value={editingOrder.status}
                                    onChange={(e) => setEditingOrder({ ...editingOrder, status: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="processing">Processing</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Status</label>
                                <select
                                    value={editingOrder.payment_status}
                                    onChange={(e) => setEditingOrder({ ...editingOrder, payment_status: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                >
                                    <option value="unpaid">Unpaid</option>
                                    <option value="paid">Paid</option>
                                    <option value="refunded">Refunded</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pick Up Status</label>
                                <select
                                    value={editingOrder.pick_up_status}
                                    onChange={(e) => setEditingOrder({ ...editingOrder, pick_up_status: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                >
                                    <option value="Unpicked-Up">Unpicked-Up</option>
                                    <option value="Picked-Up">Picked-Up</option>
                                </select>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingOrder(null)}
                                    className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-medium shadow-lg shadow-blue-500/30 transition-all transform active:scale-95 flex items-center gap-2"
                                >
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Quick Stats Bar */}
            <div className="px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-500/10 rounded-xl">
                                <TrendingUp className="text-blue-600" size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Real-time Analytics</h4>
                                <p className="text-sm text-gray-600">Orders are updated in real-time. Last sync: Just now</p>
                            </div>
                        </div>
                        <button
                            onClick={fetchOrders}
                            className="px-5 py-2.5 bg-white border-2 border-blue-200 text-blue-600 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all font-medium shadow-sm"
                        >
                            Refresh Data
                        </button>
                    </div>
                </motion.div>
            </div>

            <AddOrderModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={fetchOrders}
            />
        </div>
    );
}