import { forwardRef } from 'react';
import { cn } from '../../utils/utils';

const Badge = forwardRef(({ 
  children, 
  className = '', 
  variant = 'default', 
  size = 'md',
  dot = false,
  dotColor,
  ...props 
}, ref) => {
  const variants = {
    default: 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-300',
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    outline: 'border border-dark-300 dark:border-dark-600 bg-transparent',
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1 text-sm',
  };
  
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            dotColor || (variant === 'primary' && 'bg-primary-500'),
            variant === 'success' && 'bg-green-500',
            variant === 'warning' && 'bg-yellow-500',
            variant === 'danger' && 'bg-red-500',
            variant === 'default' && 'bg-dark-400'
          )}
        />
      )}
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;