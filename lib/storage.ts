import {
    User,
    Budget,
    Expense,
    Subscription,
    Notification,
    BudgetAlert
} from '@/types';
import { generateId } from './utils';

// Storage keys
const STORAGE_KEYS = {
    USER: 'finance_user',
    BUDGETS: 'finance_budgets',
    EXPENSES: 'finance_expenses',
    SUBSCRIPTIONS: 'finance_subscriptions',
    NOTIFICATIONS: 'finance_notifications',
    BUDGET_ALERTS: 'finance_budget_alerts',
} as const;

// Helper to safely access localStorage
const getStorage = () => {
    if (typeof window !== 'undefined') {
        return window.localStorage;
    }
    return null;
};

// Generic storage functions
function getItem<T>(key: string): T | null {
    const storage = getStorage();
    if (!storage) return null;

    const item = storage.getItem(key);
    if (!item) return null;

    try {
        return JSON.parse(item) as T;
    } catch {
        return null;
    }
}

function setItem<T>(key: string, value: T): void {
    const storage = getStorage();
    if (!storage) return;

    storage.setItem(key, JSON.stringify(value));
}

function removeItem(key: string): void {
    const storage = getStorage();
    if (!storage) return;

    storage.removeItem(key);
}

// User operations
export const userStorage = {
    get: (): User | null => getItem<User>(STORAGE_KEYS.USER),

    set: (user: User): void => setItem(STORAGE_KEYS.USER, user),

    remove: (): void => removeItem(STORAGE_KEYS.USER),

    create: (email: string, password: string, name: string): User => {
        const user: User = {
            id: generateId(),
            email,
            name,
            createdAt: new Date().toISOString(),
        };
        setItem(STORAGE_KEYS.USER, user);
        return user;
    },
};

// Budget operations
export const budgetStorage = {
    getAll: (userId: string): Budget[] => {
        const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
        return budgets.filter(b => b.userId === userId);
    },

    getById: (id: string): Budget | null => {
        const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
        return budgets.find(b => b.id === id) || null;
    },

    create: (userId: string, data: Omit<Budget, 'id' | 'userId' | 'spent' | 'createdAt'>): Budget => {
        const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
        const budget: Budget = {
            ...data,
            id: generateId(),
            userId,
            spent: 0,
            createdAt: new Date().toISOString(),
        };
        budgets.push(budget);
        setItem(STORAGE_KEYS.BUDGETS, budgets);
        return budget;
    },

    update: (id: string, data: Partial<Budget>): Budget | null => {
        const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
        const index = budgets.findIndex(b => b.id === id);
        if (index === -1) return null;

        budgets[index] = { ...budgets[index], ...data };
        setItem(STORAGE_KEYS.BUDGETS, budgets);
        return budgets[index];
    },

    delete: (id: string): boolean => {
        const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
        const filtered = budgets.filter(b => b.id !== id);
        if (filtered.length === budgets.length) return false;

        setItem(STORAGE_KEYS.BUDGETS, filtered);
        return true;
    },
};

// Expense operations
export const expenseStorage = {
    getAll: (userId: string): Expense[] => {
        const expenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        return expenses.filter(e => e.userId === userId);
    },

    getById: (id: string): Expense | null => {
        const expenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        return expenses.find(e => e.id === id) || null;
    },

    create: (userId: string, data: Omit<Expense, 'id' | 'userId' | 'createdAt'>): Expense => {
        const expenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        const expense: Expense = {
            ...data,
            id: generateId(),
            userId,
            createdAt: new Date().toISOString(),
        };
        expenses.push(expense);
        setItem(STORAGE_KEYS.EXPENSES, expenses);

        // Update budget spent amount
        updateBudgetSpent(userId, data.category, data.amount);

        return expense;
    },

    update: (id: string, data: Partial<Expense>): Expense | null => {
        const expenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        const index = expenses.findIndex(e => e.id === id);
        if (index === -1) return null;

        const oldExpense = expenses[index];
        expenses[index] = { ...oldExpense, ...data };
        setItem(STORAGE_KEYS.EXPENSES, expenses);

        // Recalculate budget if category or amount changed
        if (data.category || data.amount) {
            recalculateBudgetSpent(oldExpense.userId, oldExpense.category);
            if (data.category && data.category !== oldExpense.category) {
                recalculateBudgetSpent(oldExpense.userId, data.category);
            }
        }

        return expenses[index];
    },

    delete: (id: string): boolean => {
        const expenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        const expense = expenses.find(e => e.id === id);
        if (!expense) return false;

        const filtered = expenses.filter(e => e.id !== id);
        setItem(STORAGE_KEYS.EXPENSES, filtered);

        // Recalculate budget
        recalculateBudgetSpent(expense.userId, expense.category);

        return true;
    },

    bulkCreate: (userId: string, expenses: Omit<Expense, 'id' | 'userId' | 'createdAt'>[]): Expense[] => {
        const existingExpenses = getItem<Expense[]>(STORAGE_KEYS.EXPENSES) || [];
        const newExpenses = expenses.map(data => ({
            ...data,
            id: generateId(),
            userId,
            createdAt: new Date().toISOString(),
        }));

        existingExpenses.push(...newExpenses);
        setItem(STORAGE_KEYS.EXPENSES, existingExpenses);

        // Recalculate all budgets
        const categories = [...new Set(expenses.map(e => e.category))];
        categories.forEach(category => recalculateBudgetSpent(userId, category));

        return newExpenses;
    },
};

