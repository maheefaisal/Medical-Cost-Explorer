import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div
            className={cn(
                'rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-google transition-shadow p-6',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
