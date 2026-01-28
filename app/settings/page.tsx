'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/ThemeToggle';
import { Settings as SettingsIcon, Bell, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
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
                        Settings
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        Manage your preferences and account settings
                    </p>
                </div>

                {/* Appearance */}
                <Card>
                    <CardBody>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                                <SettingsIcon className="text-primary-600 dark:text-primary-400" size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Appearance
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    Customize how FinanceHub looks on your device
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-700 dark:text-gray-300">Theme</span>
                                    <ThemeToggle />
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardBody>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-secondary-100 dark:bg-secondary-900/20 flex items-center justify-center">
                                <Bell className="text-secondary-600 dark:text-secondary-400" size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Notifications
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    Manage your notification preferences
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Budget Alerts</span>
                                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Subscription Renewals</span>
                                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-700 dark:text-gray-300">Spending Insights</span>
                                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Privacy & Security */}
                <Card>
                    <CardBody>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                                <Shield className="text-green-600 dark:text-green-400" size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Privacy & Security
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    Your data is stored locally and never shared
                                </p>
                                <Button variant="outline" size="sm">
                                    Change Password
                                </Button>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Data Management */}
                <Card>
                    <CardBody>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                                <Database className="text-yellow-600 dark:text-yellow-400" size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Data Management
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    Export or delete your financial data
                                </p>
                                <div className="flex gap-3">
                                    <Button variant="outline" size="sm">
                                        Export Data
                                    </Button>
                                    <Button variant="danger" size="sm">
                                        Delete All Data
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>
        </DashboardLayout>
    );
}
