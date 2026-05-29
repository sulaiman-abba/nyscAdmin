import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

const cohortSchema = z.object({
  name: z.string().min(2),
  intake: z.string().min(2),
  department: z.string().min(2),
  status: z.enum(['Active', 'Paused', 'Archived']),
})

type CohortFormValues = z.infer<typeof cohortSchema>

export default function CohortFormPage() {
  const form = useForm<CohortFormValues>({
    resolver: zodResolver(cohortSchema),
    defaultValues: {
      name: 'Cohort 13',
      intake: 'Jul 2026',
      department: 'Corporate Affairs',
      status: 'Active',
    },
  })

  const onSubmit = (values: CohortFormValues) => {
    console.log('Cohort created:', values)
  }

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Cohort management</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Create or update a cohort</h2>
      </div>
      <Card>
        <CardHeader>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Cohort details</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Capture group settings, intake and department alignment.</p>
          </div>
        </CardHeader>
        <CardContent>
          <form className='grid gap-6 lg:grid-cols-2' onSubmit={form.handleSubmit(onSubmit)}>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Cohort name</label>
              <Input {...form.register('name')} />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Intake period</label>
              <Input {...form.register('intake')} />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Department</label>
              <Select {...form.register('department')}>
                <option>Corporate Affairs</option>
                <option>ICT</option>
                <option>Verification</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Status</label>
              <Select {...form.register('status')}>
                <option>Active</option>
                <option>Paused</option>
                <option>Archived</option>
              </Select>
            </div>
            <div className='lg:col-span-2 flex flex-wrap gap-3'>
              <Button type='submit'>Save cohort</Button>
              <Button variant='outline' type='button'>Reset</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
