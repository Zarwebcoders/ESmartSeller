import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, Truck, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';

interface AddSupplierModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd?: () => void;
}

export default function AddSupplierModal({ isOpen, onClose, onAdd }: AddSupplierModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        rating: '',
        delivery_timeline: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name) {
            toast.error('Supplier name is required');
            return;
        }

        setLoading(true);

        try {
            await api.post('/suppliers', formData);

            toast.success('Supplier added successfully!');
            if (onAdd) onAdd();
            onClose();
            // Reset form
            setFormData({
                name: '',
                rating: '',
                delivery_timeline: '',
            });
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to add supplier');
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
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl relative scrollbar-hide overflow-hidden"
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
                                <Truck size={24} className="text-purple-600" />
                                Add New Supplier
                            </h2>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-600 ml-1">Supplier Name *</label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                                        placeholder="Enter Name"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-600 ml-1">Star Ratings *</label>
                                    <div className="relative">
                                        <input
                                            name="rating"
                                            type="number"
                                            step="0.1"
                                            max="5"
                                            min="0"
                                            value={formData.rating}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                                            placeholder="Enter Rating (e.g. 4.8)"
                                        />
                                        <Star size={18} className="absolute left-4 top-3.5 text-gray-400" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-600 ml-1">Delivery Timeline *</label>
                                    <div className="relative">
                                        <input
                                            name="delivery_timeline"
                                            value={formData.delivery_timeline}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                                            placeholder="Enter Delivery Timeline (e.g. 3-5 Days)"
                                        />
                                        <Truck size={18} className="absolute left-4 top-3.5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-6 flex items-center justify-end gap-3 border-t border-gray-100">
                                <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-2xl text-gray-500 font-semibold hover:bg-gray-100 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold shadow-lg shadow-purple-500/20 transition-all flex items-center gap-2">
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