// Subscription operations
export const subscriptionStorage = {
    getAll: (userId: string): Subscription[] => {
        const subscriptions = getItem<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS) || [];
        return subscriptions.filter(s => s.userId === userId);
    },

    getById: (id: string): Subscription | null => {
        const subscriptions = getItem<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS) || [];
        return subscriptions.find(s => s.id === id) || null;
    },

    create: (userId: string, data: Omit<Subscription, 'id' | 'userId' | 'createdAt'>): Subscription => {
        const subscriptions = getItem<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS) || [];
        const subscription: Subscription = {
            ...data,
            id: generateId(),
            userId,
            createdAt: new Date().toISOString(),
        };
        subscriptions.push(subscription);
        setItem(STORAGE_KEYS.SUBSCRIPTIONS, subscriptions);
        return subscription;
    },

    update: (id: string, data: Partial<Subscription>): Subscription | null => {
        const subscriptions = getItem<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS) || [];
        const index = subscriptions.findIndex(s => s.id === id);
        if (index === -1) return null;

        subscriptions[index] = { ...subscriptions[index], ...data };
        setItem(STORAGE_KEYS.SUBSCRIPTIONS, subscriptions);
        return subscriptions[index];
    },

    delete: (id: string): boolean => {
        const subscriptions = getItem<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS) || [];
        const filtered = subscriptions.filter(s => s.id !== id);
        if (filtered.length === subscriptions.length) return false;

        setItem(STORAGE_KEYS.SUBSCRIPTIONS, filtered);
        return true;
    },
};

// Notification operations
export const notificationStorage = {
    getAll: (userId: string): Notification[] => {
        const notifications = getItem<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
        return notifications.filter(n => n.userId === userId).sort((a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    },

    create: (userId: string, data: Omit<Notification, 'id' | 'userId' | 'createdAt'>): Notification => {
        const notifications = getItem<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
        const notification: Notification = {
            ...data,
            id: generateId(),
            userId,
            createdAt: new Date().toISOString(),
        };
        notifications.push(notification);
        setItem(STORAGE_KEYS.NOTIFICATIONS, notifications);
        return notification;
    },

    markAsRead: (id: string): boolean => {
        const notifications = getItem<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
        const index = notifications.findIndex(n => n.id === id);
        if (index === -1) return false;

        notifications[index].read = true;
        setItem(STORAGE_KEYS.NOTIFICATIONS, notifications);
        return true;
    },

    markAllAsRead: (userId: string): void => {
        const notifications = getItem<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
        const updated = notifications.map(n =>
            n.userId === userId ? { ...n, read: true } : n
        );
        setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
    },
};

// Helper functions
function updateBudgetSpent(userId: string, category: string, amount: number): void {
    const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
    const budget = budgets.find(b => b.userId === userId && b.category === category);

    if (budget) {
        budget.spent += amount;
        setItem(STORAGE_KEYS.BUDGETS, budgets);

        // Check for budget alerts
        checkBudgetAlerts(budget);
    }
}

function recalculateBudgetSpent(userId: string, category: string): void {
    const budgets = getItem<Budget[]>(STORAGE_KEYS.BUDGETS) || [];
    const budget = budgets.find(b => b.userId === userId && b.category === category);

    if (budget) {
        const expenses = expenseStorage.getAll(userId);
        const categoryExpenses = expenses.filter(e => e.category === category);
        budget.spent = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
        setItem(STORAGE_KEYS.BUDGETS, budgets);

        // Check for budget alerts
        checkBudgetAlerts(budget);
    }
}

function checkBudgetAlerts(budget: Budget): void {
    const percentage = (budget.spent / budget.amount) * 100;

    if (percentage >= 100) {
        notificationStorage.create(budget.userId, {
            type: 'budget_alert',
            title: 'Budget Exceeded!',
            message: `You've exceeded your ${budget.category} budget by ${formatCurrency(budget.spent - budget.amount)}`,
            read: false,
        });
    } else if (percentage >= 80) {
        notificationStorage.create(budget.userId, {
            type: 'budget_alert',
            title: 'Budget Warning',
            message: `You've used ${Math.round(percentage)}% of your ${budget.category} budget`,
            read: false,
        });
    }
}

function formatCurrency(amount: number): string {
    return `₹${amount.toLocaleString('en-IN')}`;
}
