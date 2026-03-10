'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  compact?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ compact, className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`rounded border border-gray-300 bg-white text-sm outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
        compact ? 'px-2 py-1' : 'px-3 py-2'
      } ${className}`}
      {...props}
    />
  )
);

Input.displayName = 'Input';
