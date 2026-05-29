import { ShieldCheck, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

export default function IntegrityReportsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-slate-600 dark:text-slate-400'>Integrity reports</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Monitor compliance and incident trends</h2>
      </div>
      <div className='grid gap-4 lg:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Compliance incidents</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <div className='flex items-center gap-2 text-slate-600 dark:text-slate-400'>
                <ShieldCheck className='h-4 w-4 text-emerald-600' /> 5 reported incidents this month
              </div>
              <div className='mt-4 flex flex-wrap gap-3'>
                <Badge variant='outline'>Plagiarism</Badge>
                <Badge variant='outline'>Unauthorized access</Badge>
                <Badge variant='outline'>Data policy</Badge>
              </div>
            </div>
            <div className='space-y-3'>
              {[
                { label: 'Most common issue', value: 'Unauthorized access', status: 'High' },
                { label: 'Average resolution', value: '1.8 days', status: 'Stable' },
              ].map((item) => (
                <div key={item.label} className='rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950'>
                  <div className='flex items-center justify-between gap-3'>
                    <div>
                      <p className='text-sm text-slate-500 dark:text-slate-400'>{item.label}</p>
                      <p className='mt-1 text-lg font-semibold text-slate-950 dark:text-white'>{item.value}</p>
                    </div>
                    <Badge variant={item.status === 'High' ? 'danger' : 'default'}>{item.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Risk trend</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <div className='flex items-center gap-2 text-slate-600 dark:text-slate-400'>
                <TrendingDown className='h-4 w-4 text-emerald-600' /> Incident trend
              </div>
              <p className='mt-4 text-3xl font-semibold text-slate-950 dark:text-white'>-13%</p>
              <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Compared to the previous quarter.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
