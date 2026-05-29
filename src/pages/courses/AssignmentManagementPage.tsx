import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

const assignments = [
  { staff: 'Amina Yusuf', task: 'Complete final quiz', deadline: '2026-06-05', status: 'Open' },
  { staff: 'Chinedu Nwosu', task: 'Review compliance module', deadline: '2026-06-07', status: 'Pending' },
  { staff: 'Fatima Bello', task: 'Submit assessment', deadline: '2026-06-02', status: 'Completed' },
]

export default function AssignmentManagementPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Assignment management</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Manage course assignments</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Current assignments</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Track deadlines and update assignment status.</p>
          </div>
          <Button variant='secondary'>Bulk update</Button>
        </CardHeader>
        <CardContent className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-slate-200 text-sm'>
            <thead className='bg-slate-50 text-left text-xs uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-900 dark:text-slate-400'>
              <tr>
                <th className='px-4 py-3'>Staff</th>
                <th className='px-4 py-3'>Task</th>
                <th className='px-4 py-3'>Deadline</th>
                <th className='px-4 py-3'>Status</th>
                <th className='px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
              {assignments.map((assignment) => (
                <tr key={assignment.staff} className='odd:bg-white even:bg-slate-50 hover:bg-slate-100 dark:odd:bg-slate-950 dark:even:bg-slate-900 dark:hover:bg-slate-800'>
                  <td className='px-4 py-4'>{assignment.staff}</td>
                  <td className='px-4 py-4'>{assignment.task}</td>
                  <td className='px-4 py-4'>{assignment.deadline}</td>
                  <td className='px-4 py-4'>
                    <Badge variant={assignment.status === 'Completed' ? 'success' : assignment.status === 'Open' ? 'default' : 'warning'}>{assignment.status}</Badge>
                  </td>
                  <td className='px-4 py-4'>
                    <div className='flex flex-wrap gap-2'>
                      <Button variant='outline' size='sm'>Edit</Button>
                      <Button variant='ghost' size='sm'>Unassign</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
