'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Check, DollarSign, Package, Tag, FileText, Image as ImageIcon, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: FormData) => Promise<void>;
    initialData?: any;
    isSubmitting: boolean;
}

export default function ProductModal({ isOpen, onClose, onSubmit, initialData, isSubmitting }: ProductModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '', // Cost Price
        selling_price: '',
        profit: 0,
        brand: '',
        category: '',
    });

    const [mainImage, setMainImage] = useState<File | null>(null);
    const [mainImagePreview, setMainImagePreview] = useState<string>('');
    const [galleryImages, setGalleryImages] = useState<File[]>([]);
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);

    const mainImageInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                description: initialData.description || '',
                price: initialData.price || '',
                selling_price: initialData.selling_price || '',
                profit: initialData.profit || 0,
                brand: initialData.brand || '',
                category: initialData.category || '',
            });
            setMainImagePreview(initialData.image || '');
            setGalleryPreviews(initialData.gallery || []);
        } else {
            setFormData({
                name: '',
                description: '',
                price: '',
                selling_price: '',
                profit: 0,
                brand: 'All Brands',
                category: '',
            });
            setMainImage(null);
            setMainImagePreview('');
            setGalleryImages([]);
            setGalleryPreviews([]);
        }
    }, [initialData, isOpen]);

    useEffect(() => {
        const cost = parseFloat(formData.price);
        const selling = parseFloat(formData.selling_price);
        if (cost > 0 && selling > 0) {
            const calculatedProfit = Math.round(((selling - cost) / cost) * 100);
            setFormData(prev => ({ ...prev, profit: calculatedProfit }));
        }
    }, [formData.price, formData.selling_price]);

    const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setMainImage(file);
            setMainImagePreview(URL.createObjectURL(file));
        }
    };

    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            const newFiles = [...galleryImages, ...files].slice(0, 5);
            setGalleryImages(newFiles);
            setGalleryPreviews(newFiles.map(file => URL.createObjectURL(file)));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            data.append(key, (formData as any)[key]);
        });

        if (mainImage) {
            data.append('image', mainImage);
        }

        galleryImages.forEach(file => {
            data.append('gallery', file);
        });

        onSubmit(data);
    };

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[8px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="bg-white rounded-[2.5rem] w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] flex flex-col relative"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/90 backdrop-blur-md sticky top-0 z-10">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                    <Package className="text-blue-600" />
                                    {initialData ? 'Edit Product' : 'Product Details'}
                                </h2>
                                <p className="text-gray-500 text-sm">Enter all details for your new inventory item</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={24} className="text-gray-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                            <style jsx>{`
                                .scrollbar-hide::-webkit-scrollbar { display: none; }
                                .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
                            `}</style>

                            {/* Basic Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Name *</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium"
                                            placeholder="Cotton Jeans"
                                        />
                                        <Tag className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Profit % *</label>
                                    <div className="relative">
                                        <div className="w-full pl-11 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-2xl font-bold text-emerald-600 flex items-center">
                                            {formData.profit}% Profit
                                        </div>
                                        <div className="absolute left-4 top-3.5 text-emerald-500 font-bold border border-emerald-200 rounded-md px-1 text-xs">%</div>
                                    </div>
                                </div>
                            </div>

                            {/* Pricing */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Cost Price *</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            required
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium"
                                            placeholder="Enter Cost"
                                        />
                                        <DollarSign className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Selling Price *</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            required
                                            value={formData.selling_price}
                                            onChange={(e) => setFormData({ ...formData, selling_price: e.target.value })}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium"
                                            placeholder="1.29$"
                                        />
                                        <DollarSign className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    </div>
                                </div>
                            </div>

                            {/* Brand & Category */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Select Brand</label>
                                    <select
                                        value={formData.brand}
                                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium h-[50px] appearance-none"
                                    >
                                        <option value="All Brands">All Brands</option>
                                        <option value="Nike">Nike</option>
                                        <option value="Adidas">Adidas</option>
                                        <option value="Puma">Puma</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700 ml-1">Select Category *</label>
                                    <select
                                        required
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium h-[50px] appearance-none"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Clothing">Clothing</option>
                                        <option value="Shoes">Shoes</option>
                                        <option value="Accessories">Accessories</option>
                                    </select>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-1">
                                <label className="text-sm font-bold text-gray-700 ml-1">description</label>
                                <div className="relative">
                                    <textarea
                                        rows={4}
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium resize-none"
                                        placeholder="Enter product description..."
                                    />
                                </div>
                            </div>

                            {/* Image Uploads */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                {/* Main Image */}
                                <div className="space-y-3">
                                    <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2">
                                        <ImageIcon size={18} className="text-blue-500" />
                                        Upload Image: *
                                    </label>
                                    <div
                                        onClick={() => mainImageInputRef.current?.click()}
                                        className="relative group cursor-pointer aspect-video bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] overflow-hidden hover:border-blue-400 transition-all flex flex-col items-center justify-center p-4 text-center"
                                    >
                                        {mainImagePreview ? (
                                            <img src={mainImagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        ) : (
                                            <>
                                                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                                    <Upload className="text-blue-500" size={24} />
                                                </div>
                                                <p className="text-sm font-bold text-gray-600">Click to upload main image</p>
                                                <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG (max 2MB)</p>
                                            </>
                                        )}
                                        <input type="file" ref={mainImageInputRef} onChange={handleMainImageChange} className="hidden" accept="image/*" />
                                    </div>
                                </div>

                                {/* Gallery Images */}
                                <div className="space-y-3">
                                    <label className="text-sm font-bold text-gray-700 ml-1 flex items-center gap-2">
                                        <Plus size={18} className="text-purple-500" />
                                        Upload Gallery Images:
                                    </label>
                                    <div className="grid grid-cols-3 gap-2 h-[150px]">
                                        {galleryPreviews.map((prev, i) => (
                                            <div key={i} className="relative rounded-xl overflow-hidden border border-gray-200 aspect-square">
                                                <img src={prev} alt="" className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                        {galleryPreviews.length < 5 && (
                                            <div
                                                onClick={() => galleryInputRef.current?.click()}
                                                className="border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all aspect-square"
                                            >
                                                <Upload className="text-gray-400" size={20} />
                                                <span className="text-[10px] font-bold text-gray-500 mt-1">Upload</span>
                                            </div>
                                        )}
                                    </div>
                                    <input type="file" multiple ref={galleryInputRef} onChange={handleGalleryChange} className="hidden" accept="image/*" />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full md:w-auto px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-3 disabled:opacity-70 group"
                                >
                                    {isSubmitting ? (
                                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            {initialData ? 'Update Product' : 'Add Product'}
                                            <Check className="group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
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
