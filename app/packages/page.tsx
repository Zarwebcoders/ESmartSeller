'use client';

import Shell from '@/components/layout/Shell';
import { Bell, Shield, Award, Check, Package } from 'lucide-react';

export default function PackagesPage() {
    return (
        <Shell>
            <div className="space-y-8 max-w-[1600px] mx-auto font-sans">
                {/* Custom Header matching the design */}
                <div className="flex flex-col md:flex-row items-center justify-between pb-6">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <span className="text-indigo-600">
                            <Package className="w-8 h-8" strokeWidth={2.5} />
                        </span>
                        BOXES
                    </h2>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Bell className="w-6 h-6 text-gray-600 fill-gray-600" />
                        </div>
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-bold text-emerald-500">Guarantee Money :</p>
                            <p className="text-lg font-bold text-emerald-500">$0.00</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-gray-900">Ankita Collection</p>
                                <p className="text-xs text-gray-500 font-bold text-right">Seller</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-gray-200 p-0.5">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ankita" alt="Avatar" className="w-full h-full rounded-full bg-gray-50" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center py-8">
                    <h1 className="text-4xl font-black text-gray-900 mb-2">Premium Packages for Sellers</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-12 items-start">
                    {/* Silver Shop Card - Asymmetric Shape */}
                    <div className="relative group transition-all duration-500 hover:-translate-y-2 hover:rotate-1">
                        <div className="absolute inset-0 bg-gray-900 rounded-[3rem] translate-y-4 translate-x-4 opacity-10 group-hover:translate-y-6 group-hover:translate-x-6 transition-transform duration-500 rounded-br-[5rem] rounded-tl-[1rem]" />

                        <div className="relative h-full bg-gradient-to-br from-white to-gray-50 rounded-[2rem] rounded-br-[5rem] rounded-tl-[1rem] border-2 border-gray-100 p-8 shadow-xl overflow-hidden">
                            {/* Decorative blobs */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gray-100 rounded-full blur-2xl opacity-60" />
                            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-50 rounded-full blur-2xl opacity-60" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner rotate-3 group-hover:rotate-12 transition-transform duration-500">
                                    <Award className="w-10 h-10 text-gray-400" strokeWidth={1.5} />
                                </div>

                                <h3 className="text-lg font-bold text-gray-500 uppercase tracking-widest mb-1">Silver Shop</h3>
                                <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tighter">Free</h2>

                                <div className="w-full space-y-4 mb-8 text-left bg-white/60 p-6 rounded-3xl border border-gray-100 backdrop-blur-sm">
                                    <div className="flex items-center gap-3 text-gray-700 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5 text-gray-600" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">5,000 Product Uploads</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-700 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5 text-gray-600" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">Max Profit 10%</span>
                                    </div>
                                </div>

                                <button className="mt-auto w-full py-4 rounded-xl bg-gray-900 text-white font-bold shadow-lg hover:shadow-xl hover:bg-black transition-all active:scale-95">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Platinum Shop Card - Center Focus */}
                    <div className="relative group transition-all duration-500 hover:-translate-y-3 z-10">
                        {/* Glowing Background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[3rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

                        <div className="relative h-full bg-gradient-to-br from-yellow-50 to-orange-50 rounded-[3rem] border-4 border-white p-8 shadow-2xl overflow-hidden ring-1 ring-black/5">

                            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-yellow-400 to-orange-500" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="absolute top-4 right-6">
                                    <span className="bg-yellow-100 text-yellow-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide border border-yellow-200">Popular</span>
                                </div>

                                <div className="w-24 h-24 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-500/10 group-hover:scale-110 transition-transform duration-500">
                                    <Award className="w-12 h-12 text-yellow-600 drop-shadow-sm" strokeWidth={1.5} />
                                </div>

                                <h3 className="text-lg font-bold text-yellow-800 uppercase tracking-widest mb-1">Platinum Shop</h3>
                                <h2 className="text-6xl font-black text-gray-900 mb-8 tracking-tighter drop-shadow-sm">
                                    <span className="text-3xl align-top opacity-50">$</span>499
                                </h2>

                                <div className="w-full space-y-4 mb-8 text-left bg-white/80 p-6 rounded-3xl border border-yellow-100 shadow-sm backdrop-blur-md">
                                    <div className="flex items-center gap-3 text-gray-800 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 shadow-sm">
                                            <Check className="w-3.5 h-3.5 text-yellow-900" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">5,000 Product Uploads</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-800 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 shadow-sm">
                                            <Check className="w-3.5 h-3.5 text-yellow-900" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">Max Profit 15%</span>
                                    </div>
                                </div>

                                <button className="mt-auto w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all hover:scale-[1.02] active:scale-95">
                                    Already Purchased
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Diamond Shop Card - Asymmetric Shape Inverted */}
                    <div className="relative group transition-all duration-500 hover:-translate-y-2 hover:-rotate-1">
                        <div className="absolute inset-0 bg-gray-900 rounded-[3rem] translate-y-4 -translate-x-4 opacity-10 group-hover:translate-y-6 group-hover:-translate-x-6 transition-transform duration-500 rounded-bl-[5rem] rounded-tr-[1rem]" />

                        <div className="relative h-full bg-gradient-to-br from-rose-50 to-pink-50 rounded-[2rem] rounded-bl-[5rem] rounded-tr-[1rem] border-2 border-rose-100 p-8 shadow-xl overflow-hidden">
                            {/* Decorative blobs */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-100 rounded-full blur-2xl opacity-60" />
                            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-rose-100 rounded-full blur-2xl opacity-60" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="w-20 h-20 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner -rotate-3 group-hover:-rotate-12 transition-transform duration-500">
                                    <Award className="w-10 h-10 text-rose-500" strokeWidth={1.5} />
                                </div>

                                <h3 className="text-lg font-bold text-rose-800 uppercase tracking-widest mb-1">Diamond Shop</h3>
                                <h2 className="text-5xl font-black text-gray-900 mb-2 tracking-tighter">
                                    <span className="text-2xl align-top opacity-50">$</span>999
                                </h2>
                                <p className="text-xs text-rose-600 font-bold mb-6 max-w-[150px]">Auto-upgrades on sales volume</p>

                                <div className="w-full space-y-4 mb-8 text-left bg-white/60 p-6 rounded-3xl border border-rose-100 backdrop-blur-sm">
                                    <div className="flex items-center gap-3 text-gray-800 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-rose-300 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5 text-rose-900" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">10,000 Product Uploads</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-800 font-bold">
                                        <div className="w-6 h-6 rounded-full bg-rose-300 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5 text-rose-900" strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">Max Profit 20%</span>
                                    </div>
                                </div>

                                <button className="mt-auto w-full py-4 rounded-xl bg-rose-500 text-white font-bold shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 hover:bg-rose-600 transition-all active:scale-95">
                                    Already Purchased
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Shell>
    );
}
