import { motion } from 'framer-motion'
import { ArrowUpRight, Clock3, Users, BookOpen, TrendingUp, ShieldAlert, Globe } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/card'
import { overviewMetrics, recentActivities } from '../data/mockData'

const chartData = [82, 76, 88, 91, 79, 84, 92, 95, 89, 94, 98]

export default function DashboardPage() {
  return (
    <div className='space-y-6'>
      {/* Strategic Operational Health */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-950 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-soft">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-900/20">
            <Globe className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">System Health</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Active Global Nodes: 32/32</p>
          </div>
        </div>
        <div className="h-px w-full md:w-px md:h-8 bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center gap-4">
          <ShieldAlert className="h-5 w-5 text-amber-500" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Compliance Threshold: <span className="text-emerald-600 font-bold">98.2%</span>
          </p>
        </div>
        <Button size="sm" variant="outline">Enterprise Logs</Button>
      </div>

      <section className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        {overviewMetrics.map((metric) => (
          <Card key={metric.title} className='overflow-hidden'>
            <CardContent>
              <div className='flex items-center justify-between gap-4'>
                <div>
                  <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>
                    {metric.title}
                  </p>
                  <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>{metric.value}</p>
                </div>
                <div className='inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200'>
                  {metric.icon === 'users' ? <Users className='h-5 w-5' /> : null}
                  {metric.icon === 'bookOpen' ? <BookOpen className='h-5 w-5' /> : null}
                  {metric.icon === 'trendingUp' ? <TrendingUp className='h-5 w-5' /> : null}
                  {metric.icon === 'clock' ? <Clock3 className='h-5 w-5' /> : null}
                </div>
              </div>
              <p className='mt-4 text-sm text-slate-600 dark:text-slate-400'>{metric.description}</p>
            </CardContent>
            <CardFooter className='flex items-center justify-between gap-3'>
              <span className='text-sm font-medium text-slate-700 dark:text-slate-300'>{metric.delta}</span>
              <Button variant='ghost' size='sm'>
                View details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </section>

      <section className='grid gap-4 xl:grid-cols-[1.4fr_0.9fr]'>
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between gap-4'>
              <div>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Learning completion</p>
                <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Staff progress across courses this month.</p>
              </div>
              <Button variant='secondary' size='sm'>
                View report
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className='space-y-6'>
              <div className='grid gap-3 md:grid-cols-3'>
                <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                  <p className='text-sm font-medium text-slate-700 dark:text-slate-300'>Completion average</p>
                  <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>87%</p>
                </div>
                <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                  <p className='text-sm font-medium text-slate-700 dark:text-slate-300'>Courses in progress</p>
                  <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>32</p>
                </div>
                <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                  <p className='text-sm font-medium text-slate-700 dark:text-slate-300'>Assessments pending</p>
                  <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>18</p>
                </div>
              </div>
              <div className='space-y-4'>
                <div className='grid grid-cols-3 gap-3 text-center text-sm text-slate-500 dark:text-slate-400'>
                  <div className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>Average
                    <span className='block mt-2 text-2xl font-semibold text-slate-900 dark:text-white'>87%</span>
                  </div>
                  <div className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>On track
                    <span className='block mt-2 text-2xl font-semibold text-slate-900 dark:text-white'>73%</span>
                  </div>
                  <div className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>At risk
                    <span className='block mt-2 text-2xl font-semibold text-slate-900 dark:text-white'>12%</span>
                  </div>
                </div>
                <div className='grid gap-2 rounded-3xl bg-slate-950/5 p-5 dark:bg-slate-900'>
                  <div className='flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-400'>
                    <span>Weekly progress</span>
                    <span>+7.4%</span>
                  </div>
                  <div className='space-y-3'>
                    {chartData.map((value, index) => (
                      <div key={index} className='flex items-center gap-3'>
                        <span className='w-10 text-xs text-slate-500 dark:text-slate-500'>W{index + 1}</span>
                        <div className='h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                          <motion.div
                            className='h-full rounded-full bg-emerald-500'
                            initial={{ width: 0 }}
                            animate={{ width: `${value}%` }}
                            transition={{ duration: 0.5, delay: index * 0.04 }}
                          />
                        </div>
                        <span className='w-10 text-right text-xs text-slate-500 dark:text-slate-400'>{value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className='flex items-center justify-between gap-4'>
              <div>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Recent Activity</p>
                <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Updates from the admin team.</p>
              </div>
              <Button variant='secondary' size='sm'>
                Activity log
              </Button>
            </div>
          </CardHeader>
          <CardContent className='space-y-4'>
            {recentActivities.map((activity) => (
              <div key={activity.id} className='rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
                <div className='flex items-center justify-between gap-3'>
                  <div>
                    <p className='font-semibold text-slate-900 dark:text-white'>{activity.title}</p>
                    <p className='mt-1 text-sm text-slate-600 dark:text-slate-400'>{activity.detail}</p>
                  </div>
                  <span className='rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300'>
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button variant='ghost' size='md'>
              Explore all activity <ArrowUpRight className='ml-2 h-4 w-4' />
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
