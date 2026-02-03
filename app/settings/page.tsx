'use client';

import { useState, useEffect } from 'react';
import Shell from '@/components/layout/Shell';
import { Loader2, Save, Upload, Store, MapPin, Phone, Globe, Type, LayoutTemplate, Shield, CheckCircle } from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';

export default function ShopSettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        shop_name: '',
        shop_contact: '',
        shop_address: '',
        shop_metatitle: '',
        shop_metadesc: ''
    });
    const [shopLogo, setShopLogo] = useState<File | null>(null);
    const [previewLogo, setPreviewLogo] = useState<string>('');
    const [isHoveringLogo, setIsHoveringLogo] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const { data } = await api.get('/sellers/shop-settings');
            if (data.success && data.data) {
                const settings = data.data;
                setFormData({
                    shop_name: settings.shop_name || '',
                    shop_contact: settings.shop_contact || '',
                    shop_address: settings.shop_address || '',
                    shop_metatitle: settings.shop_metatitle || '',
                    shop_metadesc: settings.shop_metadesc || ''
                });
                if (settings.shop_logo) {
                    setPreviewLogo(settings.shop_logo);
                }
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to load shop settings');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setShopLogo(file);
            setPreviewLogo(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const formDataObj = new FormData();
            formDataObj.append('shop_name', formData.shop_name);
            formDataObj.append('shop_contact', formData.shop_contact);
            formDataObj.append('shop_address', formData.shop_address);
            formDataObj.append('shop_metatitle', formData.shop_metatitle);
            formDataObj.append('shop_metadesc', formData.shop_metadesc);

            if (shopLogo) {
                formDataObj.append('shop_logo', shopLogo);
            }

            const { data } = await api.put('/sellers/shop-settings', formDataObj, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (data.success) {
                toast.success('Shop settings updated successfully');
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to update settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Shell>
                <div className="flex items-center justify-center h-[calc(100vh-100px)]">
                    <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                </div>
            </Shell>
        );
    }

    return (
        <Shell>
            <div className="min-h-screen bg-gray-50/50 pb-20">
                {/* Header Banner */}
                <div className="w-full h-80 bg-gradient-to-r from-violet-600 to-indigo-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                    <div className="max-w-6xl mx-auto px-6 pt-12 relative z-10">
                        <div className="flex items-center gap-4 text-white/80 mb-2">
                            <Store className="w-5 h-5" />
                            <span className="font-medium tracking-wide text-sm uppercase">Store Management</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                            Shop Settings
                        </h1>
                        <p className="text-white/80 text-lg max-w-2xl">
                            Customize your digital storefront. Keep your shop details up to date to build trust with your customers.
                        </p>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 -mt-24 relative z-20">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* LEFT COLUMN - Logo & Preview */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-indigo-100/50 border border-white/50 backdrop-blur-xl">
                                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                                        <Store className="w-4 h-4" />
                                    </span>
                                    Store Identity
                                </h3>

                                <div className="flex flex-col items-center">
                                    <div
                                        className="relative group cursor-pointer"
                                        onMouseEnter={() => setIsHoveringLogo(true)}
                                        onMouseLeave={() => setIsHoveringLogo(false)}
                                    >
                                        <div className={`w-48 h-48 rounded-full border-4 border-white shadow-2xl overflow-hidden transition-all duration-300 ${isHoveringLogo ? 'scale-105 rotate-1' : 'scale-100 rotate-0'}`}>
                                            {previewLogo ? (
                                                <img src={previewLogo} alt="Shop Logo" className="w-full h-full object-cover bg-gray-100" />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-gray-300">
                                                    <Store className="w-20 h-20" />
                                                </div>
                                            )}
                                        </div>

                                        <div className={`absolute inset-0 bg-black/40 rounded-full flex items-center justify-center transition-opacity duration-300 ${isHoveringLogo ? 'opacity-100' : 'opacity-0'}`}>
                                            <Upload className="w-8 h-8 text-white mb-1" />
                                        </div>

                                        <input
                                            type="file"
                                            name="shop_logo"
                                            id="shop_logo"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer rounded-full"
                                        />
                                    </div>

                                    <p className="mt-4 text-sm text-gray-500 font-medium text-center">
                                        Click image to upload logo
                                    </p>
                                    <p className="text-xs text-gray-400 text-center mt-1">
                                        Recommended: Square, max 2MB
                                    </p>
                                </div>

                                <div className="mt-8 pt-8 border-t border-gray-100">
                                    <div className="space-y-4">
                                        <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                                            <label className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1 block">Live Preview Name</label>
                                            <p className="text-lg font-bold text-gray-900 truncate">
                                                {formData.shop_name || "Your Shop Name"}
                                            </p>
                                        </div>
                                        <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Contact Info</label>
                                            <p className="text-sm font-medium text-gray-700 truncate">
                                                {formData.shop_contact || "No contacts added"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN - Form Fields */}
                        <div className="lg:col-span-8 space-y-6">

                            {/* General Information Card */}
                            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-100/50 border border-white/50 backdrop-blur-xl">
                                <h3 className="text-lg font-bold text-gray-900 mb-8 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center text-pink-600">
                                        <Type className="w-4 h-4" />
                                    </span>
                                    General Information
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="group space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 group-focus-within:text-indigo-600 transition-colors">
                                            <Store className="w-4 h-4" />
                                            Shop Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="shop_name"
                                            value={formData.shop_name}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="e.g. Fashion Hub"
                                            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                        />
                                    </div>

                                    <div className="group space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 group-focus-within:text-indigo-600 transition-colors">
                                            <Phone className="w-4 h-4" />
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="shop_contact"
                                            value={formData.shop_contact}
                                            onChange={handleInputChange}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                        />
                                    </div>

                                    <div className="group space-y-2 md:col-span-2">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 group-focus-within:text-indigo-600 transition-colors">
                                            <MapPin className="w-4 h-4" />
                                            Shop Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="shop_address"
                                            value={formData.shop_address}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="e.g. Shop 12, Main Market, New Delhi"
                                            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* SEO Settings Card */}
                            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-100/50 border border-white/50 backdrop-blur-xl">
                                <h3 className="text-lg font-bold text-gray-900 mb-8 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Globe className="w-4 h-4" />
                                    </span>
                                    SEO Configuration
                                </h3>

                                <div className="space-y-6">
                                    <div className="group space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 group-focus-within:text-blue-600 transition-colors">
                                            <LayoutTemplate className="w-4 h-4" />
                                            Meta Title <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="shop_metatitle"
                                            value={formData.shop_metatitle}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="What appears in search results title"
                                            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                        />
                                        <p className="text-xs text-gray-400 font-medium px-1">
                                            Recommended length: 50-60 characters
                                        </p>
                                    </div>

                                    <div className="group space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 group-focus-within:text-blue-600 transition-colors">
                                            <Type className="w-4 h-4" />
                                            Meta Description <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            name="shop_metadesc"
                                            value={formData.shop_metadesc}
                                            onChange={handleInputChange}
                                            required
                                            rows={4}
                                            placeholder="A brief summary of your shop page"
                                            className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400 resize-none leading-relaxed"
                                        />
                                        <p className="text-xs text-gray-400 font-medium px-1">
                                            Recommended length: 150-160 characters
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Transaction Password Card */}
                            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-100/50 border border-white/50 backdrop-blur-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100/50 rounded-full blur-[60px] -z-10 pointer-events-none" />

                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                                            <Shield className="w-4 h-4" />
                                        </span>
                                        Security Settings
                                    </h3>
                                    <span className="px-3 py-1 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-full border border-yellow-100">
                                        Payment Security
                                    </span>
                                </div>

                                <div className="space-y-6">
                                    {/* Link to change password logic - separate component or modal ideally, but inline for now */}
                                    <ChangeTransactionPassword />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between pt-4">
                                <p className="text-sm text-gray-500 font-medium">
                                    Last saved: {new Date().toLocaleDateString()}
                                </p>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center gap-3 shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Saving Changes...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5" />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </Shell>
    );
}

