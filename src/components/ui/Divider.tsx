'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  length?: 'short' | 'medium' | 'long' | 'full';
  variant?: 'default' | 'gold' | 'terracotta' | 'sage' | 'dashed' | 'dotted';
  label?: string;
  labelPosition?: 'left' | 'center' | 'right';
}

export const Divider = forwardRef<HTMLHRElement, DividerProps>(
  (
    {
      className,
      orientation = 'horizontal',
      length = 'medium',
      variant = 'default',
      label,
      labelPosition = 'center',
      ...props
    },
    ref
  ) => {
    const orientationStyles = {
      horizontal: 'w-full h-[1px]',
      vertical: 'h-full w-[1px]',
    };

    const lengthStyles = {
      short: orientation === 'horizontal' ? 'w-24' : 'h-24',
      medium: orientation === 'horizontal' ? 'w-48' : 'h-48',
      long: orientation === 'horizontal' ? 'w-72' : 'h-72',
      full: orientation === 'horizontal' ? 'w-full' : 'h-full',
    };

    const variantStyles = {
      default: 'bg-border',
      gold: 'bg-gradient-gold',
      terracotta: 'bg-gradient-terracotta',
      sage: 'bg-gradient-sage',
      dashed: 'bg-border border-t-[1px] border-dashed',
      dotted: 'bg-border border-t-[1px] border-dotted',
    };

    if (label) {
      return (
        <div
          className={cn('flex items-center gap-4', orientation === 'vertical' && 'flex-col', className)}
          role="separator"
          aria-orientation={orientation}
          {...props}
        >
          <hr
            ref={ref}
            className={cn(
              'flex-1',
              orientationStyles[orientation],
              lengthStyles[length],
              variantStyles[variant]
            )}
            aria-hidden="true"
          />
          <span className={cn('text-caption text-text-muted whitespace-nowrap flex-shrink-0', orientation === 'vertical' && 'writing-mode-vertical-rl')}>
            {label}
          </span>
          <hr
            className={cn(
              'flex-1',
              orientationStyles[orientation],
              lengthStyles[length],
              variantStyles[variant]
            )}
            aria-hidden="true"
          />
        </div>
      );
    }

    return (
      <hr
        ref={ref}
        className={cn(
          orientationStyles[orientation],
          lengthStyles[length],
          variantStyles[variant],
          className
        )}
        role="separator"
        aria-orientation={orientation}
        {...props}
      />
    );
  }
);

Divider.displayName = 'Divider';

export interface SectionDividerProps extends HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export const SectionDivider = forwardRef<HTMLDivElement, SectionDividerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex items-center gap-6', className)}
        {...props}
      >
        <Divider variant="gold" length="medium" />
        {children && (
          <span className="text-caption text-text-muted uppercase tracking-wider">
            {children}
          </span>
        )}
        <Divider variant="gold" length="medium" />
      </div>
    );
  }
);

SectionDivider.displayName = 'SectionDivider';