import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
}

export const Badge = ({ className, variant = 'blue', ...props }: BadgeProps) => {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide border',
                {
                    'bg-google-blue-50 text-google-blue border-google-blue/20': variant === 'blue',
                    'bg-google-green-50 text-google-green border-google-green/20': variant === 'green',
                    'bg-google-red-50 text-google-red border-google-red/20': variant === 'red',
                    'bg-google-yellow-50 text-yellow-800 border-google-yellow/20': variant === 'yellow',
                    'bg-purple-50 text-purple-700 border-purple-200': variant === 'purple',
                },
                className
            )}
            {...props}
        />
    );
};
