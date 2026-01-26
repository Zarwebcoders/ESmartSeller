'use client';

import Shell from '@/components/layout/Shell';
import { Save, Image as ImageIcon, ExternalLink, Sparkles } from 'lucide-react';

export default function SettingsPage() {
    return (
        <Shell>
            <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 animate-gradient">
                            Shop Settings
                            <a href="#" className="ml-3 text-sm font-bold text-primary-600 hover:text-primary-700 hover:underline inline-flex items-center transition-all hover:translate-x-1">
                                (Visit Shop) <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                        </h2>
                        <p className="text-gray-500 font-medium mt-1">Configure your store&apos;s identity and appearances</p>
                    </div>
                </div>

                <div className="glass-card p-8 relative overflow-hidden group">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/50 rounded-full blur-[80px] -z-10 group-hover:bg-primary-200/50 transition-colors duration-700 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-100/50 rounded-full blur-[60px] -z-10 group-hover:bg-purple-200/50 transition-colors duration-700 pointer-events-none" />

                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                        <div className="p-2 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-lg text-white shadow-lg shadow-primary-500/30">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">Basic Info</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Shop Name */}
                        <div className="group/field">
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within/field:text-primary-600 transition-colors">
                                Shop Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                defaultValue="Ankita Collection"
                                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 focus:bg-white transition-all shadow-sm hover:border-gray-300"
                            />
                        </div>

                        {/* Shop Phone */}
                        <div className="group/field">
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within/field:text-primary-600 transition-colors">
                                Shop Phone
                            </label>
                            <input
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 focus:bg-white transition-all shadow-sm hover:border-gray-300"
                            />
                        </div>

                        {/* Shop Address */}
                        <div className="group/field">
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within/field:text-primary-600 transition-colors">
                                Shop Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                defaultValue="Dcfjk hkk"
                                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 focus:bg-white transition-all shadow-sm hover:border-gray-300"
                            />
                        </div>

                        {/* Meta Title */}
                        <div className="group/field">
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within/field:text-primary-600 transition-colors">
                                Meta Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                defaultValue="Ghjk"
                                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 focus:bg-white transition-all shadow-sm hover:border-gray-300"
                            />
                        </div>

                        {/* Shop Logo - Full Width */}
                        <div className="group/field md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Shop Logo</label>
                            <div className="flex gap-6 items-start">
                                <div className="w-24 h-24 rounded-2xl bg-white border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden group/image hover:border-primary-500 transition-colors shadow-sm">
                                    <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center text-gray-400 group-hover/image:text-primary-500 transition-colors">
                                        <ImageIcon className="w-8 h-8 mb-1" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">Preview</span>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <div className="relative">
                                        <input
                                            type="file"
                                            className="w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 cursor-pointer border border-gray-200 rounded-2xl bg-white py-3 pl-3 shadow-sm transition-all hover:border-gray-300"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2 font-medium">
                                        Supported formats: JPG, PNG, WEBP. Max size: 2MB.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Meta Description - Full Width */}
                        <div className="group/field md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within/field:text-primary-600 transition-colors">
                                Meta Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                rows={4}
                                defaultValue="5525252414125253636"
                                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 focus:bg-white transition-all shadow-sm hover:border-gray-300 resize-none"
                            />
                        </div>
                    </div>

                    <div className="pt-8 flex justify-end">
                        <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] group flex items-center gap-2">
                            <Save className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </Shell>
    );
}