function ChangeTransactionPassword() {
    const [expanded, setExpanded] = useState(false);
    const [passData, setPassData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassData({ ...passData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async () => {
        if (passData.newPassword !== passData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        if (passData.newPassword.length < 4) {
            toast.error('Password too short (min 4 chars)');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.put('/sellers/transaction-password', {
                oldPassword: passData.oldPassword,
                newPassword: passData.newPassword
            });
            if (data.success) {
                toast.success('Transaction password updated');
                setExpanded(false);
                setPassData({ oldPassword: '', newPassword: '', confirmPassword: '' });
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    if (!expanded) {
        return (
            <button
                type="button"
                onClick={() => setExpanded(true)}
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-bold hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
                <Shield className="w-5 h-5" />
                Set / Update Transaction Password
            </button>
        );
    }

    return (
        <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-100 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-gray-900 text-sm">Update Transaction Password</h4>
                <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="text-gray-400 hover:text-gray-600 font-bold text-xs"
                >
                    Cancel
                </button>
            </div>

            <input
                type="password"
                name="oldPassword"
                placeholder="Current Password (leave blank if first time)"
                value={passData.oldPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 outline-none text-sm font-medium"
            />
            <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={passData.newPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 outline-none text-sm font-medium"
            />
            <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={passData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 outline-none text-sm font-medium"
            />

            <button
                type="button"
                onClick={handleUpdate}
                disabled={loading}
                className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-bold shadow-lg shadow-yellow-200 transition-all flex items-center justify-center gap-2"
            >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                Update Password
            </button>
        </div>
    );
}
