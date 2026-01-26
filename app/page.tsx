'use client';

import { useState } from 'react';
import Shell from '@/components/layout/Shell';
import { Menu, Bell } from 'lucide-react';
import {
    BlueStatCard,
    TotalSalesCard,
    StoreProfileCard,
    CategoryProductionList,
    SoldAmountCard,
    TodaysViewsCard,
    OrdersList,
    PackageCard,
    ActionCard
} from '@/components/dashboard/DashboardComponents';
import SalesStateChart from '@/components/dashboard/SalesStateChart';
import { Briefcase, Calendar, Settings, CreditCard } from 'lucide-react';

export default function DashboardPage() {
    return (
        <Shell>
            <div className="space-y-8 max-w-[1600px] mx-auto font-sans">

                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden p-2 -ml-2">
                            <Menu className="w-6 h-6 text-gray-700" />
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                        <div className="flex items-center gap-2">
                            <Bell className="w-6 h-6 text-gray-500" />
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-bold text-success-600">Guarantee Money :</p>
                            <p className="text-lg font-bold text-success-600">$0.00</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-gray-900">Ankita Collection</p>
                                <p className="text-xs text-gray-500">Seller</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-gray-200 p-0.5">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ankita" alt="Avatar" className="w-full h-full rounded-full bg-gray-50" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 1: Top Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                        <BlueStatCard
                            title="Products"
                            value="62"
                            icon={<Briefcase className="w-6 h-6 text-white" />}
                        />
                    </div>
                    <div className="lg:col-span-1">
                        <BlueStatCard
                            title="Total Order"
                            value="23"
                            icon={<Calendar className="w-6 h-6 text-white" />}
                        />
                    </div>
                    <div className="lg:col-span-2 row-span-2">
                        <StoreProfileCard />
                    </div>
                    <div className="lg:col-span-2">
                        <TotalSalesCard amount="$66709.04" />
                    </div>
                </div>

                {/* Row 2: Charts & Categories */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SalesStateChart />
                    <CategoryProductionList />
                </div>

                {/* Row 3: Sold Amount & Views */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up stagger-2">
                    <SoldAmountCard />
                    <TodaysViewsCard />
                </div>

                {/* Row 4: Orders & Packages */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up stagger-3">
                    <OrdersList />
                    <PackageCard />
                </div>

                {/* Row 5: Action Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up stagger-4">
                    <ActionCard
                        title="Money Withdraw"
                        icon={<div className="text-6xl">💸</div>}
                        actionLabel="Go to Withdraw"
                        actionType="button"
                        color="blue"
                    />
                    <ActionCard
                        title="Add New Product"
                        icon={<div className="text-6xl"></div>}
                        actionType="add"
                        color="indigo"
                    />
                    <ActionCard
                        title="Shop Setting"
                        icon={<div className="text-6xl">🏪</div>}
                        actionLabel="Go to Setting"
                        actionType="button"
                        color="rose"
                    />
                    <ActionCard
                        title="Payment Setting"
                        icon={<CreditCard className="w-16 h-16 text-emerald-500 fill-emerald-100" />}
                        actionLabel="Configure Now"
                        actionType="button"
                        color="emerald"
                    />
                </div>
            </div>

            {/* Ambient Background Elements - Restored */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
                <div className="absolute top-[20%] right-[20%] w-[200%] h-[200%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
            </div>
        </Shell>
    );
}

// Temporary Mock Data is handled inside components for now to match the static images request.
