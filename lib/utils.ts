import { type ClassValue, clsx } from 'clsx';

// Utility for merging class names
export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

// Format currency
export function formatCurrency(amount: number, currency: string = '₹'): string {
    return `${currency}${amount.toLocaleString('en-IN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    })}`;
}

// Format date
export function formatDate(date: string | Date, format: 'short' | 'long' | 'relative' = 'short'): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    if (format === 'relative') {
        return getRelativeTime(d);
    }

    if (format === 'long') {
        return d.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }

    return d.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

// Get relative time
export function getRelativeTime(date: Date): string {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return formatDate(date, 'short');
}

// Generate unique ID
export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Calculate percentage
export function calculatePercentage(value: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
}

// Get color for category
export function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        food: '#f59e0b',
        rent: '#3b82f6',
        travel: '#8b5cf6',
        entertainment: '#ec4899',
        utilities: '#06b6d4',
        shopping: '#f43f5e',
        health: '#10b981',
        education: '#6366f1',
        savings: '#22c55e',
        other: '#64748b',
        // Subscription categories
        ott: '#e11d48',
        software: '#0ea5e9',
        fitness: '#84cc16',
        music: '#a855f7',
    };

    return colors[category.toLowerCase()] || '#64748b';
}

// Get icon for category
export function getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
        food: '🍔',
        rent: '🏠',
        travel: '✈️',
        entertainment: '🎬',
        utilities: '💡',
        shopping: '🛍️',
        health: '⚕️',
        education: '📚',
        savings: '💰',
        other: '📦',
        // Subscription categories
        ott: '📺',
        software: '💻',
        fitness: '💪',
        music: '🎵',
    };

    return icons[category.toLowerCase()] || '📦';
}

// Validate email
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
export function validatePassword(password: string): {
    isValid: boolean;
    errors: string[];
} {
    const errors: string[] = [];

    if (password.length < 8) {
        errors.push('Password must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
        errors.push('Password must contain at least one number');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

// Get month name
export function getMonthName(monthIndex: number): string {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[monthIndex];
}

// Get days in month
export function getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
}

// Get date range for period
export function getDateRangeForPeriod(period: 'week' | 'month' | 'year'): {
    startDate: string;
    endDate: string;
} {
    const now = new Date();
    const endDate = now.toISOString().split('T')[0];

    let startDate: Date;

    switch (period) {
        case 'week':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
        case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
        case 'year':
            startDate = new Date(now.getFullYear(), 0, 1);
            break;
    }

    return {
        startDate: startDate.toISOString().split('T')[0],
        endDate,
    };
}

// Truncate text
export function truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;

    return function executedFunction(...args: Parameters<T>) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };

        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
