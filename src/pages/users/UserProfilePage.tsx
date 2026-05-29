import { Award, BookOpen, ClipboardList, Clock3 } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Button } from '../../components/ui/button'

export default function UserProfilePage() {
  return (
    <div className='space-y-8'>
      <div className='grid gap-6 lg:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <div className='flex flex-col gap-1'>
              <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Staff profile</p>
              <h2 className='text-2xl font-semibold text-slate-950 dark:text-white'>Amina Yusuf</h2>
            </div>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='grid gap-6 md:grid-cols-2'>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Personal details</p>
                <div className='mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300'>
                  <p><span className='font-medium text-slate-900 dark:text-white'>Staff ID:</span> S-101</p>
                  <p><span className='font-medium text-slate-900 dark:text-white'>Role:</span> Training Officer</p>
                  <p><span className='font-medium text-slate-900 dark:text-white'>Department:</span> Corporate Affairs</p>
                  <p><span className='font-medium text-slate-900 dark:text-white'>Cohort:</span> Cohort 12</p>
                  <p><span className='font-medium text-slate-900 dark:text-white'>Status:</span> Active</p>
                </div>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Quick actions</p>
                <div className='mt-5 grid gap-3'>
                  <Button variant='outline'>Reset password</Button>
                  <Button variant='outline'>Send reminder</Button>
                  <Button variant='outline'>Assign course</Button>
                </div>
              </div>
            </div>
            <div className='grid gap-4 md:grid-cols-3'>
              {[
                { label: 'Assigned courses', value: '6', icon: BookOpen },
                { label: 'Certificates earned', value: '4', icon: Award },
                { label: 'Last active', value: '2 hours ago', icon: Clock3 },
              ].map((item) => (
                <div key={item.label} className='rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
                  <div className='flex items-center gap-3'>
                    <item.icon className='h-5 w-5 text-emerald-600' />
                    <p className='text-sm font-semibold text-slate-900 dark:text-white'>{item.label}</p>
                  </div>
                  <p className='mt-4 text-3xl font-semibold text-slate-950 dark:text-white'>{item.value}</p>
                </div>
              ))}
            </div>
            <div className='grid gap-6 lg:grid-cols-2'>
              <div className='rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm font-semibold text-slate-900 dark:text-white'>Progress history</p>
                    <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Completed modules and assessment status.</p>
                  </div>
                  <ClipboardList className='h-5 w-5 text-slate-400' />
                </div>
                <div className='mt-6 space-y-4'>
                  {['Orientation module', 'Integrity quiz', 'Leadership workshop', 'Final assessment'].map((item) => (
                    <div key={item} className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                      <div className='flex items-center justify-between gap-3'>
                        <p className='font-medium text-slate-900 dark:text-white'>{item}</p>
                        <span className='text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400'>Completed</span>
                      </div>
                      <div className='mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
                        <div className='h-full w-4/5 rounded-full bg-emerald-500' />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
                <div className='flex items-center justify-between gap-3'>
                  <div>
                    <p className='text-sm font-semibold text-slate-900 dark:text-white'>Certificates</p>
                    <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Verified training milestones.</p>
                  </div>
                  <Award className='h-5 w-5 text-emerald-600' />
                </div>
                <div className='mt-6 space-y-4'>
                  {['Leadership & Teamwork', 'Verification Basics', 'Compliance Standards'].map((course) => (
                    <div key={course} className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                      <div className='flex items-center justify-between gap-3'>
                        <p className='font-medium text-slate-900 dark:text-white'>{course}</p>
                        <span className='rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700'>Verified</span>
                      </div>
                      <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Issued 12 May 2026</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
