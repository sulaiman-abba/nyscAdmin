import { Activity, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'

const activityStats = [
  { label: 'Active staff', value: '1,245' },
  { label: 'Average session length', value: '42 min' },
  { label: 'Total platform logins', value: '8,102' },
]

export default function UserActivityReportsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-slate-600 dark:text-slate-400'>User activity</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Platform engagement insights</h2>
      </div>
      <div className='grid gap-4 lg:grid-cols-[1.5fr_0.8fr]'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Engagement summary</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            {activityStats.map((item) => (
              <div key={item.label} className='rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
                <p className='text-sm text-slate-500 dark:text-slate-400'>{item.label}</p>
                <p className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>{item.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Session pulse</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <div className='flex items-center gap-2 text-slate-600 dark:text-slate-400'>
                <Activity className='h-4 w-4 text-emerald-600' /> Live participation
              </div>
              <p className='mt-4 text-3xl font-semibold text-slate-950 dark:text-white'>73%</p>
              <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>of assigned users engaged this week.</p>
            </div>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <div className='flex items-center gap-2 text-slate-600 dark:text-slate-400'>
                <Clock className='h-4 w-4 text-emerald-600' /> Average access time
              </div>
              <p className='mt-4 text-3xl font-semibold text-slate-950 dark:text-white'>08:24</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
