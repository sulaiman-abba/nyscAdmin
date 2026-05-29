import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  BookOpen,
  ChartBar,
  ChevronDown,
  Home,
  Layers,
  ListChecks,
  ShieldCheck,
  Settings,
  Users,
  Zap,
  ClipboardList,
  Bell,
} from 'lucide-react'
import { cn } from '../../lib/utils'

const navSections = [
  {
    title: 'Overview',
    items: [
      { path: '/dashboard', label: 'Global Insights', icon: Home },
      { path: '/notifications', label: 'Inbox', icon: Bell },
    ]
  },
  {
    title: 'Enterprise Management',
    items: [
      { path: '/users', label: 'Staff Directory', icon: Users },
      {
        path: '/cohorts',
        label: 'Cohorts & Departments',
        icon: Layers,
        children: [
          { path: '/cohorts/new', label: 'Create cohort' },
          { path: '/cohorts/12', label: 'Cohort 12 overview' },
          { path: '/cohorts/12/assign', label: 'Assign course' },
        ],
      },
    ]
  },
  {
    title: 'L&D Modules',
    items: [
      {
        path: '/courses',
        label: 'Course Catalog',
        icon: BookOpen,
        children: [
          { path: '/courses/new', label: 'Create course' },
          { path: '/courses/1', label: 'Digital Integrity' },
          { path: '/courses/1/assignments', label: 'Manage assignments' },
          { path: '/courses/1/assessments', label: 'Create assessment' },
        ],
      },
      {
        path: '/progress',
        label: 'Performance Tracking',
        icon: ListChecks,
        children: [{ path: '/progress/1', label: 'Staff progress detail' }],
      },
    ]
  },
  {
    title: 'Compliance & Trust',
    items: [
      {
        path: '/verification',
        label: 'Verification Control',
        icon: ShieldCheck,
        children: [
          { path: '/verification/flagged', label: 'Flagged sessions' },
          { path: '/verification/flagged/FS-101', label: 'Review session FS-101' },
        ],
      },
      {
        path: '/certificates',
        label: 'Credentials',
        icon: Zap,
        children: [
          { path: '/certificates', label: 'Certificate registry' },
          { path: '/certificates/NYSC-9821', label: 'Certificate detail' },
        ],
      },
    ]
  },
  {
    title: 'System & Intelligence',
    items: [
      {
        path: '/reports',
        label: 'Business Intelligence',
        icon: ChartBar,
        children: [
          { path: '/reports/learning', label: 'Learning reports' },
          { path: '/reports/integrity', label: 'Integrity reports' },
          { path: '/reports/activity', label: 'Activity reports' },
        ],
      },
      { path: '/audit', label: 'Security Audit', icon: ClipboardList },
      { path: '/settings', label: 'Control Panel', icon: Settings },
    ]
  }
]

interface SidebarProps {
  open: boolean
  onToggle: () => void
}

export function Sidebar({ open, onToggle }: SidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>([])
  const location = useLocation()

  const activePath = location.pathname

  const memoizedSections = useMemo(
    () => 
      navSections.map(section => ({
        ...section,
        items: section.items.map(item => ({
          ...item,
          active: activePath.startsWith(item.path) || 
                  !!item.children?.some(child => activePath.startsWith(child.path))
        }))
      })),
    [activePath],
  )

  const toggleSection = (path: string) => {
    setOpenSections((previous) =>
      previous.includes(path) ? previous.filter((item) => item !== path) : [...previous, path],
    )
  }

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 flex w-20 flex-col border-r border-slate-200 bg-white shadow-sm transition-all duration-300 dark:border-slate-800 dark:bg-slate-950 md:w-80',
        open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      )}
    >
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-5 dark:border-slate-800 md:px-6'>
        <div className='space-y-1'>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700'>NYSC LMS</p>
          <p className='text-xs text-slate-500 dark:text-slate-400'>Admin Portal</p>
        </div>
        <button
          type='button'
          className='rounded-2xl bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden'
          onClick={onToggle}
        >
          <span className='sr-only'>Close menu</span>
          ×
        </button>
      </div>

      <nav className='flex-1 overflow-y-auto py-6 px-3 md:px-6'>
        {memoizedSections.map((section) => (
          <div key={section.title} className="mb-6">
            <h4 className="mb-2 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
              {section.title}
            </h4>
            <div className='space-y-1'>
              {section.items.map((item) => {
            const Icon = item.icon
            const isSectionOpen = openSections.includes(item.path) || item.active
            return (
              <div key={item.path}>
                <div className='flex items-center justify-between gap-2'>
                  <Link
                    to={item.path}
                    className={cn(
                      'group flex items-center gap-4 rounded-3xl px-4 py-3 text-sm font-medium transition-colors',
                      item.active
                        ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white',
                    )}
                  >
                    <Icon className='h-5 w-5 flex-none' />
                    <span className='hidden md:inline'>{item.label}</span>
                  </Link>
                  {item.children ? (
                    <button
                      type='button'
                      onClick={() => toggleSection(item.path)}
                      className='hidden rounded-full p-2 text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white md:inline-flex'
                    >
                      <ChevronDown
                        className={cn('h-4 w-4 transition-transform', isSectionOpen ? 'rotate-180' : 'rotate-0')}
                      />
                    </button>
                  ) : null}
                </div>
                {item.children && isSectionOpen ? (
                  <div className='space-y-1 px-8'>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={cn(
                          'block rounded-3xl px-4 py-2 text-sm transition-colors',
                          activePath.startsWith(child.path)
                            ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white',
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className='border-t border-slate-200 px-6 py-5 dark:border-slate-800'>
        <div className='rounded-3xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/20 dark:bg-slate-900 dark:text-emerald-200'>
          <p className='font-semibold'>NYSC Connect</p>
          <p className='mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400'>Latest platform updates and integrity alerts.</p>
        </div>
      </div>
    </aside>
  )
}
