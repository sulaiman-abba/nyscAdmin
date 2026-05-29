import { Bell, ChevronDown, Moon, Search, SunMedium } from 'lucide-react'
import { useMemo } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'

interface TopNavProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  notifications: number
  onOpenMenu: () => void
}

export function TopNav({ theme, onToggleTheme, notifications, onOpenMenu }: TopNavProps) {
  const themeLabel = useMemo(() => (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'), [theme])

  return (
    <header className='sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95'>
      <div className='mx-auto flex max-w-[1760px] items-center justify-between gap-4 px-4 py-4 md:px-6'>
        <button
          type='button'
          className='inline-flex items-center justify-center rounded-2xl bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden'
          onClick={onOpenMenu}
          aria-label='Open menu'
        >
          <span className='text-2xl'>☰</span>
        </button>
        <div className='flex-1 min-w-0'>
          <div className='relative'>
            <Search className='pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400' />
            <Input placeholder='Quick search modules or staff...' className='pl-11 pr-12' />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-[10px] text-slate-500 font-mono">⌘</kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-[10px] text-slate-500 font-mono">K</kbd>
            </div>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <Button variant='ghost' size='sm' className='rounded-full p-2' onClick={onToggleTheme} aria-label={themeLabel}>
            {theme === 'dark' ? <SunMedium className='h-4 w-4' /> : <Moon className='h-4 w-4' />}
          </Button>

          <button className='relative rounded-2xl bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'>
            <Bell className='h-5 w-5' />
            {notifications > 0 ? (
              <span className='absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[0.65rem] font-semibold text-white'>
                {notifications}
              </span>
            ) : null}
          </button>

          <button className='hidden items-center gap-3 rounded-3xl bg-slate-50 px-3 py-2 text-slate-700 transition hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:flex'>
            <span className='flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-600 text-white'>A</span>
            <div className='flex-col text-left'>
              <span className='text-sm font-semibold'>Admin Olufemi</span>
              <span className='text-xs text-slate-500 dark:text-slate-400'>Super Admin</span>
            </div>
            <ChevronDown className='h-4 w-4 text-slate-500 dark:text-slate-400' />
          </button>
        </div>
      </div>
    </header>
  )
}
