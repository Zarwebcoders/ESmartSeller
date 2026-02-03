'use client';

import { useState, useEffect, useCallback } from 'react';
import Shell from '@/components/layout/Shell';
import { ShoppingCart, Search, MoreHorizontal, Eye, CheckCircle, Clock, XCircle, Download, DollarSign, TrendingUp, Calendar, Loader2, ChevronLeft, ChevronRight, Package, Box } from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';
import OrderDetailsModal from './components/OrderDetailsModal';

export default function OrdersPage() {
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<any>(null);

    // Modal State
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
    const [isAppModalOpen, setAppModalOpen] = useState(false);

    // Pagination state
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/orders/myorders', {
                params: {
                    page,
                    limit,
                    keyword: searchQuery || undefined,
                    status: statusFilter === 'all' ? undefined : statusFilter
                }
            });

            if (data.success) {
                setOrders(data.orders);
                setTotalPages(data.totalPages);
                setTotalCount(data.totalCount);
                setStats(data.stats);
            }
        } catch (error: any) {
            console.error(error);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    }, [page, limit, searchQuery, statusFilter]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchOrders();
        }, 400); // Debounce
        return () => clearTimeout(timer);
    }, [fetchOrders]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setPage(1);
    };

    const handleStatusChange = (status: string) => {
        setStatusFilter(status);
        setPage(1);
    };

    // Calculate totals based on real data from backend stats
    const totalTurnover = stats?.totalTurnover || 0;
    const totalProfit = totalTurnover * 0.23;

    return (
        <Shell>
            <div className="space-y-8 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
                            Orders
                            <span className="text-primary-500">.</span>
                        </h2>
                        <p className="text-gray-500 font-medium text-lg">Track and manage customer orders</p>
                    </div>
                </div>

                {/* Main Stats Row - Turnover & Profit */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Total Turnover Card */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none" />

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-indigo-200 font-bold text-sm uppercase tracking-wider mb-1">Total Turnover</p>
                                <h3 className="text-4xl font-black mb-4">${totalTurnover.toLocaleString()}</h3>
                                <div className="flex items-center gap-2 text-indigo-100 text-sm bg-indigo-500/30 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
                                    <TrendingUp className="w-4 h-4" />
                                    <span>+0% from last month</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-inner">
                                <DollarSign className="w-8 h-8 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Total Profit Card */}
                    <div className="relative overflow-hidden bg-white rounded-3xl p-8 border border-gray-100 shadow-xl group hover:border-emerald-100 transition-colors">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-1">Estimated Profit</p>
                                <h3 className="text-4xl font-black text-gray-900 mb-4">${totalProfit.toLocaleString('en-US', { maximumFractionDigits: 0 })}</h3>
                                <div className="flex items-center gap-2 text-emerald-700 text-sm bg-emerald-50 w-fit px-3 py-1 rounded-full">
                                    <TrendingUp className="w-4 h-4" />
                                    <span>~23% margin</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100">
                                <div className="text-2xl">💰</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'All Orders', count: stats?.counts.all || 0, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', val: 'all' },
                        { label: 'Pending', count: stats?.counts.pending || 0, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', val: 'pending' },
                        { label: 'Completed', count: stats?.counts.completed || 0, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', val: 'completed' },
                        { label: 'Cancelled', count: stats?.counts.cancelled || 0, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', val: 'cancelled' },
                    ].map((stat, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleStatusChange(stat.val)}
                            className={`bg-white rounded-2xl p-6 border ${stat.border} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group cursor-pointer ${statusFilter === stat.val ? 'ring-2 ring-primary-500' : ''}`}
                        >
                            <div>
                                <p className="text-gray-500 font-bold text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                                <p className="text-3xl font-black text-gray-900">{stat.count}</p>
                            </div>
                            <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filter & Search Bar */}
                <div className="bg-white rounded-2xl p-2 pr-3 shadow-lg border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-4 z-20">
                    {/* Search Input */}
                    <div className="relative w-full md:max-w-md group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by Order ID, Customer..."
                            value={searchQuery}
                            onChange={handleSearch}
                            className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent text-gray-900 placeholder-gray-500 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        {['all', 'pending', 'processing', 'completed', 'cancelled'].map((status) => (
                            <button
                                key={status}
                                onClick={() => handleStatusChange(status)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all whitespace-nowrap ${statusFilter === status
                                    ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20 scale-105'
                                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Orders Table */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100">
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Customer</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider text-center">No. of Products</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Total</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Payment</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading && orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <Loader2 className="w-10 h-10 animate-spin text-primary-600" />
                                                <p className="text-gray-500 font-bold">Loading orders...</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-10 text-center text-gray-500 font-bold">
                                            No orders found matching your search.
                                        </td>
                                    </tr>
                                ) : orders.map((order) => (
                                    <tr key={order._id || order.id} className="hover:bg-blue-50/30 transition-colors group cursor-pointer">
                                        <td className="px-8 py-5">
                                            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">#{order.order_code}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-xs font-bold text-gray-600">
                                                    {(order.customer_name || 'U').charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{order.customer_name}</p>
                                                    <p className="text-xs text-gray-500 font-medium">{order.customer_email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm">
                                                <Calendar className="w-4 h-4 text-gray-400" />
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-center">
                                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100 font-bold text-gray-700 text-sm">
                                                <Box className="w-4 h-4 text-indigo-500" />
                                                {order.total_products || 0}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="font-black text-gray-900">${(Number(order.order_total) || 0).toLocaleString()}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold capitalize border ${order.status === 'completed' || order.status === 'delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                order.status === 'processing' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                    order.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                        'bg-gray-50 text-gray-700 border-gray-100'
                                                }`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'completed' || order.status === 'delivered' ? 'bg-emerald-500 animate-pulse' :
                                                    order.status === 'processing' ? 'bg-amber-500' :
                                                        order.status === 'cancelled' ? 'bg-rose-500' : 'bg-gray-500'
                                                    }`} />
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`flex items-center gap-1.5 text-xs font-bold ${order.payment_status === 'paid' ? 'text-emerald-600' : 'text-amber-600'
                                                }`}>
                                                {order.payment_status === 'paid' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                                {(order.payment_status || 'unpaid').toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2 transition-all">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedOrderId(order._id || order.id);
                                                        setAppModalOpen(true);
                                                    }}
                                                    className="p-2 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-md transition-all"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 hover:border-gray-300 hover:shadow-md transition-all">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Reverted Pagination Controls */}
                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm font-bold text-gray-500">
                            Showing <span className="text-gray-900">{(page - 1) * limit + 1}</span> to <span className="text-gray-900">{Math.min(page * limit, totalCount)}</span> of <span className="text-gray-900">{totalCount}</span> orders
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-all shadow-sm"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    let pageNum = 1;
                                    if (totalPages <= 5) pageNum = i + 1;
                                    else if (page <= 3) pageNum = i + 1;
                                    else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
                                    else pageNum = page - 2 + i;

                                    return (
                                        <button
                                            key={i}
                                            onClick={() => setPage(pageNum)}
                                            className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${page === pageNum ? 'bg-gray-900 text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                            </div>
                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-all shadow-sm"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <OrderDetailsModal
                isOpen={isAppModalOpen}
                onClose={() => setAppModalOpen(false)}
                orderId={selectedOrderId}
            />
        </Shell >
    );
}
