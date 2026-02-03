'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Filter, ShieldCheck, CreditCard, ChevronDown, UserPlus, Users, BadgeCheck, Copy, Eye, FileText, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';

import EditSellerModal from '@/components/admin/EditSellerModal';
import AddSellerModal from '@/components/admin/AddSellerModal';
import AddSupplierModal from '@/components/admin/AddSupplierModal';

export default function ResellersPage() {
    const [sellers, setSellers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Edit Modal State
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedSeller, setSelectedSeller] = useState<any>(null);

    // Add Modal State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isAddSupplierModalOpen, setIsAddSupplierModalOpen] = useState(false);

    useEffect(() => {
        fetchSellers();
    }, []);

    const fetchSellers = async () => {
        try {
            const { data } = await api.get('/sellers?limit=100');
            // Assuming backend returns { success: true, sellers: [] } based on sellerController
            if (data.sellers) {
                setSellers(data.sellers);
            } else {
                setSellers([]);
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching sellers');
        } finally {
            setLoading(false);
        }
    };

    const filteredSellers = sellers.filter((seller: any) =>
        seller.name.toLowerCase().includes(search.toLowerCase()) ||
        seller.email.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredSellers.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredSellers.length / itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };


    const [inviteCode, setInviteCode] = useState('LOADING...');
    const [timeLeft, setTimeLeft] = useState('Calculating...');
    // Use a ref to store the timestamp to ensure the interval closure always sees the latest value
    const lastUpdateRef = useState<{ ts: number }>({ ts: 0 })[0];

    useEffect(() => {
        fetchInviteCode();
        // Poll backend every 10 seconds to sync
        const poll = setInterval(fetchInviteCode, 10000);
        return () => clearInterval(poll);
    }, []);

    const fetchInviteCode = async () => {
        try {
            const { data } = await api.get('/settings/invite-code');
            if (data.code) {
                setInviteCode(data.code);
                if (data.updatedAt) {
                    lastUpdateRef.ts = new Date(data.updatedAt).getTime();
                    // Force an immediate update if needed, but interval handles it
                }
            }
        } catch (error) {
            console.error('Error fetching invite code');
        }
    };

    // Countdown Timer Effect
    useEffect(() => {
        const timer = setInterval(() => {
            if (!lastUpdateRef.ts) return;

            const nextUpdate = lastUpdateRef.ts + (5 * 60 * 1000); // 5 minutes
            const now = Date.now();
            const diff = nextUpdate - now;

            if (diff <= 0) {
                setTimeLeft('Updating...');
            } else {
                const minutes = Math.floor(diff / 60000);
                const seconds = Math.floor((diff % 60000) / 1000);
                setTimeLeft(`${minutes}m ${seconds}s`);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="space-y-4 font-sans relative">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] mix-blend-multiply animate-pulse" />
            <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] mix-blend-multiply animate-pulse" />

            {/* Header Section */}
            <div className="flex flex-col xl:flex-row gap-6 items-stretch">

                {/* Invitation Code */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                    className="flex-1 bg-white/60 backdrop-blur-xl border border-black/40 p-6 rounded-3xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity transform rotate-12">
                        <ShieldCheck size={120} />
                    </div>
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 text-purple-700 text-xs font-bold mb-4">
                                <BadgeCheck size={14} /> Official Master Code
                            </div>
                            <h2 className="text-gray-500 font-medium">Invitation Code (Auto-Updates)</h2>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600 tracking-tight">
                                    {inviteCode}
                                </span>
                                <button
                                    onClick={() => { navigator.clipboard.writeText(inviteCode); toast.success('Code copied!'); }}
                                    className="p-2 bg-white rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all text-gray-500 hover:text-purple-600"
                                >
                                    <Copy size={18} />
                                </button>
                                <div className="ml-auto flex flex-col items-end gap-1">
                                    <div className="flex items-center gap-2">
                                        <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                        </span>
                                        <span className="text-xs text-gray-400 font-medium">Live</span>
                                    </div>
                                </div>
                            </div>
                            <span className="text-[12px] font-mono text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full border border-purple-400">
                                Next update: {timeLeft}
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                    className="flex-1 bg-gray-900 rounded-3xl p-6 text-white relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-50" />
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity" />

                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                                <Users size={24} className="text-blue-400" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-gray-400 text-sm font-medium">Total Resellers</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-bold tracking-tight">{sellers.length}</span>
                                <span className="text-sm text-gray-500">active users</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Actions */}
                <div className="flex-1 flex flex-col gap-4">
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsAddModalOpen(true)}
                        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-500/25 flex items-center justify-between group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 blur-xl" />
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 rounded-xl">
                                <UserPlus size={20} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold">Add Reseller</h3>
                                <p className="text-xs text-blue-100 opacity-80">New sub-account</p>
                            </div>
                        </div>
                        <div className="p-2 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <Plus size={16} />
                        </div>
                    </motion.button>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsAddSupplierModalOpen(true)}
                        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                        className="flex-1 bg-white rounded-2xl p-4 text-gray-800 shadow-lg shadow-gray-200/50 flex items-center justify-between border border-gray-100 group hover:border-purple-200 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-100 transition-colors">
                                <CreditCard size={20} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold group-hover:text-purple-700 transition-colors">Add Supplier</h3>
                                <p className="text-xs text-gray-400">New vendor</p>
                            </div>
                        </div>
                        <div className="p-2 bg-gray-50 rounded-full group-hover:bg-purple-50 text-gray-400 group-hover:text-purple-600 transition-colors">
                            <Plus size={16} />
                        </div>
                    </motion.button>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }} className="bg-white/70 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-gray-100/50 border border-white/50 overflow-hidden relative">
                <div style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }} className="absolute top-0 w-full h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50" />

                {/* Controls */}
                <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800">Reseller Network</h3>
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto">
                        {/* Entries Dropdown */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-100">
                            <span>Show</span>
                            <select
                                value={itemsPerPage}
                                onChange={(e) => {
                                    setItemsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                                className="bg-transparent border-none focus:ring-0 font-bold text-gray-900 cursor-pointer"
                            >
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                            </select>
                            <span>entries</span>
                        </div>

                        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex-1 md:flex-none">
                            <Search className="text-gray-400 ml-2" size={20} />
                            <input
                                type="text"
                                placeholder="Search name, email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="flex-1 bg-transparent border-none text-sm focus:ring-0 placeholder:text-gray-400 outline-none h-full py-2 min-w-[200px]"
                            />
                        </div>
                    </div>
                </div>

                {/* Extended Table */}
                <div className="overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    <style jsx>{`
                        div::-webkit-scrollbar {
                            display: none;
                        }
                    `}</style>
                    <table className="w-full text-left border-collapse min-w-[1500px]">
                        <thead>
                            <tr className="bg-gray-50/50 text-gray-500 text-xs font-bold uppercase tracking-wider border-b border-gray-100">
                                <th className="px-6 py-4 whitespace-nowrap">#</th>
                                <th className="px-6 py-4 whitespace-nowrap">Name</th>
                                <th className="px-6 py-4 whitespace-nowrap">Email</th>
                                <th className="px-6 py-4 whitespace-nowrap">Password</th>
                                <th className="px-6 py-4 whitespace-nowrap">Shop Name</th>
                                <th className="px-6 py-4 whitespace-nowrap">Cert Type</th>
                                <th className="px-6 py-4 whitespace-nowrap">Cert Front</th>
                                <th className="px-6 py-4 whitespace-nowrap">Cert Back</th>
                                <th className="px-6 py-4 whitespace-nowrap">Ratings</th>
                                <th className="px-6 py-4 whitespace-nowrap">Views</th>
                                <th className="px-6 py-4 whitespace-nowrap">Bank Name</th>
                                <th className="px-6 py-4 whitespace-nowrap">Account Name</th>
                                <th className="px-6 py-4 whitespace-nowrap">Account Number</th>
                                <th className="px-6 py-4 whitespace-nowrap">Routing Number</th>
                                <th className="px-6 py-4 whitespace-nowrap">USDT Link</th>
                                <th className="px-6 py-4 whitespace-nowrap">USDT Address</th>
                                <th className="px-6 py-4 whitespace-nowrap">Freeze</th>
                                <th className="px-6 py-4 whitespace-nowrap">Created At</th>
                                <th className="px-6 py-4 whitespace-nowrap">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50/50">
                            {loading ? (
                                <tr><td colSpan={14} className="px-6 py-16 text-center text-gray-400 animate-pulse">Loading data...</td></tr>
                            ) : filteredSellers.length === 0 ? (
                                <tr><td colSpan={14} className="px-6 py-16 text-center text-gray-400">No resellers found.</td></tr>
                            ) : (
                                currentItems.map((seller: any, index) => (
                                    <motion.tr
                                        key={seller._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: index * 0.03 }}
                                        className="group hover:bg-blue-50/30 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-400 font-medium text-xs whitespace-nowrap">{indexOfFirstItem + index + 1}</td>

                                        <td className="px-6 py-4 text-sm font-bold text-gray-900 whitespace-nowrap">{seller.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{seller.email}</td>

                                        {/* Password - Showing actual value (hashed or not) as requested */}
                                        <td className="px-6 py-4 text-sm font-mono text-gray-600 whitespace-nowrap">{seller.password}</td>

                                        <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap">{seller.shop_name}</td>

                                        <td className="px-6 py-4 text-xs font-medium text-gray-500 uppercase whitespace-nowrap">
                                            {seller.cert_type ? seller.cert_type.replace('_', ' ') : '-'}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {seller.cert_front ? (
                                                <a href={`https://e-smart-seller-backend.vercel.app${seller.cert_front}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 text-xs font-medium flex items-center gap-1">
                                                    <FileText size={12} /> View
                                                </a>
                                            ) : <span className="text-gray-300 text-xs">N/A</span>}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {seller.cert_back ? (
                                                <a href={`https://e-smart-seller-backend.vercel.app${seller.cert_back}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 text-xs font-medium flex items-center gap-1">
                                                    <FileText size={12} /> View
                                                </a>
                                            ) : <span className="text-gray-300 text-xs">N/A</span>}
                                        </td>

                                        <td className="px-6 py-4 text-sm font-bold text-gray-800 whitespace-nowrap">{seller.ratings || 0}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-800 whitespace-nowrap">{seller.views || 0}</td>

                                        {/* Bank Details from Seller.payment */}
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{seller.payment?.bank_name || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{seller.payment?.account_name || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 font-mono whitespace-nowrap">{seller.payment?.account_number || seller.payment?.acc_no || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 font-mono whitespace-nowrap">{seller.payment?.routing_number || seller.payment?.IFSC_code || 'N/A'}</td>

                                        {/* New Columns */}
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{seller.payment?.usdt_link || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{seller.payment?.usdt_address || 'N/A'}</td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {seller.freeze === 1 ? (
                                                <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">Frozen</span>
                                            ) : (
                                                <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold">Not Frozen</span>
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                                            {new Date(seller.createdAt).toLocaleDateString()} {new Date(seller.createdAt).toLocaleTimeString()}
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button
                                                onClick={() => { setSelectedSeller(seller); setIsEditModalOpen(true); }}
                                                className="p-2 bg-gray-100 rounded-lg hover:bg-purple-100 text-gray-500 hover:text-purple-600 transition-colors"
                                            >
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </td>

                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Edit Modal */}
                <EditSellerModal
                    isOpen={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    seller={selectedSeller}
                    onUpdate={fetchSellers}
                />

                {/* Add Modal */}
                <AddSellerModal
                    isOpen={isAddModalOpen}
                    onClose={() => setIsAddModalOpen(false)}
                    onAdd={fetchSellers}
                />

                {/* Add Supplier Modal */}
                <AddSupplierModal
                    isOpen={isAddSupplierModalOpen}
                    onClose={() => setIsAddSupplierModalOpen(false)}
                />

                {/* Pagination Footer */}
                <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                    <p>Showing <span className="font-bold text-gray-900">{currentItems.length > 0 ? indexOfFirstItem + 1 : 0}</span> to <span className="font-bold text-gray-900">{Math.min(indexOfLastItem, filteredSellers.length)}</span> of <span className="font-bold text-gray-900">{filteredSellers.length}</span> entries</p>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-white hover:border-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-transparent"
                        >
                            Previous
                        </button>

                        {/* Simple Page Numbers (Can be enhanced) */}
                        <div className="flex items-center gap-1">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let page = i + 1;
                                if (totalPages > 5 && currentPage > 3) {
                                    page = currentPage - 2 + i;
                                }
                                if (page > totalPages) return null;

                                return (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all ${currentPage === page
                                            ? 'bg-gray-900 text-white shadow-md shadow-gray-900/10'
                                            : 'border border-gray-200 hover:bg-white hover:border-gray-300'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-white hover:border-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-transparent"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
