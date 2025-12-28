import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  showDot?: boolean;
  variant?: 'default' | 'outline';
}

/**
 * Badge component for labels and tags
 *
 * @component Server Component
 * @param showDot - Show animated dot indicator
 * @param variant - 'default' | 'outline'
 */
export function Badge({
  className,
  showDot = false,
  variant = 'default',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-medium tracking-wider uppercase',
        {
          'text-[var(--color-gray-500)]': variant === 'default',
          'rounded-full border border-[var(--color-gray-300)] px-3 py-1': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {showDot && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]"></span>
        </span>
      )}
      {children}
    </span>
  );
}
