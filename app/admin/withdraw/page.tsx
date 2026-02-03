'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, Clock, Filter, ChevronDown, DollarSign, Wallet, ShieldCheck, AlertCircle, ArrowUpRight, ArrowDownLeft, Building2, Banknote } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

export default function MoneyWithdraw() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchWithdrawals();
    }, []);

    const fetchWithdrawals = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/withdrawals');
            if (data.withdrawals) {
                setRequests(data.withdrawals);
            } else {
                setRequests([]);
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching data');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id: string, status: number, name: string) => {
        try {
            const action = status === 1 ? 'Approved' : 'Rejected';
            const { data } = await api.put(`/withdrawals/${id}`, { status });

            setRequests(prev => prev.map(req => req._id === id ? { ...req, status } : req));
            toast.success(`Withdrawal ${action} for ${name}`);
        } catch (error) {
            console.error(error);
            toast.error('Failed to update status');
        }
    };

    const filteredRequests = requests.filter((req: any) =>
        req.seller_id?.name?.toLowerCase().includes(search.toLowerCase()) ||
        req.seller_id?.shop_name?.toLowerCase().includes(search.toLowerCase())
    );

    // Derived Stats
    const totalRequests = requests.length;
    const pendingRequests = requests.filter(req => req.status === 0).length;
    const totalPaid = requests.filter(req => req.status === 1).reduce((acc, req) => acc + (req.amount || 0), 0);

    const getStatusInfo = (status: number) => {
        switch (status) {
            case 1: return { label: 'Approved', color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle };
            case 2: return { label: 'Rejected', color: 'bg-rose-100 text-rose-700 border-rose-200', icon: XCircle };
            default: return { label: 'Pending', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock };
        }
    };

    return (
        <div className="space-y-8 pb-10 font-sans text-gray-800 bg-gradient-to-br from-gray-50 to-white min-h-screen">
            {/* Header */}
            <div className="pt-0 px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Withdraw Requests</h1>
                        <p className="text-gray-500 text-sm mt-1">Manage and audit seller payout requests</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-medium shadow-sm flex items-center gap-2">
                            <Clock size={16} className="text-amber-500" />
                            <span>Pending: {pendingRequests}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Payouts</p>
                                <h3 className="text-3xl font-bold text-gray-800">₹{totalPaid.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md">
                                <Wallet className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <ShieldCheck className="text-emerald-500" size={16} />
                            <span className="text-emerald-600 font-medium">Secure Payments</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Requests</p>
                                <h3 className="text-3xl font-bold text-gray-800">{totalRequests}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                                <ArrowUpRight className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${(totalRequests > 0 ? (totalPaid / totalRequests) * 100 : 0)}%` }}></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/5 to-amber-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Pending Actions</p>
                                <h3 className="text-3xl font-bold text-gray-800">{pendingRequests}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md">
                                <AlertCircle className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-amber-600 font-medium">Requires Attention</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Content */}
            <div className="px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
                >
                    {/* Toolbar */}
                    <div className="p-8 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4">
                            <h2 className="text-lg font-bold text-gray-800">Transaction History</h2>
                        </div>

                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name or shop..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-14 pr-5 py-3.5 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-sm font-medium shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-100 text-left text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                                    <th className="px-8 py-6 text-center w-20">#</th>
                                    <th className="px-6 py-6">Seller Details</th>
                                    <th className="px-6 py-6">Amount</th>
                                    <th className="px-6 py-6">Method</th>
                                    <th className="px-6 py-6">Message</th>
                                    <th className="px-6 py-6 text-right">Date</th>
                                    <th className="px-6 py-6 text-center">Status</th>
                                    <th className="px-6 py-6 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, index) => (
                                        <tr key={index} className="animate-pulse">
                                            <td className="px-8 py-5"><div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-32"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-24"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-24 ml-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-20 mx-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-8 bg-gray-200 rounded w-32 mx-auto"></div></td>
                                        </tr>
                                    ))
                                ) : filteredRequests.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Wallet size={48} strokeWidth={1.5} className="mb-4 text-gray-300" />
                                                <p className="font-medium">No withdrawal requests found</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRequests.map((req: any, index) => {
                                        const statusInfo = getStatusInfo(req.status);
                                        const StatusIcon = statusInfo.icon;

                                        return (
                                            <motion.tr
                                                key={req._id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.03 }}
                                                className="group hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-white transition-all duration-300 border-b border-gray-100 last:border-0"
                                            >
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center justify-center">
                                                        <span className="font-mono text-sm font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-lg">
                                                            {String(index + 1).padStart(2, '0')}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-gray-800 text-sm">{req.seller_id?.name || 'Unknown'}</span>
                                                        <span className="text-xs text-gray-500 mt-1">{req.seller_id?.shop_name || 'N/A'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1.5 rounded-lg inline-block text-sm border border-gray-200 shadow-sm">
                                                        ₹{req.amount?.toLocaleString()}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-2">
                                                        {req.op_type === 1 ? <ArrowUpRight size={16} className="text-emerald-500" /> : <Building2 size={16} className="text-blue-500" />}
                                                        <span className="text-sm font-medium text-gray-600">{req.op_type === 1 ? 'UPI / Direct' : 'Bank Transfer'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="text-sm text-gray-600 truncate max-w-[150px] block" title={req.message}>
                                                        {req.message || '-'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex flex-col items-end">
                                                        <span className="font-medium text-sm text-gray-700">
                                                            {req.createdAt ? new Date(req.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '-'}
                                                        </span>
                                                        <span className="text-xs text-gray-400 mt-0.5">
                                                            {req.createdAt ? new Date(req.createdAt).getFullYear() : ''}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm ${statusInfo.color}`}>
                                                        <StatusIcon size={12} strokeWidth={2.5} />
                                                        {statusInfo.label}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center justify-center gap-2 text-center">
                                                        {req.status === 0 ? (
                                                            <>
                                                                <button
                                                                    onClick={() => handleUpdateStatus(req._id, 1, req.seller_id?.name)}
                                                                    className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-500 hover:text-white transition-colors border border-emerald-100"
                                                                    title="Approve"
                                                                >
                                                                    <CheckCircle size={18} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleUpdateStatus(req._id, 2, req.seller_id?.name)}
                                                                    className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-500 hover:text-white transition-colors border border-rose-100"
                                                                    title="Reject"
                                                                >
                                                                    <XCircle size={18} />
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <span className="text-[10px] text-gray-400 font-medium px-2 py-1 bg-gray-50 rounded border border-gray-100">
                                                                COMPLETED
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
