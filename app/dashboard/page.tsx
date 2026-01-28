'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    CreditCard,
    PlusCircle,
    AlertCircle
} from 'lucide-react';
import { expenseStorage, budgetStorage, subscriptionStorage } from '@/lib/storage';
import { calculateDashboardStats, calculateCategorySpending } from '@/lib/analytics';
import { formatCurrency } from '@/lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function DashboardPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        totalSavings: 0,
        budgetUtilization: 0,
        activeSubscriptions: 0,
        upcomingPayments: 0,
    });
    const [categoryData, setCategoryData] = useState<any[]>([]);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            const expenses = expenseStorage.getAll(user.id);
            const budgets = budgetStorage.getAll(user.id);
            const subscriptions = subscriptionStorage.getAll(user.id);

            const dashboardStats = calculateDashboardStats(expenses, budgets, subscriptions);
            setStats(dashboardStats);

            const spending = calculateCategorySpending(expenses);
            setCategoryData(spending.slice(0, 5));
        }
    }, [user]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner" />
            </div>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Welcome back, {user.name}! 👋
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Here's your financial overview
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => router.push('/expenses')}>
                            <PlusCircle size={20} className="mr-2" />
                            Add Expense
                        </Button>
                        <Button variant="primary" onClick={() => router.push('/budget')}>
                            <Wallet size={20} className="mr-2" />
                            Manage Budget
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Total Expenses */}
                    <Card className="overflow-hidden">
                        <CardBody className="relative">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Total Expenses
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {formatCurrency(stats.totalExpenses)}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                        This month
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                                    <TrendingDown className="text-red-600 dark:text-red-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Budget Utilization */}
                    <Card className="overflow-hidden">
                        <CardBody className="relative">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Budget Used
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {stats.budgetUtilization}%
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                        Of total budget
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                                    <Wallet className="text-primary-600 dark:text-primary-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Active Subscriptions */}
                    <Card className="overflow-hidden">
                        <CardBody className="relative">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Subscriptions
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {stats.activeSubscriptions}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                        Active services
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-secondary-100 dark:bg-secondary-900/20 flex items-center justify-center">
                                    <CreditCard className="text-secondary-600 dark:text-secondary-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Upcoming Payments */}
                    <Card className="overflow-hidden">
                        <CardBody className="relative">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Upcoming
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {stats.upcomingPayments}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                        Next 7 days
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                                    <AlertCircle className="text-yellow-600 dark:text-yellow-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Category Spending */}
                    <Card>
                        <CardBody>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Spending by Category
                            </h3>
                            {categoryData.length > 0 ? (
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={categoryData}
                                                dataKey="amount"
                                                nameKey="category"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={80}
                                                label={(entry) => `${entry.category}: ${entry.percentage}%`}
                                            >
                                                {categoryData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={(value: any) => formatCurrency(value)} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            ) : (
                                <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
                                    No expense data yet. Start by adding expenses!
                                </div>
                            )}
                        </CardBody>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardBody>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Quick Actions
                            </h3>
                            <div className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.push('/expenses')}
                                >
                                    <PlusCircle size={20} className="mr-2" />
                                    Add New Expense
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.push('/budget')}
                                >
                                    <Wallet size={20} className="mr-2" />
                                    Create Budget
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.push('/subscriptions')}
                                >
                                    <CreditCard size={20} className="mr-2" />
                                    Add Subscription
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.push('/expenses')}
                                >
                                    <TrendingUp size={20} className="mr-2" />
                                    View Analytics
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
