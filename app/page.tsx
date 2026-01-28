'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Wallet, TrendingUp, CreditCard, Shield, Zap, BarChart3 } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                                <Wallet className="text-white" size={24} />
                            </div>
                            <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                FinanceHub
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link href="/login">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link href="/signup">
                                <Button variant="primary">Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
                            Take Control of Your
                            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"> Financial Future</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 animate-slide-in">
                            Track budgets, analyze expenses, and manage subscriptions all in one beautiful, intuitive platform.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
                            <Link href="/signup">
                                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                    Start Free Today <ArrowRight className="ml-2" size={20} />
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                    Sign In
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image/Illustration */}
                    <div className="mt-16 relative">
                        <div className="absolute inset-0 gradient-mesh opacity-30 blur-3xl" />
                        <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-slate-700">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl">
                                    <div className="text-4xl font-bold text-primary-600 dark:text-primary-400">₹45,000</div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Monthly Budget</div>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-900/20 dark:to-secondary-800/20 rounded-xl">
                                    <div className="text-4xl font-bold text-secondary-600 dark:text-secondary-400">₹32,450</div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Total Expenses</div>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl">
                                    <div className="text-4xl font-bold text-green-600 dark:text-green-400">₹12,550</div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Savings</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                            Everything You Need to Manage Your Money
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Powerful features designed to simplify your financial life
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Budget Tracker */}
                        <div className="group p-8 bg-gradient-to-br from-primary-50 to-white dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 card-hover">
                            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Wallet className="text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Budget Tracker
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Set category-wise budgets, track spending in real-time, and get alerts when you're approaching limits.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                                    Monthly & yearly budgets
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                                    Category-wise tracking
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                                    Smart alerts at 80% & 100%
                                </li>
                            </ul>
                        </div>

                        {/* Expense Analyzer */}
                        <div className="group p-8 bg-gradient-to-br from-secondary-50 to-white dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 card-hover">
                            <div className="w-14 h-14 rounded-xl gradient-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <TrendingUp className="text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Expense Analyzer
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Visualize spending patterns with beautiful charts and get AI-powered insights to optimize your budget.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary-600" />
                                    Interactive charts & graphs
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary-600" />
                                    Smart spending insights
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary-600" />
                                    CSV import support
                                </li>
                            </ul>
                        </div>

                        {/* Subscription Manager */}
                        <div className="group p-8 bg-gradient-to-br from-accent-50 to-white dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 card-hover">
                            <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <CreditCard className="text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Subscription Manager
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Never miss a renewal. Track all your subscriptions, get reminders, and identify unused services.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-600" />
                                    Renewal reminders
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-600" />
                                    Calendar view
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-600" />
                                    Cost analysis
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center mx-auto mb-4">
                                <Shield className="text-primary-600 dark:text-primary-400" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Secure & Private</h3>
                            <p className="text-gray-600 dark:text-gray-300">Your financial data is encrypted and never shared</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-secondary-100 dark:bg-secondary-900/20 flex items-center justify-center mx-auto mb-4">
                                <Zap className="text-secondary-600 dark:text-secondary-400" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Lightning Fast</h3>
                            <p className="text-gray-600 dark:text-gray-300">Instant updates and real-time synchronization</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-900/20 flex items-center justify-center mx-auto mb-4">
                                <BarChart3 className="text-accent-600 dark:text-accent-400" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Smart Insights</h3>
                            <p className="text-gray-600 dark:text-gray-300">AI-powered recommendations to save more</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-gradient-to-r from-primary-600 to-secondary-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Transform Your Finances?
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Join thousands of users who are already taking control of their financial future
                    </p>
                    <Link href="/signup">
                        <Button variant="outline" size="lg" className="bg-white text-primary-600 hover:bg-gray-100 border-0">
                            Get Started for Free <ArrowRight className="ml-2" size={20} />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                                <Wallet className="text-white" size={20} />
                            </div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                FinanceHub
                            </span>
                        </div>

                        <p className="text-gray-600 dark:text-gray-400">
                            © 2024 FinanceHub. All rights reserved.
                        </p>

                        <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
                            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy</a>
                            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms</a>
                            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
