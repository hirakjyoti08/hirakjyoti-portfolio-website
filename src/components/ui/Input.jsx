import { forwardRef } from 'react';
import { cn } from '../../utils/utils';

const Input = forwardRef(({ 
  label, 
  error, 
  hint, 
  className = '', 
  id, 
  ...props 
}, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={cn(
          'w-full px-4 py-3 rounded-lg border bg-white dark:bg-dark-800',
          'text-dark-900 dark:text-dark-100 placeholder-dark-400 dark:placeholder-dark-500',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
          'transition-all duration-200',
          error 
            ? 'border-red-500 focus:ring-red-500' 
            : 'border-dark-300 dark:border-dark-700 hover:border-dark-400 dark:hover:border-dark-600',
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-dark-500 dark:text-dark-400">
          {hint}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;