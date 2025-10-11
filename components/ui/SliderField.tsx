/**
 * Shared UI Components - Slider
 * Reusable range slider with labels
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  minLabel?: string;
  maxLabel?: string;
  showValue?: boolean;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 0.1,
  minLabel,
  maxLabel,
  showValue = true,
  description,
  disabled = false,
  className,
}: SliderFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label className="block text-xs font-medium text-gray-700">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        disabled={disabled}
        className={cn(
          'w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer',
          'disabled:cursor-not-allowed disabled:opacity-50',
          '[&::-webkit-slider-thumb]:appearance-none',
          '[&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4',
          '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500',
          '[&::-webkit-slider-thumb]:cursor-pointer',
          '[&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4',
          '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-purple-500',
          '[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer'
        )}
      />
      {(minLabel || maxLabel || showValue) && (
        <div className="flex justify-between text-xs text-gray-500">
          {minLabel && <span>{minLabel}</span>}
          {showValue && <span className="font-medium">{value}</span>}
          {maxLabel && <span>{maxLabel}</span>}
        </div>
      )}
      {description && (
        <p className="text-xs text-gray-500">{description}</p>
      )}
    </div>
  );
}
