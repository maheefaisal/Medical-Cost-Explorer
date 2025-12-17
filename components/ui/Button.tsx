import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-sm font-medium transition-all shadow-none hover:shadow-google-hover active:shadow-none disabled:opacity-50 disabled:pointer-events-none tracking-wide',
                    {
                        // Primary: Google Blue
                        'bg-google-blue text-white hover:bg-blue-600': variant === 'primary',
                        // Secondary: Google Grey/White surface
                        'bg-white text-google-blue border border-gray-200 hover:bg-gray-50': variant === 'secondary',
                        // Outline: Blue border
                        'border border-google-blue text-google-blue hover:bg-blue-50': variant === 'outline',
                        // Ghost: Text only
                        'hover:bg-gray-100 text-gray-700': variant === 'ghost',

                        'px-4 py-2 text-sm h-9': size === 'sm',
                        'px-6 py-2.5 text-base h-11': size === 'md',
                        'px-8 py-3 text-lg h-14': size === 'lg',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';
