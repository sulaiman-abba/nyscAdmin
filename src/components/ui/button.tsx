import { cn } from '../../lib/utils'
import type { ButtonHTMLAttributes } from 'react'
import { forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'brand'
  size?: 'sm' | 'md'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
          variant === 'primary' && 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700',
          variant === 'secondary' && 'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200',
          variant === 'outline' && 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
          variant === 'ghost' && 'bg-transparent text-slate-700 hover:bg-slate-100',
          variant === 'brand' && 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700',
          size === 'sm' && 'h-9 px-3 text-sm',
          size === 'md' && 'h-11 px-4 text-sm',
          className,
        )}
        {...props}
      />
    )
  },
)

Button.displayName = 'Button'
