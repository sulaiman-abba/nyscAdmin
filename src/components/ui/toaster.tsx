import { motion, AnimatePresence } from 'framer-motion'
import { useToast, type Toast } from '@/hooks/use-toast'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Toaster() {
  const { toasts } = useToast()

  return (
    <div className="fixed bottom-0 right-0 z-[100] flex flex-col gap-2 p-6 w-full max-w-[420px]">
      <AnimatePresence>
        {toasts.map((toast: Toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "flex items-start gap-4 rounded-3xl border p-4 shadow-xl backdrop-blur-md",
              toast.type === 'success' && "bg-emerald-50/90 border-emerald-200 dark:bg-emerald-950/90 dark:border-emerald-800",
              toast.type === 'error' && "bg-rose-50/90 border-rose-200 dark:bg-rose-950/90 dark:border-rose-800",
              toast.type === 'info' && "bg-slate-50/90 border-slate-200 dark:bg-slate-900/90 dark:border-slate-800"
            )}
          >
            <div className="mt-0.5">
              {toast.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
              {toast.type === 'error' && <AlertCircle className="h-5 w-5 text-rose-600" />}
              {toast.type === 'info' && <Info className="h-5 w-5 text-slate-600" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{toast.title}</p>
              {toast.description && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{toast.description}</p>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}