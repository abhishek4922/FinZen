import {
    Expense,
    Budget,
    Subscription,
    CategorySpending,
    MonthlyTrend,
    ExpenseInsight,
    DashboardStats
} from '@/types';
import { getCategoryColor } from './utils';

// Calculate category-wise spending
export function calculateCategorySpending(expenses: Expense[]): CategorySpending[] {
    const categoryMap = new Map<string, number>();

    expenses.forEach(expense => {
        const current = categoryMap.get(expense.category) || 0;
        categoryMap.set(expense.category, current + expense.amount);
    });

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    return Array.from(categoryMap.entries())
        .map(([category, amount]) => ({
            category,
            amount,
            percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
            color: getCategoryColor(category),
        }))
        .sort((a, b) => b.amount - a.amount);
}

// Calculate monthly trends
export function calculateMonthlyTrends(
    expenses: Expense[],
    months: number = 6
): MonthlyTrend[] {
    const trends: MonthlyTrend[] = [];
    const now = new Date();

    for (let i = months - 1; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);

        const monthExpenses = expenses.filter(e => {
            const expenseDate = new Date(e.date);
            return expenseDate >= monthStart && expenseDate <= monthEnd;
        });

        const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

        trends.push({
            month: date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
            income: 0, // This would come from income tracking feature
            expenses: totalExpenses,
            savings: 0 - totalExpenses,
        });
    }

    return trends;
}

// Generate smart insights
export function generateInsights(
    expenses: Expense[],
    budgets: Budget[]
): ExpenseInsight[] {
    const insights: ExpenseInsight[] = [];

    // Check for overspending categories
    const categorySpending = calculateCategorySpending(expenses);
    categorySpending.forEach(({ category, amount }) => {
        const budget = budgets.find(b => b.category === category);
        if (budget && amount > budget.amount) {
            insights.push({
                type: 'overspending',
                category,
                message: `You've overspent on ${category} by ₹${(amount - budget.amount).toLocaleString('en-IN')}`,
                severity: 'high',
            });
        }
    });

    // Identify spending trends
    const last30Days = expenses.filter(e => {
        const expenseDate = new Date(e.date);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        return expenseDate >= thirtyDaysAgo;
    });

    const previous30Days = expenses.filter(e => {
        const expenseDate = new Date(e.date);
        const sixtyDaysAgo = new Date();
        sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        return expenseDate >= sixtyDaysAgo && expenseDate < thirtyDaysAgo;
    });

    const currentTotal = last30Days.reduce((sum, e) => sum + e.amount, 0);
    const previousTotal = previous30Days.reduce((sum, e) => sum + e.amount, 0);

    if (currentTotal > previousTotal * 1.2) {
        insights.push({
            type: 'trend',
            message: `Your spending has increased by ${Math.round(((currentTotal - previousTotal) / previousTotal) * 100)}% compared to last month`,
            severity: 'medium',
        });
    } else if (currentTotal < previousTotal * 0.8) {
        insights.push({
            type: 'trend',
            message: `Great job! Your spending has decreased by ${Math.round(((previousTotal - currentTotal) / previousTotal) * 100)}% compared to last month`,
            severity: 'low',
        });
    }

    // Suggest budget optimizations
    const topCategories = categorySpending.slice(0, 3);
    topCategories.forEach(({ category, percentage }) => {
        if (percentage > 30) {
            insights.push({
                type: 'suggestion',
                category,
                message: `${category} accounts for ${percentage}% of your spending. Consider setting a budget to control this expense.`,
                severity: 'medium',
            });
        }
    });

    // Check for unusual expenses
    const avgExpense = expenses.length > 0
        ? expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length
        : 0;

    const unusualExpenses = last30Days.filter(e => e.amount > avgExpense * 3);
    if (unusualExpenses.length > 0) {
        insights.push({
            type: 'trend',
            message: `You have ${unusualExpenses.length} unusually large expense(s) this month`,
            severity: 'medium',
        });
    }

    return insights;
}

// Calculate dashboard statistics
export function calculateDashboardStats(
    expenses: Expense[],
    budgets: Budget[],
    subscriptions: Subscription[]
): DashboardStats {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    // Filter expenses for current month
    const monthExpenses = expenses.filter(e => new Date(e.date) >= monthStart);
    const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

    // Calculate total budget
    const totalBudget = budgets
        .filter(b => b.period === 'monthly')
        .reduce((sum, b) => sum + b.amount, 0);

    // Calculate budget utilization
    const budgetUtilization = totalBudget > 0
        ? Math.round((totalExpenses / totalBudget) * 100)
        : 0;

    // Count active subscriptions
    const activeSubscriptions = subscriptions.filter(s => s.status === 'active').length;

    // Count upcoming payments (next 7 days)
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    const upcomingPayments = subscriptions.filter(s => {
        if (s.status !== 'active') return false;
        const renewalDate = new Date(s.renewalDate);
        return renewalDate >= now && renewalDate <= nextWeek;
    }).length;

    return {
        totalIncome: 0, // This would come from income tracking feature
        totalExpenses,
        totalSavings: 0 - totalExpenses,
        budgetUtilization,
        activeSubscriptions,
        upcomingPayments,
    };
}

// Get expenses by date range
export function getExpensesByDateRange(
    expenses: Expense[],
    startDate: string,
    endDate: string
): Expense[] {
    const start = new Date(startDate);
    const end = new Date(endDate);

    return expenses.filter(e => {
        const expenseDate = new Date(e.date);
        return expenseDate >= start && expenseDate <= end;
    });
}

// Get expenses by category
export function getExpensesByCategory(
    expenses: Expense[],
    category: string
): Expense[] {
    return expenses.filter(e => e.category === category);
}

// Calculate average daily spending
export function calculateAverageDailySpending(expenses: Expense[]): number {
    if (expenses.length === 0) return 0;

    const dates = expenses.map(e => new Date(e.date).toDateString());
    const uniqueDays = new Set(dates).size;
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    return uniqueDays > 0 ? total / uniqueDays : 0;
}

// Get top spending categories
export function getTopSpendingCategories(
    expenses: Expense[],
    limit: number = 5
): CategorySpending[] {
    return calculateCategorySpending(expenses).slice(0, limit);
}

// Calculate subscription costs
export function calculateSubscriptionCosts(
    subscriptions: Subscription[]
): {
    monthly: number;
    yearly: number;
} {
    const activeSubscriptions = subscriptions.filter(s => s.status === 'active');

    const monthly = activeSubscriptions.reduce((sum, s) => {
        if (s.billingCycle === 'monthly') {
            return sum + s.cost;
        } else {
            return sum + (s.cost / 12);
        }
    }, 0);

    const yearly = activeSubscriptions.reduce((sum, s) => {
        if (s.billingCycle === 'yearly') {
            return sum + s.cost;
        } else {
            return sum + (s.cost * 12);
        }
    }, 0);

    return { monthly, yearly };
}

// Get upcoming subscription renewals
export function getUpcomingRenewals(
    subscriptions: Subscription[],
    days: number = 30
): Subscription[] {
    const now = new Date();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    return subscriptions
        .filter(s => {
            if (s.status !== 'active') return false;
            const renewalDate = new Date(s.renewalDate);
            return renewalDate >= now && renewalDate <= futureDate;
        })
        .sort((a, b) => new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime());
}
