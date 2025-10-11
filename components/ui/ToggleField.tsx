/**
 * Shared UI Components - Toggle Switch
 * Reusable toggle/switch component
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface ToggleFieldProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function ToggleField({
  label,
  value,
  onChange,
  description,
  disabled = false,
  className,
}: ToggleFieldProps) {
  return (
    <div className={cn('flex items-start justify-between', className)}>
      <div className="flex-1">
        <label className="block text-xs font-medium text-gray-700">{label}</label>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => !disabled && onChange(!value)}
        disabled={disabled}
        className={cn(
          'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent',
          'transition-colors duration-200 ease-in-out',
          'focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          value ? 'bg-purple-500' : 'bg-gray-200'
        )}
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0',
            'transition duration-200 ease-in-out',
            value ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
    </div>
  );
}
