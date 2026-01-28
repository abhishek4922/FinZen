'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import { PlusCircle, TrendingUp, Download, Upload } from 'lucide-react';
import { expenseStorage } from '@/lib/storage';
import { Expense } from '@/types';
import { formatCurrency, formatDate, getCategoryIcon } from '@/lib/utils';
import { calculateCategorySpending, generateInsights } from '@/lib/analytics';
import { budgetStorage } from '@/lib/storage';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const CATEGORIES = [
    { value: 'food', label: '🍔 Food & Dining' },
    { value: 'rent', label: '🏠 Rent & Housing' },
    { value: 'travel', label: '✈️ Travel & Transport' },
    { value: 'entertainment', label: '🎬 Entertainment' },
    { value: 'utilities', label: '💡 Utilities' },
    { value: 'shopping', label: '🛍️ Shopping' },
    { value: 'health', label: '⚕️ Health & Fitness' },
    { value: 'education', label: '📚 Education' },
    { value: 'other', label: '📦 Other' },
];

const PAYMENT_MODES = [
    { value: 'cash', label: '💵 Cash' },
    { value: 'card', label: '💳 Card' },
    { value: 'upi', label: '📱 UPI' },
    { value: 'bank_transfer', label: '🏦 Bank Transfer' },
    { value: 'other', label: '📦 Other' },
];

export default function ExpensesPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [categoryData, setCategoryData] = useState<any[]>([]);
    const [insights, setInsights] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        amount: '',
        category: 'food',
        description: '',
        date: new Date().toISOString().split('T')[0],
        paymentMode: 'card' as 'cash' | 'card' | 'upi' | 'bank_transfer' | 'other',
        notes: '',
    });

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            loadExpenses();
        }
    }, [user]);

    const loadExpenses = () => {
        if (user) {
            const userExpenses = expenseStorage.getAll(user.id);
            setExpenses(userExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

            const spending = calculateCategorySpending(userExpenses);
            setCategoryData(spending);

            const budgets = budgetStorage.getAll(user.id);
            const expenseInsights = generateInsights(userExpenses, budgets);
            setInsights(expenseInsights);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) return;

        expenseStorage.create(user.id, {
            amount: parseFloat(formData.amount),
            category: formData.category,
            description: formData.description,
            date: formData.date,
            paymentMode: formData.paymentMode,
            notes: formData.notes,
        });

        loadExpenses();
        setIsModalOpen(false);
        setFormData({
            amount: '',
            category: 'food',
            description: '',
            date: new Date().toISOString().split('T')[0],
            paymentMode: 'card',
            notes: '',
        });
    };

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
                            Expense Analyzer
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Track and analyze your spending patterns
                        </p>
                    </div>

                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        <PlusCircle size={20} className="mr-2" />
                        Add Expense
                    </Button>
                </div>

                {/* Insights */}
                {insights.length > 0 && (
                    <div className="space-y-3">
                        {insights.map((insight, index) => (
                            <Card key={index} className={`border-l-4 ${insight.severity === 'high' ? 'border-red-500' :
                                    insight.severity === 'medium' ? 'border-yellow-500' :
                                        'border-blue-500'
                                }`}>
                                <CardBody className="py-3">
                                    <div className="flex items-start gap-3">
                                        <TrendingUp className={`mt-0.5 ${insight.severity === 'high' ? 'text-red-500' :
                                                insight.severity === 'medium' ? 'text-yellow-500' :
                                                    'text-blue-500'
                                            }`} size={20} />
                                        <p className="text-sm text-gray-700 dark:text-gray-300">{insight.message}</p>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Pie Chart */}
                    <Card>
                        <CardBody>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Category Distribution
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
                                                label={(entry) => `${entry.percentage}%`}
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
                                    No data yet
                                </div>
                            )}
                        </CardBody>
                    </Card>

                    {/* Bar Chart */}
                    <Card>
                        <CardBody>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Top Categories
                            </h3>
                            {categoryData.length > 0 ? (
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={categoryData.slice(0, 5)}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="category" />
                                            <YAxis />
                                            <Tooltip formatter={(value: any) => formatCurrency(value)} />
                                            <Bar dataKey="amount" fill="#22c55e" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            ) : (
                                <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
                                    No data yet
                                </div>
                            )}
                        </CardBody>
                    </Card>
                </div>

                {/* Expense List */}
                <Card>
                    <CardBody>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Recent Expenses
                        </h3>

                        {expenses.length > 0 ? (
                            <div className="space-y-3">
                                {expenses.slice(0, 10).map((expense) => (
                                    <div
                                        key={expense.id}
                                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className="text-3xl">{getCategoryIcon(expense.category)}</span>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    {expense.description}
                                                </p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                                                    {expense.category} • {formatDate(expense.date)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {formatCurrency(expense.amount)}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                                {expense.paymentMode.replace('_', ' ')}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📊</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    No expenses yet
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Start tracking your expenses to see insights
                                </p>
                                <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                                    <PlusCircle size={20} className="mr-2" />
                                    Add Your First Expense
                                </Button>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>

            {/* Expense Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setFormData({
                        amount: '',
                        category: 'food',
                        description: '',
                        date: new Date().toISOString().split('T')[0],
                        paymentMode: 'card',
                        notes: '',
                    });
                }}
                title="Add Expense"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="number"
                        label="Amount"
                        placeholder="1000"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                    />

                    <Select
                        label="Category"
                        options={CATEGORIES}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />

                    <Input
                        type="text"
                        label="Description"
                        placeholder="Lunch at restaurant"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />

                    <Input
                        type="date"
                        label="Date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                    />

                    <Select
                        label="Payment Mode"
                        options={PAYMENT_MODES}
                        value={formData.paymentMode}
                        onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value as any })}
                    />

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="ghost"
                            className="flex-1"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" className="flex-1">
                            Add Expense
                        </Button>
                    </div>
                </form>
            </Modal>
        </DashboardLayout>
    );
}
