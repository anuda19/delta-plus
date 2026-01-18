import { cn } from '@/lib/utils';

/**
 * Textarea component for multi-line text input
 * @param {Object} props
 * @param {string} props.className - Additional CSS classes
 */
export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background transition-smooth',
        'placeholder:text-muted-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}
