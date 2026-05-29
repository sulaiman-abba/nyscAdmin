import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'
import { motion, AnimatePresence } from 'framer-motion'

interface ShellProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  notifications: number
}

export function Shell({ theme, onToggleTheme, notifications }: ShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const breadcrumb = location.pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, ' '))

  return (
    <div className='min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100'>
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(false)} />
      <div className='md:pl-80'>
        <TopNav theme={theme} onToggleTheme={onToggleTheme} notifications={notifications} onOpenMenu={() => setSidebarOpen(true)} />
        <main className='mx-auto max-w-[1760px] px-4 pb-10 pt-6 md:px-6'>
          <div className='mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='text-xs uppercase tracking-[0.3em] text-emerald-600'>Admin Dashboard</p>
              <h1 className='mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-100'>NYSC Learning Institution</h1>
            </div>
            <div className='flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400'>
              <span>Home</span>
              {breadcrumb.map((crumb, index) => (
                <span key={index} className='capitalize'>
                  / {crumb}
                </span>
              ))}
            </div>
          </div>

          <AnimatePresence mode='wait'>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
