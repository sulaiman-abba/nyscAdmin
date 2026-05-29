import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

const courseOptions = ['Leadership & Teamwork', 'Digital Integrity', 'Assessment Design']
const scopeOptions = ['Cohort', 'Department', 'Individual staff']

export default function AssignCoursePage() {
  const [course, setCourse] = useState(courseOptions[0])
  const [scope, setScope] = useState(scopeOptions[0])

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Assign learning</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Assign courses to cohorts or staff</h2>
      </div>
      <Card>
        <CardHeader>
          <p className='font-semibold text-slate-900 dark:text-white'>Assignment workflow</p>
          <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Choose the target scope and optional deadline for assignment triggers.</p>
        </CardHeader>
        <CardContent className='grid gap-6 lg:grid-cols-[1.2fr_0.8fr]'>
          <div className='space-y-6'>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Course</label>
              <Select value={course} onChange={(event) => setCourse(event.target.value)}>
                {courseOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Assign to</label>
              <Select value={scope} onChange={(event) => setScope(event.target.value)}>
                {scopeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Completion deadline</label>
              <Input type='date' />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Notification trigger</label>
              <Select>
                <option>Immediately</option>
                <option>On deadline</option>
                <option>Reminder 24h before</option>
              </Select>
            </div>
          </div>
          <div className='space-y-6 rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/60 dark:bg-slate-900'>
            <p className='text-sm font-semibold text-slate-900 dark:text-white'>Assignment preview</p>
            <div className='space-y-3 text-sm text-slate-600 dark:text-slate-300'>
              <p><span className='font-semibold text-slate-900 dark:text-white'>Course:</span> {course}</p>
              <p><span className='font-semibold text-slate-900 dark:text-white'>Target:</span> {scope}</p>
              <p><span className='font-semibold text-slate-900 dark:text-white'>Deadline:</span> next 30 days</p>
            </div>
            <Button>Publish assignment</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
