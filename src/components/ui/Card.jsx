import { forwardRef } from 'react';
import { cn } from '../../utils/utils';

const Card = forwardRef(({ 
  children, 
  className = '', 
  variant = 'default', 
  padding = 'md',
  hover = false,
  ...props 
}, ref) => {
  const variants = {
    default: 'bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-800',
    outlined: 'bg-transparent border-2 border-dark-200 dark:border-dark-700',
    elevated: 'bg-white dark:bg-dark-900 shadow-lg border-none',
    ghost: 'bg-transparent border-none',
  };
  
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  
  const hoverStyles = hover 
    ? 'transition-all duration-300 hover:shadow-lg hover:border-primary-500/50 dark:hover:border-primary-500/50' 
    : '';
  
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-xl',
        variants[variant],
        paddings[padding],
        hoverStyles,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export const CardHeader = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={cn('mb-4', className)} {...props}>
    {children}
  </div>
));

CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef(({ children, className = '', ...props }, ref) => (
  <h3 ref={ref} className={cn('text-xl font-bold text-dark-900 dark:text-dark-100', className)} {...props}>
    {children}
  </h3>
));

CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef(({ children, className = '', ...props }, ref) => (
  <p ref={ref} className={cn('mt-1 text-sm text-dark-500 dark:text-dark-400', className)} {...props}>
    {children}
  </p>
));

CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={cn(className)} {...props}>
    {children}
  </div>
));

CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={cn('mt-4 pt-4 border-t border-dark-200 dark:border-dark-800', className)} {...props}>
    {children}
  </div>
));

CardFooter.displayName = 'CardFooter';

export default Card;