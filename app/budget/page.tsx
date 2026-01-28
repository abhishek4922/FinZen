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
import ProgressBar from '@/components/ui/ProgressBar';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { budgetStorage } from '@/lib/storage';
import { Budget } from '@/types';
import { formatCurrency, getCategoryIcon } from '@/lib/utils';

const CATEGORIES = [
    { value: 'food', label: '🍔 Food & Dining' },
    { value: 'rent', label: '🏠 Rent & Housing' },
    { value: 'travel', label: '✈️ Travel & Transport' },
    { value: 'entertainment', label: '🎬 Entertainment' },
    { value: 'utilities', label: '💡 Utilities' },
    { value: 'shopping', label: '🛍️ Shopping' },
    { value: 'health', label: '⚕️ Health & Fitness' },
    { value: 'education', label: '📚 Education' },
    { value: 'savings', label: '💰 Savings' },
    { value: 'other', label: '📦 Other' },
];

export default function BudgetPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
    const [formData, setFormData] = useState({
        category: 'food',
        amount: '',
        period: 'monthly' as 'monthly' | 'yearly',
    });

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            loadBudgets();
        }
    }, [user]);

    const loadBudgets = () => {
        if (user) {
            const userBudgets = budgetStorage.getAll(user.id);
            setBudgets(userBudgets);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) return;

        const now = new Date();
        const startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
        const endDate = formData.period === 'monthly'
            ? new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0]
            : new Date(now.getFullYear(), 11, 31).toISOString().split('T')[0];

        if (editingBudget) {
            budgetStorage.update(editingBudget.id, {
                category: formData.category,
                amount: parseFloat(formData.amount),
                period: formData.period,
            });
        } else {
            budgetStorage.create(user.id, {
                category: formData.category,
                amount: parseFloat(formData.amount),
                period: formData.period,
                startDate,
                endDate,
            });
        }

        loadBudgets();
        setIsModalOpen(false);
        setEditingBudget(null);
        setFormData({ category: 'food', amount: '', period: 'monthly' });
    };

    const handleEdit = (budget: Budget) => {
        setEditingBudget(budget);
        setFormData({
            category: budget.category,
            amount: budget.amount.toString(),
            period: budget.period,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this budget?')) {
            budgetStorage.delete(id);
            loadBudgets();
        }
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
                            Budget Tracker
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Manage your category-wise budgets
                        </p>
                    </div>

                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        <PlusCircle size={20} className="mr-2" />
                        Create Budget
                    </Button>
                </div>

                {/* Budget Cards */}
                {budgets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {budgets.map((budget) => (
                            <Card key={budget.id} className="overflow-hidden">
                                <CardBody>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-3xl">{getCategoryIcon(budget.category)}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white capitalize">
                                                    {budget.category}
                                                </h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                                    {budget.period}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(budget)}
                                                className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(budget.id)}
                                                className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <ProgressBar
                                        value={budget.spent}
                                        max={budget.amount}
                                        showLabel={true}
                                    />

                                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Remaining</span>
                                            <span className={`font-semibold ${budget.spent > budget.amount
                                                    ? 'text-red-600 dark:text-red-400'
                                                    : 'text-green-600 dark:text-green-400'
                                                }`}>
                                                {formatCurrency(Math.max(0, budget.amount - budget.spent))}
                                            </span>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardBody className="text-center py-12">
                            <div className="text-6xl mb-4">💰</div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                No budgets yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Create your first budget to start tracking your spending
                            </p>
                            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                                <PlusCircle size={20} className="mr-2" />
                                Create Your First Budget
                            </Button>
                        </CardBody>
                    </Card>
                )}
            </div>

            {/* Budget Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingBudget(null);
                    setFormData({ category: 'food', amount: '', period: 'monthly' });
                }}
                title={editingBudget ? 'Edit Budget' : 'Create Budget'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select
                        label="Category"
                        options={CATEGORIES}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />

                    <Input
                        type="number"
                        label="Budget Amount"
                        placeholder="10000"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                    />

                    <Select
                        label="Period"
                        options={[
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'yearly', label: 'Yearly' },
                        ]}
                        value={formData.period}
                        onChange={(e) => setFormData({ ...formData, period: e.target.value as 'monthly' | 'yearly' })}
                    />

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="ghost"
                            className="flex-1"
                            onClick={() => {
                                setIsModalOpen(false);
                                setEditingBudget(null);
                                setFormData({ category: 'food', amount: '', period: 'monthly' });
                            }}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" className="flex-1">
                            {editingBudget ? 'Update' : 'Create'} Budget
                        </Button>
                    </div>
                </form>
            </Modal>
        </DashboardLayout>
    );
}
