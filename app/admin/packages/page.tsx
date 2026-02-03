'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Filter, Download, Calendar, TrendingUp, Users, Crown, CreditCard, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

export default function PackagesManagement() {
    const [packages, setPackages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/packages');
            if (data.packages) {
                setPackages(data.packages);
            } else {
                setPackages(Array.isArray(data) ? data : []);
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching packages');
        } finally {
            setLoading(false);
        }
    };

    const filteredPackages = packages.filter((pkg: any) =>
        pkg.type?.toLowerCase().includes(search.toLowerCase()) ||
        pkg.seller_id?.name?.toLowerCase().includes(search.toLowerCase())
    );

    // Derived Stats
    const totalPackages = packages.length;
    const totalRevenue = packages.reduce((acc, pkg) => acc + (pkg.amount || 0), 0);
    const diamondPackages = packages.filter(pkg => pkg.type === 'Diamond').length;

    const getPackageColor = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'diamond':
                return 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-cyan-500/25';
            case 'platinum':
                return 'bg-gradient-to-r from-slate-400 to-slate-600 text-white shadow-slate-500/25';
            case 'gold':
                return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white shadow-amber-500/25';
            default:
                return 'bg-gradient-to-r from-gray-400 to-gray-600 text-white shadow-gray-500/25';
        }
    };

    return (
        <div className="space-y-8 pb-10 font-sans text-gray-800 bg-gradient-to-br from-gray-50 to-white min-h-screen">
            {/* Stats Cards */}
            <div className="px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Subscriptions</p>
                                <h3 className="text-3xl font-bold text-gray-800">{totalPackages}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                                <Package className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="text-emerald-500" size={16} />
                            <span className="text-emerald-600 font-medium">+15%</span>
                            <span className="text-gray-400">new this month</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:scale-110 transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Total Revenue</p>
                                <h3 className="text-3xl font-bold text-gray-800">₹{totalRevenue.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md">
                                <CreditCard className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                        className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-full -translate-y-8 translate-x-8" />
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-1">Diamond Members</p>
                                <h3 className="text-3xl font-bold text-gray-800">{diamondPackages}</h3>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md">
                                <Crown className="text-white" size={20} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-purple-600 font-medium">Top Tier</span>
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
                            <h2 className="text-lg font-bold text-gray-800">All Transactions</h2>
                        </div>

                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search by seller or package type..."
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
                                    <th className="px-6 py-6">Package</th>
                                    <th className="px-6 py-6 text-right">Price</th>
                                    <th className="px-6 py-6 text-right">Profit %</th>
                                    <th className="px-6 py-6 text-right">Limit</th>
                                    <th className="px-6 py-6 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, index) => (
                                        <tr key={index} className="animate-pulse">
                                            <td className="px-8 py-5"><div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-6 bg-gray-200 rounded w-32"></div></td>
                                            <td className="px-6 py-5"><div className="h-8 bg-gray-200 rounded w-24"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-12 ml-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div></td>
                                            <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-24 ml-auto"></div></td>
                                        </tr>
                                    ))
                                ) : filteredPackages.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Package size={48} strokeWidth={1.5} className="mb-4 text-gray-300" />
                                                <p className="font-medium">No packages found</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredPackages.map((pkg: any, index) => (
                                        <motion.tr
                                            key={pkg._id}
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
                                                    <span className="font-bold text-gray-800 text-sm">{pkg.seller_id?.name || 'Unknown Seller'}</span>
                                                    <span className="text-xs text-gray-500 mt-1">{pkg.seller_id?.email || 'No Email'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${getPackageColor(pkg.type)}`}>
                                                    <Crown size={12} fill="currentColor" />
                                                    {pkg.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <span className="font-bold text-gray-800">₹{pkg.amount}</span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                                                    {pkg.profit}%
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <span className="text-sm font-medium text-gray-600">{pkg.product_limit?.toLocaleString() || '∞'}</span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex flex-col items-end">
                                                    <span className="font-medium text-sm text-gray-700">
                                                        {new Date(pkg.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                                                    </span>
                                                    <span className="text-xs text-gray-400 mt-0.5">
                                                        {new Date(pkg.created_at).getFullYear()}
                                                    </span>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
