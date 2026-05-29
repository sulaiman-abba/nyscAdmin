import { cn } from '../../lib/utils'
import type { HTMLAttributes, ReactNode } from 'react'

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  message: string
  icon: ReactNode
}

export function EmptyState({ title, message, icon, className, ...props }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-8 py-10 text-center dark:border-slate-700 dark:bg-slate-950', className)} {...props}>
      <div className='text-4xl'>{icon}</div>
      <div>
        <h3 className='text-lg font-semibold text-slate-900 dark:text-slate-100'>{title}</h3>
        <p className='mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400'>{message}</p>
      </div>
    </div>
  )
}
