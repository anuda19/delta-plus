import { cn } from '@/lib/utils';

/**
 * Badge component for labels and tags
 * @param {Object} props
 * @param {React.ReactNode} props.children - Badge content
 * @param {'default'|'success'|'warning'|'danger'|'info'} props.variant - Badge variant
 * @param {string} props.className - Additional CSS classes
 */
export function Badge({ children, variant = 'default', className, ...props }) {
  const variants = {
    default: 'bg-primary text-primary-foreground',
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-black',
    danger: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-smooth',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
