import { ChartBar, Download, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { reportSummary } from '../../data/mockData'

const trendBlocks = [
  { label: 'Enrollment', value: '1,792', progress: 84 },
  { label: 'Completion rate', value: '87%', progress: 92 },
  { label: 'Flagged sessions', value: '12', progress: 28 },
]

export default function ReportsDashboardPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Reports & analytics</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Operational insights</h2>
        </div>
        <div className='flex flex-wrap gap-3'>
          <Button variant='outline'>Filter</Button>
          <Button>
            <Download className='mr-2 h-4 w-4' /> Export report
          </Button>
        </div>
      </div>

      <div className='grid gap-4 xl:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between gap-4'>
              <div>
                <p className='font-semibold text-slate-900 dark:text-white'>Analytics overview</p>
                <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Enrollment, engagement and integrity trends for the current period.</p>
              </div>
              <Button variant='secondary' size='sm'>
                <Filter className='mr-2 h-4 w-4' /> Apply filters
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className='grid gap-5 md:grid-cols-2'>
              {reportSummary.map((item) => (
                <div 
                  key={item.label} 
                  className='group rounded-3xl border border-slate-200/80 bg-slate-50 p-5 transition-all hover:border-emerald-200 hover:shadow-soft dark:border-slate-700/60 dark:bg-slate-900 dark:hover:border-emerald-900/30'
                >
                  <p className='text-sm font-medium text-slate-900 dark:text-white'>{item.label}</p>
                  <div className='mt-3 flex items-end justify-between gap-3'>
                    <p className='text-3xl font-semibold text-slate-950 dark:text-white'>{item.value}</p>
                    <span className='text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full'>{item.delta}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className='mt-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
              <div className='flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400'>
                <ChartBar className='h-4 w-4 text-emerald-600' />
                Platform engagement and completion over the last 30 days.
              </div>
              <div className='mt-6 grid gap-4'>
                {trendBlocks.map((block) => (
                  <div key={block.label}>
                    <div className='flex items-center justify-between text-sm font-medium text-slate-900 dark:text-white'>
                      <span>{block.label}</span>
                      <span>{block.value}</span>
                    </div>
                    <div className='mt-3 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                      <div className='h-full rounded-full bg-emerald-500' style={{ width: `${block.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Report summary</p>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {trendBlocks.map((item) => (
                <div key={item.label} className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                  <div className='flex items-center justify-between gap-3'>
                    <p className='text-sm font-medium text-slate-900 dark:text-white'>{item.label}</p>
                    <p className='text-sm text-emerald-600'>{item.progress}%</p>
                  </div>
                  <div className='mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                    <div className='h-full w-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400' />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
