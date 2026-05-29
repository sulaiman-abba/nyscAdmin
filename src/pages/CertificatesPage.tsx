import { Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'

const certificates = [
  { staff: 'Amina Yusuf', course: 'Leadership & Teamwork', issued: '2026-05-14', status: 'Active', code: 'NYSC-9821' },
  { staff: 'Chinedu Nwosu', course: 'Digital Integrity', issued: '2026-05-11', status: 'Active', code: 'NYSC-7634' },
  { staff: 'Fatima Bello', course: 'Assessment Design', issued: '2026-05-08', status: 'Revoked', code: 'NYSC-5017' },
]

export default function CertificatesPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Certification</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Certificate issuance and verification</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Certificate management</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Issue, revoke and validate learning certificates.</p>
          </div>
          <Button>
            <Download className='mr-2 h-4 w-4' /> Export
          </Button>
        </CardHeader>
        <CardContent className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-slate-200 text-sm'>
            <thead className='bg-slate-50 text-left text-xs uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-900 dark:text-slate-400'>
              <tr>
                <th className='px-4 py-3'>Staff</th>
                <th className='px-4 py-3'>Course</th>
                <th className='px-4 py-3'>Issue date</th>
                <th className='px-4 py-3'>Status</th>
                <th className='px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
              {certificates.map((item) => (
                <tr key={item.staff} className='odd:bg-white even:bg-slate-50 hover:bg-slate-100 dark:odd:bg-slate-950 dark:even:bg-slate-900 dark:hover:bg-slate-800'>
                  <td className='px-4 py-4'>{item.staff}</td>
                  <td className='px-4 py-4'>{item.course}</td>
                  <td className='px-4 py-4'>{item.issued}</td>
                  <td className='px-4 py-4'>
                    <Badge variant={item.status === 'Active' ? 'success' : 'danger'}>{item.status}</Badge>
                  </td>
                  <td className='px-4 py-4'>
                    <div className='flex flex-wrap gap-2'>
                      <Link
                        to={`/certificates/${item.code}`}
                        className='inline-flex h-9 items-center rounded-2xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50'
                      >
                        View
                      </Link>
                      <Button variant='ghost' size='sm'>Reissue</Button>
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
