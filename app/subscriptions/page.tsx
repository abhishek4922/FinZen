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
import { PlusCircle, Calendar, DollarSign } from 'lucide-react';
import { subscriptionStorage } from '@/lib/storage';
import { Subscription } from '@/types';
import { formatCurrency, formatDate, getCategoryIcon } from '@/lib/utils';
import { calculateSubscriptionCosts, getUpcomingRenewals } from '@/lib/analytics';

const CATEGORIES = [
    { value: 'ott', label: '📺 OTT Platforms' },
    { value: 'software', label: '💻 Software' },
    { value: 'fitness', label: '💪 Fitness' },
    { value: 'music', label: '🎵 Music' },
    { value: 'utilities', label: '💡 Utilities' },
    { value: 'other', label: '📦 Other' },
];

export default function SubscriptionsPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [costs, setCosts] = useState({ monthly: 0, yearly: 0 });
    const [upcoming, setUpcoming] = useState<Subscription[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        cost: '',
        billingCycle: 'monthly' as 'monthly' | 'yearly',
        category: 'ott',
        renewalDate: '',
        description: '',
    });

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            loadSubscriptions();
        }
    }, [user]);

    const loadSubscriptions = () => {
        if (user) {
            const userSubscriptions = subscriptionStorage.getAll(user.id);
            setSubscriptions(userSubscriptions);

            const subscriptionCosts = calculateSubscriptionCosts(userSubscriptions);
            setCosts(subscriptionCosts);

            const upcomingRenewals = getUpcomingRenewals(userSubscriptions, 30);
            setUpcoming(upcomingRenewals);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) return;

        subscriptionStorage.create(user.id, {
            name: formData.name,
            cost: parseFloat(formData.cost),
            billingCycle: formData.billingCycle,
            category: formData.category,
            renewalDate: formData.renewalDate,
            status: 'active',
            description: formData.description,
        });

        loadSubscriptions();
        setIsModalOpen(false);
        setFormData({
            name: '',
            cost: '',
            billingCycle: 'monthly',
            category: 'ott',
            renewalDate: '',
            description: '',
        });
    };

    const handleCancel = (id: string) => {
        if (confirm('Are you sure you want to cancel this subscription?')) {
            subscriptionStorage.update(id, { status: 'cancelled' });
            loadSubscriptions();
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
                            Subscription Manager
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Track and manage your recurring subscriptions
                        </p>
                    </div>

                    <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                        <PlusCircle size={20} className="mr-2" />
                        Add Subscription
                    </Button>
                </div>

                {/* Cost Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardBody>
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Monthly Cost
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {formatCurrency(costs.monthly)}
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                                    <DollarSign className="text-primary-600 dark:text-primary-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    <Card>
                        <CardBody>
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        Yearly Cost
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {formatCurrency(costs.yearly)}
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-lg bg-secondary-100 dark:bg-secondary-900/20 flex items-center justify-center">
                                    <Calendar className="text-secondary-600 dark:text-secondary-400" size={24} />
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Upcoming Renewals */}
                {upcoming.length > 0 && (
                    <Card>
                        <CardBody>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Upcoming Renewals (Next 30 Days)
                            </h3>
                            <div className="space-y-3">
                                {upcoming.map((sub) => (
                                    <div
                                        key={sub.id}
                                        className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{getCategoryIcon(sub.category)}</span>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">{sub.name}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Renews on {formatDate(sub.renewalDate)}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {formatCurrency(sub.cost)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                )}

                {/* Subscription Cards */}
                {subscriptions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {subscriptions.map((subscription) => (
                            <Card key={subscription.id} className={subscription.status === 'cancelled' ? 'opacity-60' : ''}>
                                <CardBody>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-3xl">{getCategoryIcon(subscription.category)}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                                    {subscription.name}
                                                </h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                                    {subscription.category}
                                                </p>
                                            </div>
                                        </div>

                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${subscription.status === 'active'
                                                ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                                            }`}>
                                            {subscription.status}
                                        </span>
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Cost</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">
                                                {formatCurrency(subscription.cost)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Billing</span>
                                            <span className="text-gray-900 dark:text-white capitalize">
                                                {subscription.billingCycle}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Next Renewal</span>
                                            <span className="text-gray-900 dark:text-white">
                                                {formatDate(subscription.renewalDate, 'short')}
                                            </span>
                                        </div>
                                    </div>

                                    {subscription.status === 'active' && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="w-full"
                                            onClick={() => handleCancel(subscription.id)}
                                        >
                                            Cancel Subscription
                                        </Button>
                                    )}
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardBody className="text-center py-12">
                            <div className="text-6xl mb-4">💳</div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                No subscriptions yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Add your subscriptions to track renewals and costs
                            </p>
                            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                                <PlusCircle size={20} className="mr-2" />
                                Add Your First Subscription
                            </Button>
                        </CardBody>
                    </Card>
                )}
            </div>

            {/* Subscription Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setFormData({
                        name: '',
                        cost: '',
                        billingCycle: 'monthly',
                        category: 'ott',
                        renewalDate: '',
                        description: '',
                    });
                }}
                title="Add Subscription"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="text"
                        label="Subscription Name"
                        placeholder="Netflix, Spotify, etc."
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />

                    <Input
                        type="number"
                        label="Cost"
                        placeholder="499"
                        value={formData.cost}
                        onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                        required
                    />

                    <Select
                        label="Billing Cycle"
                        options={[
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'yearly', label: 'Yearly' },
                        ]}
                        value={formData.billingCycle}
                        onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as 'monthly' | 'yearly' })}
                    />

                    <Select
                        label="Category"
                        options={CATEGORIES}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />

                    <Input
                        type="date"
                        label="Next Renewal Date"
                        value={formData.renewalDate}
                        onChange={(e) => setFormData({ ...formData, renewalDate: e.target.value })}
                        required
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
                            Add Subscription
                        </Button>
                    </div>
                </form>
            </Modal>
        </DashboardLayout>
    );
}
