import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  size?: 'sm' | 'md' | 'lg';
  background?: 'default' | 'muted' | 'dark';
}

/**
 * Section component with consistent vertical spacing
 *
 * @component Server Component
 * @param size - Vertical padding size
 * @param background - Background color variant
 */
export function Section({
  className,
  size = 'lg',
  background = 'default',
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        {
          'py-16 md:py-20': size === 'sm',
          'py-20 md:py-28': size === 'md',
          'py-24 md:py-32': size === 'lg',
          'bg-[var(--color-bg)]': background === 'default',
          'bg-[var(--color-gray-100)]': background === 'muted',
          'bg-[var(--color-dark)] text-white': background === 'dark',
        },
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
