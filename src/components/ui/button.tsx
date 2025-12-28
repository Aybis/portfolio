import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import { forwardRef } from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-[family-name:var(--font-space-grotesk)] text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-dark)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-dark)] text-white border-2 border-[var(--color-dark)] rounded-full hover:bg-transparent hover:text-[var(--color-dark)]',
        outline:
          'bg-transparent text-[var(--color-dark)] border-2 border-[var(--color-dark)] rounded-full hover:bg-[var(--color-dark)] hover:text-white',
        ghost: 'hover:bg-[var(--color-gray-100)] rounded-lg',
        link: 'text-[var(--color-dark)] underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6 text-sm',
        lg: 'h-14 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Button component with multiple variants and sizes
 *
 * @component Server Component compatible
 * @param variant - 'primary' | 'outline' | 'ghost' | 'link'
 * @param size - 'sm' | 'md' | 'lg' | 'icon'
 * @param asChild - Render as child element (Radix Slot pattern)
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
