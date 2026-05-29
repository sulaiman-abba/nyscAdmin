import { ShieldAlert } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

const sessions = [
  { id: 'FS-101', staff: 'Michael Ade', course: 'Verification Basics', date: '2026-05-25', flag: 'Identity mismatch', status: 'Pending' },
  { id: 'FS-102', staff: 'Kemi Ogun', course: 'Integrity quiz', date: '2026-05-24', flag: 'Rapid submission', status: 'Approved' },
]

export default function FlaggedSessionsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Flagged sessions</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Review flagged course sessions</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Integrity queue</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Manage verification flags and approve or escalate cases.</p>
          </div>
          <Button variant='secondary'>Export list</Button>
        </CardHeader>
        <CardContent className='space-y-4'>
          {sessions.map((session) => (
            <div key={session.id} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <p className='font-semibold text-slate-900 dark:text-white'>{session.staff}</p>
                  <p className='text-sm text-slate-500 dark:text-slate-400'>{session.course} • {session.date}</p>
                </div>
                <Badge variant={session.status === 'Approved' ? 'success' : 'warning'}>{session.status}</Badge>
              </div>
              <div className='mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300'>
                <ShieldAlert className='h-4 w-4 text-emerald-600' />
                <span>{session.flag}</span>
              </div>
              <div className='mt-4 flex flex-wrap gap-3'>
                <Button variant='outline'>View details</Button>
                <Button variant='ghost'>Approve</Button>
                <Button variant='ghost'>Reject</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
