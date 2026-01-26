'use client';

import { useState } from 'react';
import Shell from '@/components/layout/Shell';
import { Key, Lock, CheckCircle, Save, Shield, AlertTriangle, Eye, EyeOff } from 'lucide-react';

export default function PasswordPage() {
    return (
        <Shell>
            <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-bold text-gray-900">Transaction Password</h2>
                    <p className="text-gray-600 focus:outline-none">Secure your withdrawals and sensitive transactions</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* LEFT COLUMN: Transaction Password Form */}
                    <div className="space-y-6">
                        <div className="glass-card p-8">
                            <div className="mb-6 border-b border-gray-100 pb-4">
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Transaction Password</h4>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                                    If you forget the transaction password, please contact customer service to retrieve it.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {/* Original Password */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-gray-500">
                                        Original Password <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <div className="p-1.5 bg-gray-200 rounded-lg group-focus-within:bg-primary-50 transition-colors">
                                                <Key className="w-4 h-4 text-gray-500 group-focus-within:text-primary-600" />
                                            </div>
                                        </div>
                                        <input
                                            type="password"
                                            placeholder="original password.."
                                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>

                                {/* Transaction Password */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-gray-500">
                                        Transaction Password <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <div className="p-1.5 bg-gray-200 rounded-lg group-focus-within:bg-primary-50 transition-colors">
                                                <Lock className="w-4 h-4 text-gray-500 group-focus-within:text-primary-600" />
                                            </div>
                                        </div>
                                        <input
                                            type="password"
                                            placeholder="transaction password.."
                                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-gray-500">
                                        Confirm Password <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <div className="p-1.5 bg-gray-200 rounded-lg group-focus-within:bg-primary-50 transition-colors">
                                                <CheckCircle className="w-4 h-4 text-gray-500 group-focus-within:text-primary-600" />
                                            </div>
                                        </div>
                                        <input
                                            type="password"
                                            placeholder="confirm password"
                                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>

                                {/* Checkbox */}
                                <div className="flex items-center gap-3 pt-2">
                                    <label className="relative flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" className="peer sr-only" />
                                        <div className="w-5 h-5 border-2 border-gray-300 rounded-lg peer-checked:bg-purple-600 peer-checked:border-purple-600 transition-all flex items-center justify-center text-white">
                                            <CheckCircle className="w-3.5 h-3.5 opacity-0 peer-checked:opacity-100" />
                                        </div>
                                        <span className="text-gray-500 font-medium group-hover:text-gray-700 transition-colors">Check Me out</span>
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button className="w-full md:w-auto px-10 py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-200 transition-all transform active:scale-[0.98]">
                                        Update
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Security Tips (Restored) */}
                    <div className="space-y-6">
                        <div className="glass-card p-6 border-l-4 border-primary-500">
                            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-primary-600" />
                                Security Tips
                            </h4>
                            <ul className="space-y-4">
                                {[
                                    'Never share your transaction password with anyone, including staff.',
                                    'Avoid using simple combinations like 123456 or 000000.',
                                    'Regularly update your password every few months for better security.',
                                    'Each withdrawal request will require this password for verification.'
                                ].map((tip, idx) => (
                                    <li key={idx} className="flex gap-3 text-sm text-gray-600">
                                        <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 shrink-0" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="glass-card p-6 bg-warning-50/50 border-warning-200">
                            <div className="flex gap-4">
                                <AlertTriangle className="w-6 h-6 text-warning-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-warning-900 mb-1">Account Lockdown</h4>
                                    <p className="text-xs text-warning-800 focus:outline-none">Entering incorrect password 3 times will temporarily lock your withdrawal capability for 24 hours.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Shell>
    );
}
