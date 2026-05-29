import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type ToastType = 'success' | 'error' | 'info'

export type Toast = {
  id: string
  title: string
  description?: string
  type: ToastType
  duration?: number
}

export type ToastOptions = {
  description?: string
  type?: ToastType
  duration?: number
}

interface ToastContextValue {
  toasts: Toast[]
  addToast: (toast: Toast) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)
let toastEmitter: ((toast: Toast) => void) | null = null

export function toast(title: string, options: ToastOptions = {}) {
  const newToast: Toast = {
    id: typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title,
    description: options.description,
    type: options.type ?? 'info',
    duration: options.duration ?? 5000,
  }

  toastEmitter?.(newToast)
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((toast: Toast) => {
    setToasts((current) => [...current, toast])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  useEffect(() => {
    toastEmitter = addToast
    return () => {
      if (toastEmitter === addToast) {
        toastEmitter = null
      }
    }
  }, [addToast])

  useEffect(() => {
    if (toasts.length === 0) {
      return
    }

    const timers = toasts.map((toast) => {
      return window.setTimeout(() => {
        removeToast(toast.id)
      }, toast.duration ?? 5000)
    })

    return () => {
      timers.forEach(window.clearTimeout)
    }
  }, [removeToast, toasts])

  const value = useMemo(
    () => ({ toasts, addToast, removeToast }),
    [addToast, removeToast, toasts],
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
