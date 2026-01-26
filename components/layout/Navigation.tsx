'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Box,
    Warehouse,
    ShoppingCart,
    Truck,
    Wallet,
    Users,
    FileText,
    Settings,
    Lock,
    ChevronRight,
    Circle
} from 'lucide-react';

const groups = [
    {
        name: 'General',
        items: [
            { name: 'Dashboard', href: '/', icon: LayoutDashboard },
            { name: 'Reports', href: '/reports', icon: FileText },
        ]
    },
    {
        name: 'Management',
        items: [
            { name: 'Product', href: '/products', icon: Box },
            { name: 'Storehouse', href: '/storehouse', icon: Warehouse },
            { name: 'Order', href: '/orders', icon: ShoppingCart },
            { name: 'Package', href: '/packages', icon: Truck },
            { name: 'Suppliers', href: '/suppliers', icon: Users },
        ]
    },
    {
        name: 'Accounts & Security',
        items: [
            { name: 'Money Withdraw', href: '/withdraw', icon: Wallet },
            { name: 'Shop Setting', href: '/settings', icon: Settings },
            { name: 'Transaction Password', href: '/password', icon: Lock },
        ]
    }
];

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-8 px-4 py-6">
            {groups.map((group) => (
                <div key={group.name} className="space-y-2">
                    <p className="px-4 text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-3 flex items-center gap-2">
                        {group.name}
                    </p>
                    <div className="space-y-1">
                        {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`relative flex items-center justify-between group px-4 py-2.5 rounded-xl font-medium transition-all duration-200 ${isActive
                                        ? 'bg-primary-50 text-primary-700'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center gap-3 relative z-10">
                                        <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'}`} strokeWidth={2} />
                                        <span className="text-sm">{item.name}</span>
                                    </div>

                                    {isActive && (
                                        <div className="w-1.5 h-1.5 bg-primary-600 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            ))}
        </nav>
    );
}
