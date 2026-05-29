import { Award, CheckCircle2, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'

const assignedUsers = [
  { name: 'Amina Yusuf', progress: 92 },
  { name: 'Chinedu Nwosu', progress: 78 },
  { name: 'Fatima Bello', progress: 85 },
]

export default function CourseDetailPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Course detail</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Digital Integrity & Verification</h2>
        </div>
        <div className='flex flex-wrap gap-3'>
          <Button>Manage course</Button>
          <Button variant='secondary'>View assessments</Button>
        </div>
      </div>
      <div className='grid gap-4 xl:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between gap-3'>
              <div>
                <p className='font-semibold text-slate-900 dark:text-white'>Course structure</p>
                <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Overview of modules, lessons and assigned users.</p>
              </div>
              <Badge variant='success'>Published</Badge>
            </div>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Duration</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>4 weeks</p>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Assessment pass rate</p>
                <p className='mt-3 text-3xl font-semibold text-slate-950 dark:text-white'>78%</p>
              </div>
            </div>
            <div className='rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-950'>
              <div className='flex items-center justify-between gap-3'>
                <div>
                  <p className='font-semibold text-slate-900 dark:text-white'>Module list</p>
                  <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Designed for staff compliance training.</p>
                </div>
                <Button variant='outline' size='sm'>Edit modules</Button>
              </div>
              <div className='mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300'>
                <p>1. Introduction to Integrity</p>
                <p>2. Verification workflows</p>
                <p>3. Assessment and compliance</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Assigned users</p>
          </CardHeader>
          <CardContent className='space-y-4'>
            {assignedUsers.map((user) => (
              <div key={user.name} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/60 dark:bg-slate-900'>
                <div className='flex items-center justify-between gap-3'>
                  <div>
                    <p className='font-semibold text-slate-900 dark:text-white'>{user.name}</p>
                    <p className='text-sm text-slate-500 dark:text-slate-400'>Progress: {user.progress}%</p>
                  </div>
                  <Badge variant={user.progress > 80 ? 'success' : 'warning'}>{user.progress > 80 ? 'On track' : 'At risk'}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardContent className='space-y-3'>
            <div className='flex items-center gap-3'>
              <CheckCircle2 className='h-5 w-5 text-emerald-600' />
              <p className='font-semibold text-slate-900 dark:text-white'>Completion</p>
            </div>
            <p className='text-3xl font-semibold text-slate-950 dark:text-white'>87%</p>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Learners finished the full curriculum.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className='space-y-3'>
            <div className='flex items-center gap-3'>
              <ClipboardList className='h-5 w-5 text-emerald-600' />
              <p className='font-semibold text-slate-900 dark:text-white'>Assessments</p>
            </div>
            <p className='text-3xl font-semibold text-slate-950 dark:text-white'>32</p>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Total attempts recorded.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className='space-y-3'>
            <div className='flex items-center gap-3'>
              <Award className='h-5 w-5 text-emerald-600' />
              <p className='font-semibold text-slate-900 dark:text-white'>Certificates</p>
            </div>
            <p className='text-3xl font-semibold text-slate-950 dark:text-white'>18</p>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Certificates issued from this course.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
