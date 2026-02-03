'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle, XCircle, Clock, Wallet, TrendingUp, AlertCircle, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

export default function MoneyRecharge() {
    const [recharges, setRecharges] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchRecharges();
    }, []);

    const fetchRecharges = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/recharges');
            setRecharges(data.recharges || []);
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
            await api.put(`/recharges/${id}/status`, { status });
            toast.success(`${action} recharge for ${name}`);
            fetchRecharges();
        } catch (error) {
            console.error(error);
            toast.error('Failed to update status');
        }
    };

    // Calculate Stats
    const stats = useMemo(() => {
        const total = recharges.length;
        const pending = recharges.filter(r => r.status === 0).length;
        const approved = recharges.filter(r => r.status === 1).length;
        const totalAmount = recharges.reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);

        return { total, pending, approved, totalAmount };
    }, [recharges]);

    const filteredRecharges = recharges.filter((req: any) => {
        if (!search) return true;
        const searchLower = search.toLowerCase();
        return (
            req.seller?.name?.toLowerCase().includes(searchLower) ||
            req.seller?.shop_name?.toLowerCase().includes(searchLower) ||
            req.user_id?.toString().includes(searchLower)
        );
    });

    const getStatusInfo = (status: number) => {
        switch (status) {
            case 1: return { label: 'Approved', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle2 };
            case 2: return { label: 'Rejected', color: 'bg-rose-50 text-rose-600 border-rose-100', icon: XCircle };
            default: return { label: 'Pending', color: 'bg-amber-50 text-amber-600 border-amber-100', icon: Clock };
        }
    };

    const SortIcon = () => (
        <span className="ml-1 opacity-30 group-hover:opacity-100 transition-opacity">
            <svg className="w-2.5 h-2.5 inline-block" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L19 9H5L12 2Z" />
                <path d="M12 22L5 15H19L12 22Z" />
            </svg>
        </span>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] pb-10 font-sans">
            {/* Header section with Stats */}
            <div className="pt-8 px-8 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <span className="font-medium">Admin</span>
                            <span>/</span>
                            <span className="text-blue-600 font-semibold uppercase tracking-wider text-[10px]">Finance</span>
                        </div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Recharge Requests</h1>
                        <p className="text-gray-500 text-sm mt-1">Manage and verify seller wallet funding requests.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group w-full md:w-72">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by seller, shop or ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 transition-all outline-none text-sm font-medium shadow-sm hover:border-gray-300"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Requests', value: stats.total, icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50' },
                        { label: 'Pending Approval', value: stats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                        { label: 'Total Approved', value: stats.approved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                        { label: 'Volume (Total)', value: `$${stats.totalAmount.toLocaleString()}`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
                        >
                            <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                                <p className="text-xl font-black text-gray-900">{stat.value}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Main Table Card */}
            <div className="px-8">
                <div className="bg-white rounded-[2rem] border border-gray-200 shadow-xl shadow-gray-200/40 overflow-hidden">
                    <div className="overflow-x-auto scrollbar-hide">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100 text-left">
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group"># <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Seller Details <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Shop Name <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Amount <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Method <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Receipt <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group text-center">Date <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest group">Status <SortIcon /></th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                <AnimatePresence mode="popLayout">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={10} className="px-6 py-20 text-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                                                    <p className="text-gray-400 font-bold text-sm">Fetching finance records...</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : filteredRecharges.length === 0 ? (
                                        <tr>
                                            <td colSpan={10} className="px-6 py-32 text-center">
                                                <div className="flex flex-col items-center justify-center">
                                                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                                        <AlertCircle className="text-gray-200" size={40} />
                                                    </div>
                                                    <p className="text-gray-900 font-black text-xl mb-1">No Records Found</p>
                                                    <p className="text-gray-500 text-sm">Try adjusting your search filters or check back later.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredRecharges.map((req: any, index) => {
                                            const statusInfo = getStatusInfo(req.status);
                                            const StatusIcon = statusInfo.icon;

                                            return (
                                                <motion.tr
                                                    key={req._id}
                                                    layout
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    className="group hover:bg-gray-50/50 transition-all duration-300"
                                                >
                                                    <td className="px-6 py-6">
                                                        <span className="text-xs font-black text-gray-300 group-hover:text-blue-500 transition-colors">
                                                            {(index + 1).toString().padStart(2, '0')}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="flex flex-col">
                                                            <div className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">
                                                                {req.seller?.name || `Seller #${req.user_id}`}
                                                            </div>
                                                            <div className="text-[10px] font-bold text-gray-400 uppercase">
                                                                ID: {req.user_id}
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="text-sm font-bold text-gray-600">
                                                            {req.seller?.shop_name || <span className="text-gray-300">—</span>}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-900 text-white rounded-xl text-sm font-black shadow-sm">
                                                            <span className="text-[10px] opacity-60">$</span>
                                                            {parseFloat(req.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-blue-500 shadow-sm border border-gray-100 transition-all">
                                                                {req.mode === 'crypto' ? <TrendingUp size={14} /> : <ImageIcon size={14} />}
                                                            </div>
                                                            <span className="text-xs font-bold text-gray-600 capitalize">{req.mode}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        {req.receipt ? (
                                                            <a
                                                                href={req.receipt}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-2 text-blue-500 hover:text-blue-700 font-bold text-[10px] uppercase tracking-widest hover:underline group/link"
                                                            >
                                                                <ImageIcon size={14} className="group-hover/link:scale-110 transition-transform" />
                                                                View Slip
                                                            </a>
                                                        ) : (
                                                            <span className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">No Proof</span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-6 text-center">
                                                        <div className="flex flex-col items-center">
                                                            <span className="text-xs font-black text-gray-900">
                                                                {new Date(req.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                                                            </span>
                                                            <span className="text-[10px] font-bold text-gray-400">
                                                                {new Date(req.created_at).getFullYear()}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${statusInfo.color} shadow-sm transition-all`}>
                                                            <StatusIcon size={12} strokeWidth={3} />
                                                            {statusInfo.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-6">
                                                        <div className="flex items-center justify-center gap-3">
                                                            <button
                                                                onClick={() => handleUpdateStatus(req._id, 1, req.seller?.name || `Seller #${req.user_id}`)}
                                                                className="px-5 py-2 bg-[#76D294] text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:brightness-105 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                onClick={() => handleUpdateStatus(req._id, 2, req.seller?.name || `Seller #${req.user_id}`)}
                                                                className="px-5 py-2 bg-[#F178B6] text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:brightness-105 hover:shadow-lg hover:shadow-rose-500/20 active:scale-95 transition-all"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            );
                                        })
                                    )}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Pagination Style Footer */}
            {!loading && filteredRecharges.length > 0 && (
                <div className="px-8 mt-6 flex justify-center">
                    <div className="bg-white border border-gray-200 px-6 py-3 rounded-2xl shadow-sm text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Showing {filteredRecharges.length} of {recharges.length} Entries
                    </div>
                </div>
            )}
        </div>
    );
}
