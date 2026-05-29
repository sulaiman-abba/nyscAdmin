import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import type { ReactNode } from 'react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
  children?: ReactNode
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  children,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={cn('w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-950')}
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.96 }}
          >
            <div className='space-y-3'>
              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600'>Confirmation</p>
                <h3 className='mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100'>{title}</h3>
              </div>
              <p className='text-sm leading-6 text-slate-600 dark:text-slate-400'>{description}</p>
              {children}
            </div>
            <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end'>
              <Button variant='outline' onClick={onCancel} className='w-full sm:w-auto'>
                {cancelText}
              </Button>
              <Button variant='primary' onClick={onConfirm} className='w-full sm:w-auto'>
                {confirmText}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
