import { ClipboardList, Search } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { auditLog } from '../data/mockData'

export default function AuditPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Audit trail</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Review recent admin actions</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Audit log feed</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Search actions, timestamps and affected records.</p>
          </div>
          <div className='flex items-center gap-3'>
            <Button variant='secondary' size='sm'>
              <Search className='mr-2 h-4 w-4' /> Search log
            </Button>
            <Button variant='primary' size='sm'>Export</Button>
          </div>
        </CardHeader>
        <CardContent className='space-y-4'>
          {auditLog.map((entry) => (
            <div key={entry.id} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <p className='text-sm font-semibold text-slate-900 dark:text-white'>{entry.action}</p>
                  <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>{entry.record}</p>
                </div>
                <div className='text-sm text-slate-500 dark:text-slate-400'>{entry.date}</div>
              </div>
              <div className='mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400'>
                <ClipboardList className='h-4 w-4 text-emerald-600' />
                <span>{entry.user}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
