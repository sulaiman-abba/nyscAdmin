import { TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Badge } from '../components/ui/badge'

const flaggedSessions = [
  { staff: 'Michael Ade', course: 'Verification Basics', date: '2026-05-25', flag: 'Identity mismatch', status: 'Review' },
  { staff: 'Kemi Ogun', course: 'Integrity quiz', date: '2026-05-24', flag: 'Rapid submission', status: 'Approved' },
]

export default function VerificationPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Verification & integrity</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Flagged sessions and verification logs</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Flagged sessions</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Review integrity alerts before approval or escalation.</p>
          </div>
          <Link to='/verification/flagged' className='inline-flex h-11 items-center justify-center rounded-2xl bg-slate-50 px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'>Review queue</Link>
        </CardHeader>
        <CardContent className='space-y-4'>
          {flaggedSessions.map((item) => (
            <div key={item.staff} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <p className='text-lg font-semibold text-slate-950 dark:text-white'>{item.staff}</p>
                  <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>{item.course}</p>
                </div>
                <div className='flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400'>
                  <TrendingUp className='h-4 w-4 text-emerald-600' /> {item.date}
                </div>
              </div>
              <div className='mt-4 flex flex-wrap items-center justify-between gap-3'>
                <span className='rounded-3xl bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200'>
                  {item.flag}
                </span>
                <Badge variant={item.status === 'Approved' ? 'success' : 'warning'}>{item.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
