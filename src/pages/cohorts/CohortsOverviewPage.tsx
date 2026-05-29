import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { cohorts } from '../../data/mockData'

export default function CohortsOverviewPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Cohorts & departments</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Cohort overview and capacity</h2>
        </div>
        <Link to='/cohorts/new' className='inline-flex h-11 items-center justify-center rounded-2xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700'>Create new cohort</Link>
      </div>

      <Card>
        <CardHeader>
          <p className='font-semibold text-slate-900 dark:text-white'>Active cohorts</p>
          <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Track departments, intake periods and member counts.</p>
        </CardHeader>
        <CardContent className='space-y-4 overflow-x-auto'>
          <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            {cohorts.map((cohort) => (
              <div key={cohort.id} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <div className='flex items-start justify-between gap-3'>
                  <div>
                    <p className='text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400'>{cohort.department}</p>
                    <h3 className='mt-2 text-xl font-semibold text-slate-950 dark:text-white'>{cohort.name}</h3>
                    <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Intake: {cohort.intake}</p>
                  </div>
                  <Badge variant={cohort.status === 'Active' ? 'success' : 'warning'}>{cohort.status}</Badge>
                </div>
                <div className='mt-6 flex items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300'>
                  <div>
                    <p className='text-xs uppercase tracking-[0.3em] text-slate-400'>Members</p>
                    <p className='mt-2 text-3xl font-semibold text-slate-950 dark:text-white'>{cohort.members}</p>
                  </div>
                  <Link
                    to={`/cohorts/${cohort.id}`}
                    className='inline-flex h-9 items-center rounded-2xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50'
                  >
                    Manage
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
