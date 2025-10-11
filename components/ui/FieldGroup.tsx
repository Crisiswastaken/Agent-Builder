/**
 * Shared UI Components - Field Group
 * Collapsible field group container
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FieldGroupProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
  className?: string;
}

export function FieldGroup({
  title,
  children,
  defaultOpen = true,
  collapsible = true,
  className,
}: FieldGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={cn('border-t border-gray-200 pt-4 mt-4', className)}>
      {collapsible ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors mb-3"
        >
          <span className="uppercase tracking-wide">{title}</span>
          {isOpen ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      ) : (
        <h3 className="text-xs font-medium text-gray-700 uppercase tracking-wide mb-3">
          {title}
        </h3>
      )}
      {(isOpen || !collapsible) && (
        <div className="space-y-4">{children}</div>
      )}
    </div>
  );
}
