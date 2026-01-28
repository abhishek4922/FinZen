import React from 'react';

interface ProgressBarProps {
    value: number;
    max: number;
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({
    value,
    max,
    color = 'primary',
    showLabel = true,
    size = 'md'
}: ProgressBarProps) {
    const percentage = Math.min(Math.round((value / max) * 100), 100);

    const colors = {
        primary: 'bg-primary-600',
        secondary: 'bg-secondary-600',
        success: 'bg-green-600',
        warning: 'bg-yellow-600',
        danger: 'bg-red-600',
    };

    const sizes = {
        sm: 'h-2',
        md: 'h-3',
        lg: 'h-4',
    };

    // Auto-select color based on percentage
    const autoColor = percentage >= 100 ? 'danger' : percentage >= 80 ? 'warning' : color;

    return (
        <div className="w-full">
            {showLabel && (
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {percentage}%
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        ₹{value.toLocaleString('en-IN')} / ₹{max.toLocaleString('en-IN')}
                    </span>
                </div>
            )}
            <div className={`w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden ${sizes[size]}`}>
                <div
                    className={`${colors[autoColor]} ${sizes[size]} rounded-full transition-all duration-500 ease-out`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
