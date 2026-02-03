'use client';

import { Briefcase, Calendar, Star, User, Settings, CreditCard, Plus, ArrowRight, Package, Truck, CheckCircle, Wallet, TrendingUp, Sparkles, Zap, Target, BarChart3, ShoppingBag, Users, Globe, Shield } from 'lucide-react';
import { useEffect, useRef } from 'react';

// --- Reusable Interfaces ---
interface StatCardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    className?: string;
    trend?: number;
}

// Enhanced Blue Stats Card with 3D effect and animations
export function BlueStatCard({ title, value, icon, trend }: StatCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        };

        card.addEventListener('mousemove', handleMouseMove);
        return () => card.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={cardRef}
            className="relative overflow-hidden rounded-3xl p-8 h-[200px] flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 cursor-pointer"
            style={{
                background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 50%, #3730A3 100%)',
            }}
        >
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    style={{
                        transform: 'translateX(calc(var(--mouse-x, 0)*1px - 50%)) translateY(calc(var(--mouse-y, 0)*1px - 50%))',
                        width: '300px',
                        height: '300px',
                        filter: 'blur(40px)',
                    }}
                />
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-5xl font-black text-white tracking-tight leading-none mb-2 drop-shadow-lg">
                            {value}
                        </h3>
                        <p className="text-white/90 font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse"></span>
                            {title}
                        </p>
                    </div>

                    {/* Glowing icon container */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-white/20 blur-xl rounded-2xl"></div>
                        <div className="relative w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                            {icon}
                        </div>
                    </div>
                </div>

                {/* Animated progress bar with glow */}
                <div className="mt-6">
                    <div className="flex justify-between text-xs font-bold text-white/70 mb-2">
                        <span>Progress</span>
                        <span className="flex items-center gap-1">
                            {trend && trend > 0 ? (
                                <>
                                    <TrendingUp className="w-3 h-3" />
                                    <span>+{trend}%</span>
                                </>
                            ) : '70%'}
                        </span>
                    </div>
                    <div className="h-2 w-full bg-black/30 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-white to-white/70 rounded-full w-[70%] relative">
                            <div className="absolute inset-0 bg-white animate-pulse-glow"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Total Sales Card with 3D tilt effect
export function TotalSalesCard({ amount }: { amount: string }) {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 20;
            const rotateX = (0.5 - y) * 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        };

        const handleMouseLeave = () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <div
            ref={cardRef}
            className="relative overflow-hidden rounded-3xl p-8 h-[200px] flex items-center transition-transform duration-300"
            style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 30%, #1E40AF 100%)',
            }}
        >
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    animation: 'movePattern 20s linear infinite',
                }} />
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            <div className="relative z-10 w-full">
                <div className="flex justify-between items-center">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="relative p-2.5 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Wallet className="w-6 h-6 text-white" />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                            </div>
                            <div>
                                <p className="text-blue-100/90 font-bold text-xs uppercase tracking-[0.3em]">Total Revenue</p>
                                <p className="text-blue-100/70 text-[10px] font-medium">All-time earnings</p>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-5xl lg:text-[3.5rem] font-black text-white tracking-tight leading-none mb-2">
                                {amount}
                            </h2>
                            <div className="flex items-center gap-2 text-blue-100/80">
                                <Sparkles className="w-4 h-4" />
                                <span className="text-xs font-bold">All-time high this month</span>
                            </div>
                        </div>
                    </div>

                    {/* Interactive orb icon */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 blur-2xl opacity-30 animate-pulse" />
                        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20 flex items-center justify-center backdrop-blur-xl shadow-2xl group hover:scale-110 transition-transform duration-500">
                            <User className="w-10 h-10 text-white" strokeWidth={2} />
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Store Profile Card with glass morphism
export function StoreProfileCard({ user, stats }: { user: any; stats: any }) {
    return (
        <div className="h-full bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl relative overflow-hidden group">
            {/* Animated background gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-200/20 to-yellow-300/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-200/20 to-cyan-300/20 rounded-full blur-3xl" />
            </div>

            {/* Top status bar */}
            <div className="relative pt-6 px-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="px-4 py-2 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl">
                        <span className="text-xs font-black text-amber-800 uppercase tracking-widest">Premium Seller</span>
                    </div>
                    <div className="relative">
                        <Settings className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    </div>
                </div>
            </div>

            <div className="relative p-8 pt-0 flex flex-col items-center text-center">
                {/* Profile avatar with glow */}
                <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 p-1 shadow-2xl">
                        <div className="w-full h-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                            <ShoppingBag className="w-16 h-16 text-white" strokeWidth={1.5} />
                        </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-4 border-white flex items-center justify-center shadow-xl">
                        <CheckCircle className="w-5 h-5 text-white" fill="currentColor" />
                    </div>
                </div>

                <h3 className="text-2xl font-black text-gray-900 mb-3 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    {user?.shop_name || 'Ankita Collection'}
                </h3>

                {/* Rating section */}
                <div className="mb-8 space-y-2">
                    <div className="flex items-center justify-center gap-2">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="relative">
                                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
                                {i === 5 && (
                                    <div className="absolute inset-0 animate-ping">
                                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 opacity-20" />
                                    </div>
                                )}
                            </div>
                        ))}
                        <span className="ml-2 text-sm font-bold text-gray-600">4.8</span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium">512 Reviews</p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4 w-full mb-8">
                    {[
                        { label: 'Products', value: stats?.totalProducts?.toString() || '0', color: 'text-blue-600' },
                        { label: 'Orders', value: stats?.totalOrders?.toString() || '0', color: 'text-emerald-600' },
                        { label: 'Clients', value: '1.2K', color: 'text-purple-600' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center group/stat cursor-pointer">
                            <p className={`text-2xl font-black ${stat.color} mb-1 group-hover/stat:scale-110 transition-transform`}>
                                {stat.value}
                            </p>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Verification badge with animation */}
                <div className="relative group/verify">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-0 group-hover/verify:opacity-50 transition-opacity duration-500" />
                    <div className="relative flex items-center gap-3 bg-gradient-to-r from-blue-50 to-cyan-50 px-8 py-4 rounded-2xl border border-blue-100/50 backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-pointer">
                        <div className="relative">
                            <Shield className="w-5 h-5 text-blue-600" fill="currentColor" />
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        </div>
                        <span className="font-bold text-blue-700">Verified Merchant</span>
                        <Sparkles className="w-4 h-4 text-blue-500 animate-bounce" />
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Category Production List with interactive cards
export function CategoryProductionList() {
    const categories = [
        {
            name: "Kids' Toys",
            count: 2,
            color: "bg-gradient-to-br from-rose-500 to-pink-600",
            icon: "🎮",
            trend: 12
        },
        {
            name: "Jewellery & Watches",
            count: 25,
            color: "bg-gradient-to-br from-amber-500 to-orange-600",
            icon: "💎",
            trend: 8
        },
        {
            name: "Mobile Accessories",
            count: 29,
            color: "bg-gradient-to-br from-emerald-500 to-teal-600",
            icon: "📱",
            trend: 23
        },
        {
            name: "Men's Clothing",
            count: 1,
            color: "bg-gradient-to-br from-indigo-500 to-purple-600",
            icon: "👔",
            trend: -5
        },
    ];

    return (
        <div className="h-full bg-gradient-to-br from-white to-indigo-50/30 rounded-3xl p-8 border border-indigo-100 shadow-xl relative overflow-hidden group">
            {/* Floating background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-100/50 to-purple-100/50 rounded-full blur-3xl -mr-32 -mt-32" />

            <div className="relative z-10">
                {/* Header with interactive badge */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                                <Package className="w-6 h-6 text-white" />
                            </div>
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center">
                                <span className="text-xs font-black text-indigo-600">5</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-gray-900">Category Production</h3>
                            <p className="text-xs text-gray-500 font-medium">Active categories overview</p>
                        </div>
                    </div>
                    <div className="px-3 py-1.5 bg-indigo-100 rounded-lg">
                        <span className="text-xs font-black text-indigo-700 uppercase tracking-wider">Live</span>
                    </div>
                </div>

                {/* Categories grid */}
                <div className="grid grid-cols-2 gap-4">
                    {categories.map((cat, i) => (
                        <div
                            key={i}
                            className="group/cat bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer relative overflow-hidden"
                        >
                            {/* Hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-indigo-50/30 opacity-0 group-hover/cat:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`w-10 h-10 rounded-xl ${cat.color} flex items-center justify-center text-white shadow-lg`}>
                                        <span className="text-lg">{cat.icon}</span>
                                    </div>
                                    <div className={`px-2 py-1 rounded-lg ${cat.trend > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                        <span className="text-xs font-black flex items-center gap-1">
                                            {cat.trend > 0 ? '↗' : '↘'}
                                            {Math.abs(cat.trend)}%
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-900 font-bold text-sm mb-2 line-clamp-1">
                                    {cat.name}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-black text-gray-900">{cat.count}</span>
                                    <span className="text-xs font-medium text-gray-500">items</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Total categories summary */}
                <div className="mt-6 p-4 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-2xl border border-indigo-100/50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white border border-indigo-100 flex items-center justify-center">
                                <Globe className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-700">Global Categories</p>
                                <p className="text-xs text-gray-500">Active across all regions</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-black text-gray-900">5</p>
                            <p className="text-xs text-gray-500">Total Active</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Sold Amount Card with animated charts
export function SoldAmountCard() {
    const dailyData = [20, 40, 60, 80, 100, 120, 140];
    const monthlyData = [1000, 1200, 800, 1600, 2000, 1800, 2200, 2400, 2000, 2200, 2400, 2600];

    return (
        <div className="h-full bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-8 border border-blue-100 shadow-xl relative overflow-hidden group">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
                            <BarChart3 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-gray-900">Sales Analytics</h3>
                            <p className="text-xs text-gray-500 font-medium">Real-time performance</p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-ping absolute" />
                        <div className="w-3 h-3 bg-green-500 rounded-full relative" />
                    </div>
                </div>

                {/* Daily Sales Card */}
                <div className="mb-6 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h4 className="text-blue-700 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                                Daily Sales
                            </h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Today&apos;s Performance</p>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-black text-gray-900">$1,240</div>
                            <div className="flex items-center gap-1 text-xs font-bold text-green-600">
                                <TrendingUp className="w-3 h-3" />
                                +12.5% from yesterday
                            </div>
                        </div>
                    </div>

                    {/* Mini chart */}
                    <div className="flex items-end justify-between h-16">
                        {dailyData.map((value, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div
                                    className="w-4 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-500 group-hover:opacity-80"
                                    style={{ height: `${value / 2}px` }}
                                />
                                <span className="text-[8px] text-gray-500 mt-1">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Monthly Sales Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h4 className="text-blue-700 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                                Monthly Sales
                            </h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">30-day Overview</p>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-black text-gray-900">$24,580</div>
                            <div className="flex items-center gap-1 text-xs font-bold text-green-600">
                                <TrendingUp className="w-3 h-3" />
                                +8.2% from last month
                            </div>
                        </div>
                    </div>

                    {/* Progress bar with milestones */}
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs font-bold text-gray-600">
                            <span>Target: $30,000</span>
                            <span>82%</span>
                        </div>
                        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full relative"
                                style={{ width: '82%' }}
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-600 rounded-full" />
                            </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-500">
                            <span>Start</span>
                            <span>Mid</span>
                            <span>Target</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Today's Views Card with particle animation
export function TodaysViewsCard() {
    const viewsData = [65, 80, 95, 110, 120, 115, 120];

    return (
        <div className="group h-full bg-gradient-to-br from-white to-indigo-50/30 rounded-3xl p-8 shadow-2xl border border-indigo-100 relative overflow-hidden">
            {/* Particle animation */}
            <div className="absolute inset-0">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-gradient-to-r from-indigo-400/30 to-blue-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: `${4 + Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Page Views</p>
                        <h3 className="text-2xl font-black text-gray-900 mt-1">Today&apos;s Performance</h3>
                    </div>
                    <div className="relative">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
                            <Target className="w-7 h-7 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center animate-pulse">
                            <Sparkles className="w-3 h-3 text-indigo-600" />
                        </div>
                    </div>
                </div>

                {/* Main number with animation */}
                <div className="relative mb-8">
                    <div className="text-center">
                        <div className="relative inline-block">
                            <span className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400 drop-shadow-lg">
                                120
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400 opacity-10 blur-xl rounded-full" />
                        </div>
                        <div className="flex items-center justify-center gap-2 mt-4">
                            <TrendingUp className="w-5 h-5 text-green-500 animate-bounce" />
                            <span className="text-sm font-bold text-green-600">+15.4% from yesterday</span>
                        </div>
                    </div>
                </div>

                {/* Mini chart */}
                <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-indigo-100/50">
                    <div className="flex items-end justify-between h-12">
                        {viewsData.map((value, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div
                                    className="w-3 bg-gradient-to-t from-indigo-400 to-blue-400 rounded-t-lg transition-all duration-300 group-hover:from-indigo-500 group-hover:to-blue-500"
                                    style={{ height: `${value / 3}px` }}
                                />
                                <span className="text-[8px] text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-medium">
                        <span>9 AM</span>
                        <span>12 PM</span>
                        <span>3 PM</span>
                        <span>6 PM</span>
                        <span>9 PM</span>
                        <span>Now</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Orders List with 3D effect
export function OrdersList() {
    const orders = [
        {
            label: 'New Order',
            value: 12,
            icon: "🆕",
            color: "from-blue-500 to-cyan-500",
            bgColor: "bg-blue-50",
            trend: 4
        },
        {
            label: 'Cancelled',
            value: 1,
            icon: "❌",
            color: "from-rose-500 to-pink-500",
            bgColor: "bg-rose-50",
            trend: -1
        },
        {
            label: 'On Delivery',
            value: 2,
            icon: "🚚",
            color: "from-amber-500 to-orange-500",
            bgColor: "bg-amber-50",
            trend: 0
        },
        {
            label: 'Delivered',
            value: 8,
            icon: "✅",
            color: "from-emerald-500 to-green-500",
            bgColor: "bg-emerald-50",
            trend: 3
        },
    ];

    return (
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-100 h-full relative overflow-hidden group">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/30 to-cyan-100/30 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900">Order Dashboard</h3>
                        <p className="text-sm text-gray-500 font-medium mt-1">Real-time order status tracking</p>
                    </div>
                    <div className="relative">
                        <div className="px-4 py-2 bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl">
                            <span className="text-xs font-black text-white uppercase tracking-widest">Live</span>
                        </div>
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                    </div>
                </div>

                {/* Stats grid with hover effects */}
                <div className="grid grid-cols-2 gap-5">
                    {orders.map((item, i) => (
                        <div
                            key={i}
                            className="group/card relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 cursor-pointer overflow-hidden"
                        >
                            {/* Hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50/30 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-14 h-14 rounded-2xl ${item.bgColor} flex items-center justify-center text-2xl shadow-lg group-hover/card:scale-110 transition-transform duration-300`}>
                                        {item.icon}
                                    </div>
                                    <div className={`px-3 py-1 rounded-full ${item.trend > 0 ? 'bg-green-50 text-green-700' : item.trend < 0 ? 'bg-rose-50 text-rose-700' : 'bg-gray-50 text-gray-700'}`}>
                                        <span className="text-xs font-black flex items-center gap-1">
                                            {item.trend > 0 ? '+' : ''}{item.trend !== 0 ? item.trend : '0'}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-4xl font-black text-gray-900 mb-2">{item.value}</p>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{item.label}</p>

                                {/* Progress indicator */}
                                <div className="mt-4">
                                    <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                                        <span>Progress</span>
                                        <span>{Math.floor((item.value / 12) * 100)}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                                            style={{ width: `${Math.floor((item.value / 12) * 100)}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary bar */}
                <div className="mt-8 p-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-white/70" />
                            <span className="text-sm font-bold text-white/90">Total Orders This Month</span>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-black text-white">23</p>
                            <p className="text-xs text-white/70">Across all statuses</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Enhanced Package Card with 3D tilt and particle effects
export function PackageCard() {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 15;
            const rotateX = (0.5 - y) * 15;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        };

        const handleMouseLeave = () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <div
            ref={cardRef}
            className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full text-white transition-transform duration-300"
        >
            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-cyan-400/20 to-transparent rounded-full blur-3xl" />

                {/* Floating particles */}
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 w-full">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-bold text-sm uppercase tracking-[0.3em] text-white/90">Current Plan</h3>
                            <p className="text-xs text-white/70">Premium subscription</p>
                        </div>
                    </div>
                    <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl">
                        <span className="text-xs font-black text-white">ACTIVE</span>
                    </div>
                </div>

                {/* Diamond plan card */}
                <div className="relative mb-8 p-8 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
                    {/* Glowing border effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 via-purple-400/20 to-pink-400/20 rounded-3xl blur-xl -z-10" />

                    {/* Animated diamond */}
                    <div className="relative mb-6">
                        <div className="w-32 h-32 bg-gradient-to-tr from-white via-cyan-100 to-blue-100 rounded-full flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(255,255,255,0.5)] animate-float-slow">
                            <div className="text-5xl">💎</div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-full animate-spin-slow" />
                    </div>

                    <p className="text-3xl font-black mb-3 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                        Diamond Plan
                    </p>

                    {/* Features badges */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {[
                            { label: '10k Limit', icon: '⚡' },
                            { label: '20% Profit', icon: '📈' },
                            { label: '24/7 Support', icon: '🛡️' },
                            { label: 'API Access', icon: '🔌' },
                        ].map((feat, i) => (
                            <div key={i} className="px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">
                                <span className="text-xs font-medium text-white/90 flex items-center gap-1">
                                    {feat.icon} {feat.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Upgrade button with glow */}
                    <button className="relative group/btn w-full bg-gradient-to-r from-white to-cyan-100 text-gray-900 font-black py-4 px-6 rounded-xl hover:scale-105 transition-transform duration-300 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-white to-cyan-100 rounded-xl blur opacity-0 group-hover/btn:opacity-50 transition-opacity duration-300" />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Upgrade Level
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                    </button>
                </div>

                {/* Usage stats */}
                <div className="grid grid-cols-3 gap-4">
                    {[
                        { label: 'Used', value: '3.2K', color: 'text-white' },
                        { label: 'Remaining', value: '6.8K', color: 'text-cyan-300' },
                        { label: 'Expires', value: '30d', color: 'text-white/90' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <p className={`text-lg font-black ${stat.color}`}>{stat.value}</p>
                            <p className="text-xs text-white/70 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Enhanced Action Card with morphing background
interface ActionCardProps {
    title: string;
    icon: React.ReactNode;
    actionLabel?: string;
    actionType?: 'button' | 'add';
    color?: string;
    description?: string;
}

export function ActionCard({ title, icon, actionLabel, actionType, color = 'blue', description }: ActionCardProps) {
    const colorConfigs = {
        blue: {
            bg: 'from-blue-50 to-cyan-50',
            hover: 'hover:from-blue-100 hover:to-cyan-100',
            border: 'border-blue-100',
            button: 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700',
            glow: 'from-blue-400/20 to-cyan-400/20'
        },
        rose: {
            bg: 'from-rose-50 to-pink-50',
            hover: 'hover:from-rose-100 hover:to-pink-100',
            border: 'border-rose-100',
            button: 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700',
            glow: 'from-rose-400/20 to-pink-400/20'
        },
        emerald: {
            bg: 'from-emerald-50 to-green-50',
            hover: 'hover:from-emerald-100 hover:to-green-100',
            border: 'border-emerald-100',
            button: 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700',
            glow: 'from-emerald-400/20 to-green-400/20'
        },
        indigo: {
            bg: 'from-indigo-50 to-purple-50',
            hover: 'hover:from-indigo-100 hover:to-purple-100',
            border: 'border-indigo-100',
            button: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700',
            glow: 'from-indigo-400/20 to-purple-400/20'
        },
        amber: {
            bg: 'from-amber-50 to-orange-50',
            hover: 'hover:from-amber-100 hover:to-orange-100',
            border: 'border-amber-100',
            button: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700',
            glow: 'from-amber-400/20 to-orange-400/20'
        }
    };

    const config = colorConfigs[color as keyof typeof colorConfigs] || colorConfigs.blue;

    return (
        <div className={`group relative overflow-hidden bg-gradient-to-br ${config.bg} ${config.hover} border ${config.border} rounded-3xl p-8 flex flex-col items-center justify-between text-center transition-all duration-500 min-h-[260px] cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1`}>
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className={`absolute inset-0 bg-gradient-to-br ${config.glow} rounded-3xl blur-xl`} />
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -ml-20 -mb-20" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center">

                {/* Icon with floating animation */}
                <div className="mb-6 relative">
                    <div className={`absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <div className="relative transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                        {/* If it's the 'add' type, we might want a different icon presentation */}
                        {actionType === 'add' ? (
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500">
                                <Plus className={`w-10 h-10 ${color === 'indigo' ? 'text-indigo-600' : 'text-gray-900'} group-hover:text-indigo-500 transition-colors`} strokeWidth={3} />
                            </div>
                        ) : (
                            <div className="drop-shadow-sm">
                                {icon}
                            </div>
                        )}
                    </div>
                </div>

                {/* Title and description */}
                <h4 className="text-xl font-black text-gray-900 mb-2 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    {title}
                </h4>
                {description && (
                    <p className="text-sm text-gray-600 mb-6 font-medium max-w-[80%] mx-auto leading-relaxed">
                        {description}
                    </p>
                )}
            </div>

            {/* Action Area */}
            <div className="relative z-10 w-full mt-4">
                {actionType === 'button' && actionLabel && (
                    <button className={`relative ${config.button} w-full text-white font-bold py-3.5 px-6 rounded-xl text-sm shadow-md hover:shadow-lg transition-all duration-300 group/btn overflow-hidden`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                        <span className="relative flex items-center justify-center gap-2">
                            {actionLabel}
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                    </button>
                )}

                {actionType === 'add' && (
                    <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        Create New
                    </p>
                )}
            </div>

            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden pointer-events-none">
                <div className="absolute w-40 h-40 bg-gradient-to-bl from-white/30 to-transparent -top-20 -right-20 rounded-full" />
            </div>
        </div>
    );
}

// Add these CSS animations to your global styles
const styles = `
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes float-slow {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-10px) rotate(120deg);
  }
  66% {
    transform: translateY(5px) rotate(240deg);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

@keyframes movePattern {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 40px 40px;
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
`;

// Add styles to head
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}