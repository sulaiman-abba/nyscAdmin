import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'

const progressRows = [
  { name: 'Amina Yusuf', course: 'Leadership & Teamwork', completion: 92, lastActive: '2h ago', certificate: 'Issued' },
  { name: 'Chinedu Nwosu', course: 'Compliance Standards', completion: 68, lastActive: '6h ago', certificate: 'Pending' },
  { name: 'Fatima Bello', course: 'Assessment Design', completion: 81, lastActive: '1d ago', certificate: 'Issued' },
]

export default function ProgressOverviewPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Staff progress</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Learning progress snapshot</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Global progress overview</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Review course completion, certificate status and last activity.</p>
          </div>
          <Button variant='secondary'>Export progress</Button>
        </CardHeader>
        <CardContent className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-slate-200 text-sm'>
            <thead className='bg-slate-50 text-left text-xs uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-900 dark:text-slate-400'>
              <tr>
                <th className='px-4 py-3'>Staff</th>
                <th className='px-4 py-3'>Course</th>
                <th className='px-4 py-3'>Completion</th>
                <th className='px-4 py-3'>Last active</th>
                <th className='px-4 py-3'>Certificate</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
              {progressRows.map((row) => (
                <tr key={row.name} className='odd:bg-white even:bg-slate-50 hover:bg-slate-100 dark:odd:bg-slate-950 dark:even:bg-slate-900 dark:hover:bg-slate-800'>
                  <td className='px-4 py-4'>{row.name}</td>
                  <td className='px-4 py-4'>{row.course}</td>
                  <td className='px-4 py-4'>
                    <div className='w-full rounded-full bg-slate-200 p-1 dark:bg-slate-800'>
                      <div className='h-2 rounded-full bg-emerald-500' style={{ width: `${row.completion}%` }} />
                    </div>
                    <span className='mt-2 inline-block text-xs text-slate-500 dark:text-slate-400'>{row.completion}%</span>
                  </td>
                  <td className='px-4 py-4'>{row.lastActive}</td>
                  <td className='px-4 py-4'>
                    <Badge variant={row.certificate === 'Issued' ? 'success' : 'warning'}>{row.certificate}</Badge>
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
