import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'

const progressItems = [
  { module: 'Integrity workshop', completed: 100, score: '92%', time: '1h 20m' },
  { module: 'Verification scenario', completed: 85, score: '88%', time: '1h 05m' },
  { module: 'Final assessment', completed: 64, score: '72%', time: '45m' },
]

export default function StaffProgressDetailPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Staff progress</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Amina Yusuf learning summary</h2>
        </div>
        <div className='flex flex-wrap gap-3'>
          <Button>Download report</Button>
          <Button variant='outline'>Message staff</Button>
        </div>
      </div>
      <div className='grid gap-4 xl:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Module progress</p>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {progressItems.map((item) => (
                <div key={item.module} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/60 dark:bg-slate-900'>
                  <div className='flex items-center justify-between gap-3'>
                    <div>
                      <p className='font-medium text-slate-900 dark:text-white'>{item.module}</p>
                      <p className='text-sm text-slate-500 dark:text-slate-400'>Time spent: {item.time}</p>
                    </div>
                    <Badge variant={item.completed === 100 ? 'success' : 'warning'}>{item.completed}%</Badge>
                  </div>
                  <div className='mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                    <div className='h-full rounded-full bg-emerald-500' style={{ width: `${item.completed}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Certificate history</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <p className='font-semibold text-slate-900 dark:text-white'>Certificates earned</p>
              <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>4</p>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Latest certificate issued 12 May 2026.</p>
            </div>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <p className='text-sm font-semibold text-slate-900 dark:text-white'>Assessment average</p>
              <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>87%</p>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Average score across active coursework.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
