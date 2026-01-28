'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card, { CardBody } from '@/components/ui/Card';
import { User, Mail, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function ProfilePage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner" />
            </div>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-2xl">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Profile
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        Manage your account information
                    </p>
                </div>

                {/* Profile Card */}
                <Card>
                    <CardBody>
                        <div className="flex items-center gap-6 mb-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {user.name}
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 pt-6 border-t border-gray-200 dark:border-slate-700">
                            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                <User size={20} className="text-gray-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                                    <p className="font-medium">{user.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                <Mail size={20} className="text-gray-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                                    <p className="font-medium">{user.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                <Calendar size={20} className="text-gray-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Member Since</p>
                                    <p className="font-medium">{formatDate(user.createdAt, 'long')}</p>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>
        </DashboardLayout>
    );
}
