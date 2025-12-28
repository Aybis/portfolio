import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'section' | 'article' | 'main';
}

/**
 * Container component for consistent max-width and padding
 *
 * @component Server Component
 */
export function Container({ className, as: Tag = 'div', children, ...props }: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
