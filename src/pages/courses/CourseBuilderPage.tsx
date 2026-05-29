import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

const modules = [
  { title: 'Orientation', lessons: 3 },
  { title: 'Integrity principles', lessons: 4 },
  { title: 'Assessment strategy', lessons: 2 },
]

export default function CourseBuilderPage() {
  const [status, setStatus] = useState('Draft')

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Course builder</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Design course modules and lessons</h2>
      </div>
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-1'>
            <p className='font-semibold text-slate-900 dark:text-white'>Course details</p>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Publish a new training course with lessons and media placeholders.</p>
          </div>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='grid gap-6 lg:grid-cols-2'>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Title</label>
              <Input defaultValue='Digital Verification Essentials' />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Category</label>
              <Select defaultValue='Compliance'>
                <option>Compliance</option>
                <option>Professional Development</option>
                <option>Operations</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Status</label>
              <Select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option>Draft</option>
                <option>Published</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Duration</label>
              <Input defaultValue='4 weeks' />
            </div>
          </div>
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <p className='font-semibold text-slate-900 dark:text-white'>Modules</p>
              <Button variant='secondary' size='sm'>Add module</Button>
            </div>
            <div className='space-y-3'>
              {modules.map((module) => (
                <div key={module.title} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/60 dark:bg-slate-900'>
                  <div className='flex items-center justify-between gap-3'>
                    <div>
                      <p className='font-semibold text-slate-900 dark:text-white'>{module.title}</p>
                      <p className='text-sm text-slate-500 dark:text-slate-400'>{module.lessons} lessons</p>
                    </div>
                    <Button variant='ghost' size='sm'>Reorder</Button>
                  </div>
                  <div className='mt-4 flex flex-wrap gap-3'>
                    <Button variant='outline' size='sm'>Text placeholder</Button>
                    <Button variant='outline' size='sm'>Video placeholder</Button>
                    <Button variant='outline' size='sm'>PDF placeholder</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className='flex justify-end gap-3'>
            <Button variant='outline'>Save draft</Button>
            <Button>Publish course</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
