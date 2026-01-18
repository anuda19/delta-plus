import { cn } from '@/lib/utils';

/**
 * Card component for content containers
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.glass - Use glassmorphism effect
 * @param {boolean} props.hover - Enable hover effect
 */
export function Card({ children, className, glass = false, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border shadow-sm',
        glass ? 'glass-card' : 'bg-card text-card-foreground',
        hover && 'hover:shadow-lg hover:-translate-y-1 transition-smooth cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * CardHeader component
 */
export function CardHeader({ children, className, ...props }) {
  return (
    <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * CardTitle component
 */
export function CardTitle({ children, className, ...props }) {
  return (
    <h3
      className={cn('text-2xl font-semibold leading-none tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

/**
 * CardDescription component
 */
export function CardDescription({ children, className, ...props }) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)} {...props}>
      {children}
    </p>
  );
}

/**
 * CardContent component
 */
export function CardContent({ children, className, ...props }) {
  return (
    <div className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * CardFooter component
 */
export function CardFooter({ children, className, ...props }) {
  return (
    <div className={cn('flex items-center p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
}
