'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    ShoppingCart,
    Package,
    CreditCard,
    Wallet,
    ShieldCheck,
    Menu,
    X,
    LogOut,
    ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const sidebarItems = [
    { name: 'Resellers', href: '/admin', icon: Users },
    { name: 'Products', href: '/admin/products', icon: ShoppingBag },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Packages', href: '/admin/packages', icon: Package },
    { name: 'Money Withdraw', href: '/admin/withdraw', icon: CreditCard },
    { name: 'Money Recharge', href: '/admin/recharge', icon: Wallet },
    { name: 'Guarantee Money', href: '/admin/guarantee', icon: ShieldCheck },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const getPageTitle = (path: string) => {
        if (path === '/admin') return 'Resellers Management';
        if (path.includes('/products')) return 'Products Management';
        if (path.includes('/orders')) return 'Orders Management';
        if (path.includes('/packages')) return 'Packages Management';
        if (path.includes('/withdraw')) return 'Withdraw Management';
        if (path.includes('/recharge')) return 'Recharge Management';
        if (path.includes('/guarantee')) return 'Guarantee Management';
        return 'Admin Dashboard';
    };

    return (
        <div className="h-screen bg-gray-50 flex font-sans overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }}
                className={clsx(
                    "fixed lg:static inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-gray-100 shadow-2xl lg:shadow-none transform transition-transform duration-300 lg:translate-x-0 flex flex-col h-full",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Logo Section */}
                <div className="p-8 pb-6 flex items-center justify-between lg:justify-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-purple-500/30">
                        A
                    </div>
                    <span className="text-2xl font-bold text-gray-900 tracking-tight">
                        Admin
                    </span>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-500 p-2 hover:bg-gray-100 rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                <div className="px-8 py-2">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Menu</p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-2 space-y-2">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={clsx(
                                    "flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? "text-white shadow-lg shadow-purple-500/25"
                                        : "text-gray-500 hover:bg-purple-50 hover:text-purple-700"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}

                                <div className="flex items-center gap-4 relative z-10">
                                    <Icon
                                        size={20}
                                        className={clsx(
                                            "transition-colors",
                                            isActive ? "text-white" : "text-gray-400 group-hover:text-purple-600"
                                        )}
                                        strokeWidth={isActive ? 2.5 : 2}
                                    />
                                    <span className={clsx(
                                        "font-medium tracking-wide",
                                        isActive ? "font-bold" : "font-medium"
                                    )}>
                                        {item.name}
                                    </span>
                                </div>

                                {!isActive && (
                                    <ChevronRight size={16} className="text-gray-300 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout Section */}
                <div className="p-6 border-t border-gray-50">
                    <button className="flex items-center gap-3 w-full px-5 py-4 rounded-2xl text-rose-600 bg-rose-50 hover:bg-rose-100 hover:text-rose-700 transition-all duration-300 font-medium group">
                        <div className="p-2 bg-rose-100 rounded-lg group-hover:bg-white transition-colors">
                            <LogOut size={18} />
                        </div>
                        <span>Logout Account</span>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50/50">
                {/* Desktop Navbar */}
                <header style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)' }} className="hidden lg:flex bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 py-5 items-center justify-between sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                            {getPageTitle(pathname)}
                        </h1>
                    </div>
                    {/* Placeholder for right side actions if needed */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Admin`} alt="Admin" />
                        </div>
                    </div>
                </header>

                {/* Mobile Header */}
                <header className="lg:hidden bg-white/80 backdrop-blur-md border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-30">
                    <button onClick={() => setIsOpen(true)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                        <Menu size={24} />
                    </button>
                    <span className="font-bold text-gray-900 text-lg">{getPageTitle(pathname)}</span>
                    <div className="w-10" /> {/* Spacer */}
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
                    {/* Background decoration */}
                    <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-200/20 blur-[120px]" />
                        <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-200/20 blur-[120px]" />
                    </div>
                    <div className="relative z-10 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
