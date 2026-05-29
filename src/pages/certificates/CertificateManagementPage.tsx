import { Download } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

const certificates = [
  { staff: 'Amina Yusuf', course: 'Leadership & Teamwork', issued: '2026-05-14', status: 'Verified', code: 'NYSC-9821' },
  { staff: 'Chinedu Nwosu', course: 'Digital Integrity', issued: '2026-05-11', status: 'Verified', code: 'NYSC-7634' },
  { staff: 'Fatima Bello', course: 'Assessment Design', issued: '2026-05-08', status: 'Revoked', code: 'NYSC-5017' },
]

export default function CertificateManagementPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Certificate management</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Track issued certificates</h2>
        </div>
        <Button>
          <Download className='mr-2 h-4 w-4' /> Export
        </Button>
      </div>
      <Card>
        <CardHeader>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Certificate registry</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>View issuance history and verification codes.</p>
          </div>
        </CardHeader>
        <CardContent className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-slate-200 text-sm'>
            <thead className='bg-slate-50 text-left text-xs uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-900 dark:text-slate-400'>
              <tr>
                <th className='px-4 py-3'>Staff</th>
                <th className='px-4 py-3'>Course</th>
                <th className='px-4 py-3'>Issued</th>
                <th className='px-4 py-3'>Status</th>
                <th className='px-4 py-3'>Verification code</th>
                <th className='px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
              {certificates.map((certificate) => (
                <tr key={certificate.code} className='odd:bg-white even:bg-slate-50 hover:bg-slate-100 dark:odd:bg-slate-950 dark:even:bg-slate-900 dark:hover:bg-slate-800'>
                  <td className='px-4 py-4'>{certificate.staff}</td>
                  <td className='px-4 py-4'>{certificate.course}</td>
                  <td className='px-4 py-4'>{certificate.issued}</td>
                  <td className='px-4 py-4'>
                    <Badge variant={certificate.status === 'Verified' ? 'success' : 'danger'}>{certificate.status}</Badge>
                  </td>
                  <td className='px-4 py-4'>{certificate.code}</td>
                  <td className='px-4 py-4'>
                    <div className='flex flex-wrap gap-2'>
                      <Button variant='outline' size='sm'>View</Button>
                      <Button variant='ghost' size='sm'>Reissue</Button>
                      <Button variant='ghost' size='sm'>Revoke</Button>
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
