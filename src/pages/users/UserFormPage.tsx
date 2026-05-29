import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  staffId: z.string().min(3),
  role: z.string().min(2),
  department: z.string().min(2),
  cohort: z.string().min(2),
  status: z.enum(['Active', 'Suspended', 'Pending']),
})

type UserFormValues = z.infer<typeof userSchema>

export default function UserFormPage() {
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      staffId: '',
      role: 'Training Officer',
      department: 'Corporate Affairs',
      cohort: 'Cohort 12',
      status: 'Active',
    },
  })

  const onSubmit = (values: UserFormValues) => {
    console.log('Submit:', values)
  }

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Manage staff</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Create or edit staff profile</h2>
      </div>

      <Card>
        <CardHeader>
          <p className='font-semibold text-slate-900 dark:text-white'>Staff account details</p>
          <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Use this form to create a new profile or update existing credentials.</p>
        </CardHeader>
        <CardContent>
          <form className='grid gap-6 lg:grid-cols-2' onSubmit={form.handleSubmit(onSubmit)}>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Name</label>
              <Input {...form.register('name')} />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Email</label>
              <Input type='email' {...form.register('email')} />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Staff ID</label>
              <Input {...form.register('staffId')} />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Role</label>
              <Select {...form.register('role')}>
                <option>Training Officer</option>
                <option>Course Administrator</option>
                <option>Coordinator</option>
                <option>Compliance Analyst</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Department</label>
              <Select {...form.register('department')}>
                <option>Corporate Affairs</option>
                <option>ICT</option>
                <option>Health Services</option>
                <option>Verification</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Cohort</label>
              <Select {...form.register('cohort')}>
                <option>Cohort 12</option>
                <option>Cohort 11</option>
                <option>Cohort 10</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Status</label>
              <Select {...form.register('status')}>
                <option>Active</option>
                <option>Suspended</option>
                <option>Pending</option>
              </Select>
            </div>
            <div className='lg:col-span-2 flex flex-wrap items-center gap-3'>
              <Button type='submit'>Save staff profile</Button>
              <Button variant='secondary' type='button'>Reset form</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
