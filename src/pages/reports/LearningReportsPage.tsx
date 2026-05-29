import { BarChart3, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Button } from '../../components/ui/button'

export default function LearningReportsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Learning reports</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Enrollment and course effectiveness</h2>
      </div>
      <div className='grid gap-4 xl:grid-cols-[1.5fr_0.8fr]'>
        <Card>
          <CardHeader className='flex items-center justify-between gap-3'>
            <div>
              <p className='font-semibold text-slate-900 dark:text-white'>Enrollment overview</p>
              <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Trends in course registration and completion.</p>
            </div>
            <Button variant='secondary'>Filter dates</Button>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <div className='flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400'>
                <BookOpen className='h-4 w-4 text-emerald-600' /> Enrollment by cohort
              </div>
              <div className='mt-5 grid gap-3'>
                {['Cohort 12: 124', 'Cohort 11: 98', 'Cohort 10: 87'].map((line) => (
                  <div key={line} className='flex items-center justify-between rounded-3xl bg-white p-4 dark:bg-slate-950'>
                    <p>{line}</p>
                    <span className='text-sm text-slate-500 dark:text-slate-400'>Stable</span>
                  </div>
                ))}
              </div>
            </div>
            <div className='rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
              <p className='text-sm font-semibold text-slate-900 dark:text-white'>Completion drop-off</p>
              <div className='mt-4 space-y-4'>
                {['Module 1: 98%', 'Module 2: 92%', 'Module 3: 84%', 'Module 4: 70%'].map((entry) => (
                  <div key={entry} className='space-y-1'>
                    <div className='flex items-center justify-between text-sm text-slate-700 dark:text-slate-300'>
                      <span>{entry.split(':')[0]}</span>
                      <span>{entry.split(':')[1].trim()}</span>
                    </div>
                    <div className='h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                      <div className='h-full rounded-full bg-emerald-500' style={{ width: entry.split(':')[1].trim() }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Performance snapshot</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <div className='flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400'>
                <BarChart3 className='h-4 w-4 text-emerald-600' /> Average assessment success
              </div>
              <p className='mt-4 text-3xl font-semibold text-slate-950 dark:text-white'>81%</p>
            </div>
            <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Active learners this week</p>
              <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>1,382</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
