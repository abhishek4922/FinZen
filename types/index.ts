// User types
export interface User {
    id: string;
    email: string;
    name: string;
    createdAt: string;
}

// Budget types
export interface Budget {
    id: string;
    userId: string;
    category: string;
    amount: number;
    spent: number;
    period: 'monthly' | 'yearly';
    startDate: string;
    endDate: string;
    createdAt: string;
}

export interface BudgetAlert {
    id: string;
    budgetId: string;
    type: 'warning' | 'danger';
    threshold: number;
    message: string;
    createdAt: string;
    read: boolean;
}

// Expense types
export interface Expense {
    id: string;
    userId: string;
    amount: number;
    category: string;
    description: string;
    date: string;
    paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'other';
    notes?: string;
    createdAt: string;
}

export interface ExpenseCategory {
    name: string;
    icon: string;
    color: string;
}

export interface ExpenseInsight {
    type: 'overspending' | 'trend' | 'suggestion';
    category?: string;
    message: string;
    severity: 'low' | 'medium' | 'high';
}

// Subscription types
export interface Subscription {
    id: string;
    userId: string;
    name: string;
    cost: number;
    billingCycle: 'monthly' | 'yearly';
    category: string;
    renewalDate: string;
    status: 'active' | 'cancelled';
    description?: string;
    createdAt: string;
}

export interface SubscriptionCategory {
    name: string;
    icon: string;
    color: string;
}

// Notification types
export interface Notification {
    id: string;
    userId: string;
    type: 'budget_alert' | 'subscription_renewal' | 'expense_reminder' | 'insight';
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
    actionUrl?: string;
}

// Analytics types
export interface CategorySpending {
    category: string;
    amount: number;
    percentage: number;
    color: string;
}

export interface MonthlyTrend {
    month: string;
    income: number;
    expenses: number;
    savings: number;
}

export interface DashboardStats {
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;
    budgetUtilization: number;
    activeSubscriptions: number;
    upcomingPayments: number;
}

// Form types
export interface LoginFormData {
    email: string;
    password: string;
}

export interface SignupFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface BudgetFormData {
    category: string;
    amount: number;
    period: 'monthly' | 'yearly';
    startDate: string;
}

export interface ExpenseFormData {
    amount: number;
    category: string;
    description: string;
    date: string;
    paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'other';
    notes?: string;
}

export interface SubscriptionFormData {
    name: string;
    cost: number;
    billingCycle: 'monthly' | 'yearly';
    category: string;
    renewalDate: string;
    description?: string;
}

// Filter types
export interface DateRange {
    startDate: string;
    endDate: string;
}

export interface ExpenseFilters {
    categories?: string[];
    paymentModes?: string[];
    dateRange?: DateRange;
    minAmount?: number;
    maxAmount?: number;
}

// Chart data types
export interface PieChartData {
    name: string;
    value: number;
    color: string;
}

export interface LineChartData {
    date: string;
    amount: number;
}

export interface BarChartData {
    month: string;
    amount: number;
}
