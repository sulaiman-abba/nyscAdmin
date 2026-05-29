import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

export default function FlaggedSessionDetailPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Flagged session</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Session FS-101 review</h2>
        </div>
        <div className='flex flex-wrap gap-3'>
          <Button variant='outline'>Escalate</Button>
          <Button>Approve</Button>
          <Button variant='secondary'>Reject</Button>
        </div>
      </div>
      <div className='grid gap-4 lg:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Verification logs</p>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='font-semibold text-slate-900 dark:text-white'>Match confidence</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>94%</p>
                <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Verified against approved identity and session data.</p>
              </div>
              <div className='space-y-3'>
                {['User activity reviewed', 'Location mismatch flagged', 'Device integrity verified'].map((entry) => (
                  <div key={entry} className='flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                    <ArrowRight className='h-4 w-4 text-emerald-600' />
                    <span className='text-sm text-slate-700 dark:text-slate-200'>{entry}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Review summary</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Session status</p>
              <div className='mt-3 flex items-center gap-3'>
                <ShieldCheck className='h-5 w-5 text-emerald-600' />
                <Badge variant='warning'>Pending review</Badge>
              </div>
              <p className='mt-3 text-sm text-slate-500 dark:text-slate-400'>Awaiting administrator approval for escalation or rejection.</p>
            </div>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Action log</p>
              <ul className='mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-200'>
                <li>2026-05-25 14:18 • Flagged for suspicious activity</li>
                <li>2026-05-25 14:22 • Verification scan initiated</li>
                <li>2026-05-25 14:30 • Review recommended</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
