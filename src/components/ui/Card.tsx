'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  image?: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | 'golden';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      image,
      imageAlt,
      title,
      description,
      footer,
      hover = false,
      padding = 'md',
      aspectRatio = 'landscape',
      children,
      ...props
    },
    ref
  ) => {
    const aspectRatioStyles = {
      square: 'aspect-square',
      video: 'aspect-video',
      portrait: 'aspect-[3/4]',
      landscape: 'aspect-[4/3]',
      golden: 'aspect-[1.618/1]',
    };

    const paddingStyles = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    return (
      <article
        ref={ref}
        className={cn(
          'card bg-surface-elevated overflow-hidden',
          hover && 'card-hover-lift',
          aspectRatioStyles[aspectRatio],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {image && (
          <div className={cn('relative w-full h-full', padding === 'none' ? 'absolute inset-0' : '-m-6 mb-6')}>
            <Image
              src={image}
              alt={imageAlt || title || ''}
              fill
              className={cn(
                'object-cover transition-transform duration-700 ease-out-expo',
                hover && 'group-hover:scale-105'
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
        <div className={cn('relative z-10', padding === 'none' && 'p-6')}>
          {title && (
            <h3 className="heading-subsection text-text-primary mb-2">{title}</h3>
          )}
          {description && (
            <p className="text-body text-text-secondary mb-4">{description}</p>
          )}
          {children}
          {footer && (
            <div className="mt-4 pt-4 border-t border-border-light">
              {footer}
            </div>
          )}
        </div>
      </article>
    );
  }
);

Card.displayName = 'Card';

export interface CardGridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

export const CardGrid = forwardRef<HTMLDivElement, CardGridProps>(
  ({ className, columns = 3, gap = 'md', children, ...props }, ref) => {
    const columnStyles = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    };

    const gapStyles = {
      sm: 'gap-4',
      md: 'gap-6',
      lg: 'gap-8',
      xl: 'gap-10',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'grid',
          columnStyles[columns],
          gapStyles[gap],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardGrid.displayName = 'CardGrid';