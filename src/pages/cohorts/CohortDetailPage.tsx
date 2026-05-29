import { BookOpen, Users } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'

const members = [
  { name: 'Amina Yusuf', status: 'Active' },
  { name: 'Fatima Bello', status: 'Active' },
  { name: 'Michael Ade', status: 'Pending' },
]

export default function CohortDetailPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Cohort details</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Cohort 12 overview</h2>
        </div>
        <div className='flex flex-wrap gap-3'>
          <Button>Assign course</Button>
          <Button variant='secondary'>Send reminder</Button>
          <Button variant='outline'>Export roster</Button>
        </div>
      </div>

      <div className='grid gap-4 xl:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <div>
              <p className='font-semibold text-slate-900 dark:text-white'>Cohort summary</p>
              <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Member counts, progress and active course assignments.</p>
            </div>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-3'>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Members</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>124</p>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Assigned courses</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>8</p>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Completion</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>82%</p>
              </div>
            </div>

            <div className='grid gap-4 md:grid-cols-2'>
              <div className='rounded-3xl border border-slate-200/80 bg-white p-5 dark:border-slate-700/60 dark:bg-slate-950'>
                <div className='flex items-center gap-3'>
                  <Users className='h-5 w-5 text-emerald-600' />
                  <p className='font-semibold text-slate-900 dark:text-white'>Members</p>
                </div>
                <div className='mt-5 space-y-3'>
                  {members.map((member) => (
                    <div key={member.name} className='flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3 dark:bg-slate-900'>
                      <p>{member.name}</p>
                      <Badge variant={member.status === 'Active' ? 'success' : 'warning'}>{member.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-white p-5 dark:border-slate-700/60 dark:bg-slate-950'>
                <div className='flex items-center gap-3'>
                  <BookOpen className='h-5 w-5 text-emerald-600' />
                  <p className='font-semibold text-slate-900 dark:text-white'>Assigned courses</p>
                </div>
                <div className='mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400'>
                  <p>Leadership & Teamwork</p>
                  <p>Verification Basics</p>
                  <p>Compliance Standards</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Progress snapshot</p>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
                <div className='flex items-center justify-between gap-4'>
                  <p className='font-medium text-slate-900 dark:text-white'>Completion rate</p>
                  <p className='text-lg font-semibold text-emerald-600'>82%</p>
                </div>
                <div className='mt-4 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                  <div className='h-full w-4/5 rounded-full bg-emerald-500' />
                </div>
              </div>
              <div className='rounded-3xl bg-slate-50 p-5 dark:bg-slate-900'>
                <div className='flex items-center justify-between gap-4'>
                  <p className='font-medium text-slate-900 dark:text-white'>Certificates issued</p>
                  <p className='text-lg font-semibold text-slate-900 dark:text-white'>43</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
