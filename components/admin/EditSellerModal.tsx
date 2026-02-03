import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, Shield, CreditCard, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';

interface EditSellerModalProps {
    isOpen: boolean;
    onClose: () => void;
    seller: any;
    onUpdate: () => void;
}

export default function EditSellerModal({ isOpen, onClose, seller, onUpdate }: EditSellerModalProps) {
    const [formData, setFormData] = useState<any>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (seller) {
            setFormData({
                name: seller.name || '',
                email: seller.email || '',
                shop_name: seller.shop_name || '',
                password: '', // Leave blank unless changing
                freeze: seller.freeze || 0,
                bank_name: seller.payment?.bank_name || '',
                account_name: seller.payment?.account_name || '',
                account_number: seller.payment?.account_number || seller.payment?.acc_no || '',
                routing_number: seller.payment?.routing_number || seller.payment?.IFSC_code || '',
                usdt_link: seller.payment?.usdt_link || '',
                usdt_address: seller.payment?.usdt_address || '',
            });
        }
    }, [seller]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.put(`/sellers/${seller._id}`, formData);
            toast.success('Seller updated successfully!');
            onUpdate();
            onClose();
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to update seller');
        } finally {
            setLoading(false);
        }
    };

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative scrollbar-hide overflow-hidden flex flex-col"
                    >
                        <style jsx>{`
                            .scrollbar-hide::-webkit-scrollbar {
                                display: none;
                            }
                            .scrollbar-hide {
                                -ms-overflow-style: none;
                                scrollbar-width: none;
                            }
                        `}</style>

                        {/* Header */}
                        <div className="bg-white/90 backdrop-blur-xl sticky top-0 z-10 border-b border-gray-100 p-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                Edit Reseller
                                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{seller?.name}</span>
                            </h2>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-8">

                            {/* Basic Info */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Shield size={16} /> Account Info
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Full Name</label>
                                        <input name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" placeholder="Name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Email</label>
                                        <input name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" placeholder="Email" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Shop Name</label>
                                        <input name="shop_name" value={formData.shop_name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" placeholder="Shop Name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Status (Freeze)</label>
                                        <select name="freeze" value={formData.freeze} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all">
                                            <option value={0}>Active (Not Frozen)</option>
                                            <option value={1}>Frozen</option>
                                        </select>
                                    </div>
                                </div>
                            </section>

                            {/* Security */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Lock size={16} /> Security
                                </h3>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-600 ml-1">New Password (leave blank to keep current)</label>
                                    <input type="text" name="password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 bg-yellow-50/50 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 transition-all" placeholder="Enter new password" />
                                </div>
                            </section>

                            {/* Bank Details */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <CreditCard size={16} /> Payment & USDT
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Bank Name</label>
                                        <input name="bank_name" value={formData.bank_name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Account Name</label>
                                        <input name="account_name" value={formData.account_name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Account Number</label>
                                        <input name="account_number" value={formData.account_number} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Routing / IFSC</label>
                                        <input name="routing_number" value={formData.routing_number} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 pt-2">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1 text-green-600">USDT Link (TRC20/ERC20)</label>
                                        <input name="usdt_link" value={formData.usdt_link} onChange={handleChange} className="w-full px-4 py-3 bg-green-50 border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" placeholder="https://..." />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1 text-green-600">USDT Wallet Address</label>
                                        <input name="usdt_address" value={formData.usdt_address} onChange={handleChange} className="w-full px-4 py-3 bg-green-50 border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" placeholder="0x..." />
                                    </div>
                                </div>
                            </section>

                            {/* Actions */}
                            <div className="pt-6 flex items-center justify-end gap-3 border-t border-gray-100">
                                <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-2xl text-gray-500 font-semibold hover:bg-gray-100 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold shadow-lg shadow-purple-500/20 transition-all flex items-center gap-2">
                                    {loading ? 'Saving...' : <><Save size={18} /> Save Changes</>}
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
