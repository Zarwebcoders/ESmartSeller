'use client';

import { useState, useEffect } from 'react';
import Shell from '@/components/layout/Shell';
import { Wallet, ArrowUpRight, ArrowDownRight, Clock, CheckCircle, CreditCard, Plus, ArrowRight, Lock, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';

export default function WithdrawPage() {
    const [amount, setAmount] = useState('');
    const [activeTab, setActiveTab] = useState('withdraw');
    const [activeForm, setActiveForm] = useState('withdraw');

    // New State for Real Data
    const [balance, setBalance] = useState(0);
    const [pendingWithdraw, setPendingWithdraw] = useState(0);
    const [lastWithdraw, setLastWithdraw] = useState(0);
    const [withdrawHistory, setWithdrawHistory] = useState([]);
    const [rechargeHistory, setRechargeHistory] = useState([]);
    const [guaranteeHistory, setGuaranteeHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [passwordPrompt, setPasswordPrompt] = useState(false);
    const [transPassword, setTransPassword] = useState('');
    const [processLoading, setProcessLoading] = useState(false);
    const [method, setMethod] = useState('bank'); // Default 'bank' or 'usdt' based on select

    const handleWithdrawSubmit = async () => {
        if (!amount || Number(amount) <= 0) {
            toast.error('Please enter a valid amount');
            return;
        }

        setProcessLoading(true);
        try {
            const { data } = await api.post('/withdrawals', {
                amount: Number(amount),
                trans_password: transPassword,
                method: method
            });
            if (data.success) {
                toast.success('Withdrawal request submitted!');
                setPasswordPrompt(false);
                setTransPassword('');
                setAmount('');
                // Refresh data
                // window.location.reload(); // Simple refresh or re-fetch
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Withdrawal failed');
        } finally {
            setProcessLoading(false);
        }
    };

    useEffect(() => {
        const fetchWalletDetails = async () => {
            try {
                const res = await fetch('/api/withdrawals/wallet-details/info');
                const data = await res.json();
                if (data.success) {
                    setBalance(data.data.balance);
                    setPendingWithdraw(data.data.pendingWithdraw);
                    setLastWithdraw(data.data.lastWithdraw);

                    // Map Withdrawals
                    setWithdrawHistory(data.data.transactions.withdrawals.map((tx: any) => ({
                        id: tx._id, // You might want to format this
                        amount: tx.amount,
                        status: getStatusText(tx.status),
                        date: new Date(tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    })));

                    // Map Recharges
                    setRechargeHistory(data.data.transactions.recharge.map((tx: any) => ({
                        id: tx.id || tx._id,
                        amount: Number(tx.amount),
                        status: tx.status === 1 ? 'success' : 'pending', // Assuming 1 is success
                        date: new Date(tx.created_at || tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    })));

                    // Map Guarantee
                    setGuaranteeHistory(data.data.transactions.guarantee.map((tx: any) => ({
                        id: tx.id || tx._id,
                        amount: tx.amount,
                        status: tx.status === 1 ? 'approved' : 'pending',
                        date: new Date(tx.created_at || tx.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    })));
                }
            } catch (err) {
                console.error("Failed to fetch wallet details", err);
            } finally {
                setLoading(false);
            }
        };

        fetchWalletDetails();
    }, []);

    const getStatusText = (status: number) => {
        if (status === 0) return 'pending';
        if (status === 1) return 'completed';
        if (status === 2) return 'rejected';
        return 'unknown';
    };

    return (
        <Shell>
            <div className="space-y-8 max-w-6xl mx-auto">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Money Withdraw</h2>
                    <p className="text-gray-600 focus:outline-none">Manage your earnings and withdrawal requests</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 space-y-6">
                        {/* Balance Card */}
                        <div className="premium-card p-6 bg-gradient-to-br from-primary-600 to-indigo-700 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Wallet className="w-32 h-32" />
                            </div>
                            <p className="text-sm font-medium text-white/80 mb-1">Available Balance</p>
                            <h3 className="text-4xl font-bold mb-6">${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                            <div className="flex items-center gap-4 text-xs">
                                <div className="bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">Pending: ${pendingWithdraw.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                <div className="bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">Last: ${lastWithdraw.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            </div>
                        </div>

                        {/* Withdrawal Methods */}
                        <div className="glass-card p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-bold text-gray-900">Withdraw To</h4>
                                <button className="text-primary-600 hover:text-primary-700 transition-colors">
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { name: 'Bank Account', details: '**** 5842', active: true },
                                    { name: 'PayPal', details: 'seller@example.com', active: false },
                                ].map((method, idx) => (
                                    <div key={idx} className={`p-4 border rounded-2xl cursor-pointer transition-all ${method.active ? 'border-primary-500 bg-primary-50/50 ring-1 ring-primary-500' : 'border-gray-100 bg-gray-50/50 hover:bg-gray-100'}`}>
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${method.active ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                                <CreditCard className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{method.name}</p>
                                                <p className="text-xs text-gray-500">{method.details}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        {/* Request Form */}
                        {/* Multi-Purpose Request Form */}
                        <div className="glass-card p-6">
                            {/* Form Type Tabs */}
                            <div className="flex p-1 bg-gray-100/80 rounded-xl mb-8">
                                {[
                                    { id: 'withdraw', label: 'Send Withdraw' },
                                    { id: 'recharge', label: 'Offline Recharge' },
                                    { id: 'guarantee', label: 'Guarantee Recharge' },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveForm(tab.id)}
                                        className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold transition-all ${activeForm === tab.id
                                            ? 'bg-white text-primary-600 shadow-md ring-1 ring-black/5'
                                            : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* WITHDRAW FORM */}
                            {activeForm === 'withdraw' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <div className="text-center mb-2">
                                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wide">Current Balance</p>
                                        <h3 className="text-3xl font-black text-gray-900 mt-1">${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Amount</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">$</span>
                                            <input
                                                type="number"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                placeholder="0.00"
                                                className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-xl font-bold focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all placeholder:text-gray-300"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-2">
                                        {[100, 500, 1000, 5000].map(val => (
                                            <button
                                                key={val}
                                                onClick={() => setAmount(val.toString())}
                                                className="py-2 px-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
                                            >
                                                ${val}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Opera Type</label>
                                            <div className="relative">
                                                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none cursor-pointer">
                                                    <option>User Balance</option>
                                                    <option>Guarantee</option>
                                                </select>
                                                <ArrowDownRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Withdraw Type</label>
                                            <div className="relative">
                                                <select
                                                    value={method}
                                                    onChange={(e) => setMethod(e.target.value)}
                                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none cursor-pointer">
                                                    <option value="bank">Card (Bank)</option>
                                                    <option value="usdt">USDT</option>
                                                </select>
                                                <ArrowDownRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Message</label>
                                        <textarea
                                            rows={2}
                                            placeholder="Optional message..."
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all placeholder:text-gray-400 resize-none"
                                        />
                                    </div>

                                    <button
                                        onClick={() => setPasswordPrompt(true)}
                                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary-200 transition-all transform active:scale-[0.98]">
                                        Proceed to Withdraw
                                    </button>
                                </div>
                            )}

                            {/* Transaction Password Modal */}
                            {passwordPrompt && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
                                    <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl scale-100 animate-scaleIn relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full blur-[40px] -z-10 pointer-events-none" />

                                        <div className="text-center mb-6">
                                            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-600 rotate-3">
                                                <Lock className="w-8 h-8" />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-900">Security Check</h3>
                                            <p className="text-sm text-gray-500 mt-1">Enter your transaction password to confirm</p>
                                        </div>

                                        <input
                                            type="password"
                                            autoFocus
                                            value={transPassword}
                                            onChange={(e) => setTransPassword(e.target.value)}
                                            placeholder="Enter Transaction Password"
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-center text-lg font-bold tracking-widest focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all mb-6"
                                        />

                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => {
                                                    setPasswordPrompt(false);
                                                    setTransPassword('');
                                                }}
                                                className="py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-bold text-sm transition-all"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleWithdrawSubmit}
                                                disabled={processLoading || !transPassword}
                                                className="py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-primary-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                            >
                                                {processLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* RECHARGE FORM */}
                            {activeForm === 'recharge' && (
                                <div className="space-y-8 animate-fadeIn py-4">
                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Wallet className="w-8 h-8 text-blue-500" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">Offline Wallet Recharge</h3>
                                        <p className="text-sm text-gray-500 mt-1">Select a method to add funds manually</p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3">Recharge Method</label>
                                        <div className="relative group">
                                            <select className="w-full px-4 py-4 bg-white border-2 border-primary-100 hover:border-primary-300 rounded-2xl text-gray-700 font-bold focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all appearance-none cursor-pointer">
                                                <option>-- Select Method --</option>
                                                <option>Bank Deposit</option>
                                                <option>Cryptocurrency</option>
                                                \
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none bg-primary-50 p-1.5 rounded-lg text-primary-500">
                                                <ArrowDownRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex gap-3 items-start">
                                        <div className="mt-0.5">
                                            <Clock className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-blue-900">Processing Time</p>
                                            <p className="text-xs text-blue-700 leading-relaxed mt-1">
                                                Offline recharges typically take 30-60 minutes to verify during business hours.
                                            </p>
                                        </div>
                                    </div>

                                    <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-black transition-all">
                                        Continue
                                    </button>
                                </div>
                            )}

                            {/* GUARANTEE FORM */}
                            {activeForm === 'guarantee' && (
                                <div className="space-y-8 animate-fadeIn">
                                    <div className="text-center mb-6">
                                        <h3 className="text-xl font-bold text-gray-900">Guarantee Recharge</h3>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        {/* Bank 1 */}
                                        <div className="relative group cursor-pointer">
                                            <input type="radio" name="bank" id="bank1" className="peer hidden" defaultChecked />
                                            <label htmlFor="bank1" className="block p-1 rounded-2xl border-2 border-transparent peer-checked:border-primary-500 peer-checked:bg-primary-50 transition-all">
                                                <div className="aspect-[1.58] rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 p-4 relative overflow-hidden shadow-lg group-hover:shadow-xl transition-all">
                                                    <div className="absolute top-0 right-0 p-4 opacity-20"><CreditCard className="w-24 h-24 text-white" /></div>
                                                    <div className="relative z-10 h-full flex flex-col justify-between text-white">
                                                        <p className="font-mono text-xs opacity-80">Bank-1</p>
                                                        <p className="font-bold text-lg tracking-widest">**** 1234</p>
                                                        <div className="flex justify-between items-end">
                                                            <div className="w-8 h-5 bg-white/20 rounded-md" />
                                                            <p className="text-[10px] font-bold">Franklin Jr.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-center font-bold text-gray-700 mt-2 text-sm group-hover:text-primary-600">Bank-1</p>
                                            </label>
                                            <div className="absolute top-3 right-3 bg-white text-primary-600 rounded-full p-1 opacity-0 peer-checked:opacity-100 transition-all shadow-sm z-20">
                                                <CheckCircle className="w-4 h-4 fill-primary-600 text-white" />
                                            </div>
                                        </div>

                                        {/* Bank 2 */}
                                        <div className="relative group cursor-pointer">
                                            <input type="radio" name="bank" id="bank2" className="peer hidden" />
                                            <label htmlFor="bank2" className="block p-1 rounded-2xl border-2 border-transparent peer-checked:border-green-500 peer-checked:bg-green-50 transition-all">
                                                <div className="aspect-[1.58] rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 p-4 relative overflow-hidden shadow-lg group-hover:shadow-xl transition-all">
                                                    <div className="absolute top-0 right-0 p-4 opacity-20"><CreditCard className="w-24 h-24 text-white" /></div>
                                                    <div className="relative z-10 h-full flex flex-col justify-between text-white">
                                                        <p className="font-mono text-xs opacity-80">Bank-2</p>
                                                        <p className="font-bold text-lg tracking-widest">**** 5678</p>
                                                        <div className="flex justify-between items-end">
                                                            <div className="w-8 h-5 bg-white/20 rounded-md" />
                                                            <p className="text-[10px] font-bold">Franklin Jr.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-center font-bold text-gray-700 mt-2 text-sm group-hover:text-green-600">Bank-2</p>
                                            </label>
                                            <div className="absolute top-3 right-3 bg-white text-green-600 rounded-full p-1 opacity-0 peer-checked:opacity-100 transition-all shadow-sm z-20">
                                                <CheckCircle className="w-4 h-4 fill-green-600 text-white" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <div className="flex items-center gap-4">
                                            <label className="w-24 text-sm font-bold text-gray-700">Amount <span className="text-red-500">*</span></label>
                                            <input
                                                type="number"
                                                placeholder="Amount"
                                                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                            />
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <label className="w-24 text-sm font-bold text-gray-700">Photo <span className="text-red-500">*</span></label>
                                            <div className="flex-1 relative">
                                                <input
                                                    type="file"
                                                    className="w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer border border-gray-200 rounded-xl bg-white"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full py-4 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-200 transition-all mt-4">
                                        Confirm
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Tabbed History Section */}
                        <div className="glass-card p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                <h4 className="font-bold text-gray-900">Transaction History</h4>
                                <div className="flex p-1 bg-gray-100 rounded-xl">
                                    {['withdraw', 'guarantee', 'recharge'].map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === tab
                                                ? 'bg-white text-primary-600 shadow-sm'
                                                : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            {tab === 'withdraw' && 'Withdraw Requests'}
                                            {tab === 'guarantee' && 'Guarantee Money'}
                                            {tab === 'recharge' && 'Wallet Recharge'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100 text-left">
                                            <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wider pl-4">ID</th>
                                            <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                            <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                                            <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {activeTab === 'withdraw' && withdrawHistory.map((tx: any, idx) => (
                                            <tr key={idx} className="group hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4 pl-4 text-sm font-bold text-gray-900 group-hover:text-primary-600">
                                                    {typeof tx.id === 'string' && tx.id.length > 8 ? '...' + tx.id.slice(-6) : tx.id}
                                                </td>
                                                <td className="py-4 text-sm text-gray-500">{tx.date}</td>
                                                <td className="py-4 text-sm font-bold text-gray-900">${tx.amount.toLocaleString()}</td>
                                                <td className="py-4">
                                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${tx.status === 'completed' ? 'bg-success-50 text-success-600' : 'bg-warning-50 text-warning-600'
                                                        }`}>
                                                        {tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}

                                        {activeTab === 'guarantee' && guaranteeHistory.map((tx: any, idx) => (
                                            <tr key={idx} className="group hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4 pl-4 text-sm font-bold text-gray-900 group-hover:text-primary-600">{tx.id}</td>
                                                <td className="py-4 text-sm text-gray-500">{tx.date}</td>
                                                <td className="py-4 text-sm font-bold text-gray-900">${tx.amount.toLocaleString()}</td>
                                                <td className="py-4">
                                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-blue-50 text-blue-600`}>
                                                        {tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}

                                        {activeTab === 'recharge' && rechargeHistory.map((tx: any, idx) => (
                                            <tr key={idx} className="group hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4 pl-4 text-sm font-bold text-gray-900 group-hover:text-primary-600">{tx.id}</td>
                                                <td className="py-4 text-sm text-gray-500">{tx.date}</td>
                                                <td className="py-4 text-sm font-bold text-green-600">+${tx.amount.toLocaleString()}</td>
                                                <td className="py-4">
                                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600`}>
                                                        {tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}

                                        {/* Empty State if needed */}
                                        {((activeTab === 'guarantee' && false) || (activeTab === 'recharge' && false)) && (
                                            <tr>
                                                <td colSpan={4} className="py-8 text-center text-gray-400 text-sm">
                                                    No transactions found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Shell>
    );
}
