'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Bell, CheckCheck } from 'lucide-react';
import { notificationStorage } from '@/lib/storage';
import { Notification } from '@/types';
import { formatDate } from '@/lib/utils';

export default function NotificationsPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            loadNotifications();
        }
    }, [user]);

    const loadNotifications = () => {
        if (user) {
            const userNotifications = notificationStorage.getAll(user.id);
            setNotifications(userNotifications);
        }
    };

    const handleMarkAsRead = (id: string) => {
        notificationStorage.markAsRead(id);
        loadNotifications();
    };

    const handleMarkAllAsRead = () => {
        if (user) {
            notificationStorage.markAllAsRead(user.id);
            loadNotifications();
        }
    };

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner" />
            </div>
        );
    }

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Notifications
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                        </p>
                    </div>

                    {unreadCount > 0 && (
                        <Button variant="outline" onClick={handleMarkAllAsRead}>
                            <CheckCheck size={20} className="mr-2" />
                            Mark All as Read
                        </Button>
                    )}
                </div>

                {/* Notifications List */}
                {notifications.length > 0 ? (
                    <div className="space-y-3">
                        {notifications.map((notification) => (
                            <Card
                                key={notification.id}
                                className={`${!notification.read ? 'border-l-4 border-primary-500' : ''} cursor-pointer`}
                                onClick={() => !notification.read && handleMarkAsRead(notification.id)}
                            >
                                <CardBody>
                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.type === 'budget_alert' ? 'bg-red-100 dark:bg-red-900/20' :
                                                notification.type === 'subscription_renewal' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                                                    'bg-blue-100 dark:bg-blue-900/20'
                                            }`}>
                                            <Bell className={`${notification.type === 'budget_alert' ? 'text-red-600 dark:text-red-400' :
                                                    notification.type === 'subscription_renewal' ? 'text-yellow-600 dark:text-yellow-400' :
                                                        'text-blue-600 dark:text-blue-400'
                                                }`} size={20} />
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h3 className={`font-semibold ${!notification.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                                        {notification.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        {notification.message}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                                                        {formatDate(notification.createdAt, 'relative')}
                                                    </p>
                                                </div>

                                                {!notification.read && (
                                                    <div className="w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400 mt-2" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardBody className="text-center py-12">
                            <div className="text-6xl mb-4">🔔</div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                No notifications yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                We'll notify you about budget alerts and subscription renewals
                            </p>
                        </CardBody>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
}
