'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, User, LogOut } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { useRouter } from 'next/navigation';
import { notificationStorage } from '@/lib/storage';

export default function Header() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [unreadCount, setUnreadCount] = React.useState(0);

    React.useEffect(() => {
        if (user) {
            const notifications = notificationStorage.getAll(user.id);
            const unread = notifications.filter(n => !n.read).length;
            setUnreadCount(unread);
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <header className="sticky top-0 z-30 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-6 py-4">
                {/* Search or breadcrumb could go here */}
                <div className="flex-1" />

                {/* Right side actions */}
                <div className="flex items-center gap-4">
                    {/* Theme toggle */}
                    <ThemeToggle />

                    {/* Notifications */}
                    <button
                        onClick={() => router.push('/notifications')}
                        className="relative p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </button>

                    {/* User menu */}
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {user?.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {user?.email}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => router.push('/profile')}
                                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                            >
                                <User size={20} />
                            </button>

                            <button
                                onClick={handleLogout}
                                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
