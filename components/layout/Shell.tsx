'use client';

import { useState } from 'react';
import Navigation from './Navigation';
import { LayoutDashboard, Menu, Bell, Search, LogOut, ChevronDown } from 'lucide-react';

export default function Shell({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#E0E7FF] via-[#EDE9FE] to-[#F3E8FF] relative custom-scrollbar">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-[60] lg:hidden transition-all duration-500"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed top-0 left-0 bottom-0 z-[70] w-[280px] bg-white border-r border-gray-100 
                transform transition-all duration-300 ease-in-out lg:translate-x-0
                ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
            `}>
                <div className="flex flex-col h-full">
                    {/* Brand Section */}
                    <div className="h-20 flex items-center px-8 border-b border-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="relative flex items-center justify-center w-10 h-10 bg-primary-600 rounded-xl shadow-primary-200 shadow-lg">
                                <LayoutDashboard className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-gray-900">SmartSeller</h1>
                                <p className="text-[10px] font-semibold text-primary-600 tracking-wider uppercase">Pro Account</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Section */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar scroll-smooth py-4">
                        <Navigation />
                    </div>

                    {/* Footer / Profile Section */}
                    <div className="p-4 border-t border-gray-50">
                        <button
                            onClick={() => {
                                // Clear any auth data (adjust key if needed)
                                localStorage.removeItem('userInfo');
                                localStorage.removeItem('token');
                                // Redirect to login
                                window.location.href = '/login';
                            }}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group text-left"
                        >
                            <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-700 font-bold border-2 border-white shadow-sm">
                                DS
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-semibold text-gray-900 truncate">Demo Store</p>
                                <p className="text-xs text-gray-500 truncate">general@manager.com</p>
                            </div>
                            <LogOut className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="lg:pl-[280px] flex flex-col min-h-screen transition-all duration-300">
                {/* Top Header */}
                <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-[50] flex items-center justify-between px-6 lg:px-10">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 -ml-2 hover:bg-gray-100 rounded-lg lg:hidden transition-colors"
                    >
                        <Menu className="w-6 h-6 text-gray-600" />
                    </button>

                    <div className="hidden md:flex items-center flex-1 max-w-xl">
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-200 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-all">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden md:hidden">
                            {/* Mobile Profile Placeholder */}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 lg:p-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
