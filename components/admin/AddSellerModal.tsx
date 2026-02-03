import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, Shield, UserPlus, Lock, FileText, Star, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';

interface AddSellerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: () => void;
}

export default function AddSellerModal({ isOpen, onClose, onAdd }: AddSellerModalProps) {
    const [formData, setFormData] = useState<any>({
        name: '',
        email: '',
        password: '',
        trans_password: '',
        shop_name: '',
        cert_type: '',
        ratings: '',
        views: '',
    });
    const [files, setFiles] = useState<{ cert_front: File | null, cert_back: File | null }>({
        cert_front: null,
        cert_back: null
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files: selectedFiles } = e.target;
        if (selectedFiles && selectedFiles[0]) {
            setFiles(prev => ({ ...prev, [name]: selectedFiles[0] }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.password || !formData.shop_name) {
            toast.error('Please fill in all required fields');
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });
            if (files.cert_front) data.append('cert_front', files.cert_front);
            if (files.cert_back) data.append('cert_back', files.cert_back);

            await api.post('/sellers', data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            toast.success('Reseller added successfully!');
            onAdd();
            onClose();
            // Reset form
            setFormData({
                name: '',
                email: '',
                password: '',
                trans_password: '',
                shop_name: '',
                cert_type: '',
                ratings: '',
                views: '',
            });
            setFiles({ cert_front: null, cert_back: null });
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to add reseller');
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
                                <UserPlus size={24} className="text-blue-600" />
                                Add New Reseller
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
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Full Name *</label>
                                        <input name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="Enter Name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Email *</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="Enter Email" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Shop Name *</label>
                                        <input name="shop_name" value={formData.shop_name} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="Enter Shop Name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Certification Type</label>
                                        <select name="cert_type" value={formData.cert_type} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                            <option value="">Select Certification Type</option>
                                            <option value="id_card">ID Card</option>
                                            <option value="passport">Passport</option>
                                            <option value="driving_license">Driving License</option>
                                        </select>
                                    </div>
                                </div>
                            </section>

                            {/* Security */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Lock size={16} /> Security
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Login Password *</label>
                                        <input type="password" name="password" value={formData.password} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="Enter Password" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Transaction Password *</label>
                                        <input type="text" name="trans_password" value={formData.trans_password} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="Enter Transaction Password" />
                                    </div>
                                </div>
                            </section>

                            {/* Documents */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <FileText size={16} /> Documents
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Upload Certificate Front</label>
                                        <input type="file" name="cert_front" onChange={handleFileChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Upload Certificate Back</label>
                                        <input type="file" name="cert_back" onChange={handleFileChange} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                    </div>
                                </div>
                            </section>

                            {/* Stats */}
                            <section className="space-y-4">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Star size={16} /> Initial Stats
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Ratings</label>
                                        <div className="relative">
                                            <input name="ratings" type="number" step="0.1" value={formData.ratings} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="e.g. 4.5" />
                                            <Star size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-600 ml-1">Views</label>
                                        <div className="relative">
                                            <input name="views" type="number" value={formData.views} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" placeholder="e.g. 100" />
                                            <Eye size={18} className="absolute left-3 top-3.5 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Actions */}
                            <div className="pt-6 flex items-center justify-end gap-3 border-t border-gray-100">
                                <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-2xl text-gray-500 font-semibold hover:bg-gray-100 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2">
                                    {loading ? 'Adding...' : <><Save size={18} /> Submit</>}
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
