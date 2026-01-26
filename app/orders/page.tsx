'use client';

import { useState } from 'react';
import Shell from '@/components/layout/Shell';
import { mockOrders } from '@/lib/mockData';
import { ShoppingCart, Search, Filter, MoreHorizontal, Eye, Truck, CheckCircle, Clock, XCircle, Download, DollarSign, TrendingUp, Calendar } from 'lucide-react';

export default function OrdersPage() {
    const [statusFilter, setStatusFilter] = useState('all');

    // Calculate totals for the new cards
    const totalTurnover = mockOrders.reduce((acc, order) => acc + order.totalAmount, 0);
    const totalProfit = totalTurnover * 0.23; // Mock 23% profit margin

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
                    <div className="flex items-center gap-3">
                        <button className="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm flex items-center gap-2">
                            <Download className="w-5 h-5 text-gray-500" />
                            Export Orders
                        </button>
                        <button className="group relative overflow-hidden bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300">
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <span className="relative flex items-center gap-2">
                                <ShoppingCart className="w-5 h-5 bg-white/20 rounded-md p-0.5" />
                                Create Order
                            </span>
                        </button>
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
                                    <span>+12.5% from last month</span>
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
                                <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-1">Total Profit</p>
                                <h3 className="text-4xl font-black text-gray-900 mb-4">${totalProfit.toLocaleString('en-US', { maximumFractionDigits: 0 })}</h3>
                                <div className="flex items-center gap-2 text-emerald-700 text-sm bg-emerald-50 w-fit px-3 py-1 rounded-full">
                                    <TrendingUp className="w-4 h-4" />
                                    <span>+8.2% margin growth</span>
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
                        { label: 'All Orders', count: 1254, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
                        { label: 'Pending', count: 42, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
                        { label: 'Completed', count: 1180, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
                        { label: 'Cancelled', count: 32, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
                    ].map((stat, idx) => (
                        <div key={idx} className={`bg-white rounded-2xl p-6 border ${stat.border} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group cursor-pointer`}>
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
                    <div className="relative w-full md:max-w-md group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by Order ID, Customer..."
                            className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent text-gray-900 placeholder-gray-500 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                        />
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        {['all', 'pending', 'processing', 'completed', 'cancelled'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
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
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Total</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider">Payment</th>
                                    <th className="px-8 py-5 text-xs font-black text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {mockOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-blue-50/30 transition-colors group cursor-pointer">
                                        <td className="px-8 py-5">
                                            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">#{order.id}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-xs font-bold text-gray-600">
                                                    {order.customerName.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{order.customerName}</p>
                                                    <p className="text-xs text-gray-500 font-medium">{order.customerEmail}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm">
                                                <Calendar className="w-4 h-4 text-gray-400" />
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="font-black text-gray-900">${order.totalAmount.toLocaleString()}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold capitalize border ${order.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                order.status === 'processing' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                    order.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                        'bg-gray-50 text-gray-700 border-gray-100'
                                                }`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'completed' ? 'bg-emerald-500 animate-pulse' :
                                                    order.status === 'processing' ? 'bg-amber-500' :
                                                        order.status === 'cancelled' ? 'bg-rose-500' : 'bg-gray-500'
                                                    }`} />
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`flex items-center gap-1.5 text-xs font-bold ${order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'
                                                }`}>
                                                {order.paymentStatus === 'paid' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                                {order.paymentStatus.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                                <button className="p-2 hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 transition-all">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 transition-all">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination or Footer area could go here */}
                    <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex justify-center">
                        <button className="text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors">View All Orders</button>
                    </div>
                </div>
            </div>
        </Shell>
    );
}
