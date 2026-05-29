import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

export default function CertificateDetailPage() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Certificate detail</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Verification code NYSC-9821</h2>
        </div>
        <Button variant='secondary'>Export certificate</Button>
      </div>
      <div className='grid gap-4 lg:grid-cols-[1.2fr_0.8fr]'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Certificate information</p>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Staff</p>
                <p className='mt-3 text-lg text-slate-950 dark:text-white'>Amina Yusuf</p>
              </div>
              <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <p className='text-sm font-semibold text-slate-900 dark:text-white'>Course</p>
                <p className='mt-3 text-lg text-slate-950 dark:text-white'>Leadership & Teamwork</p>
              </div>
            </div>
            <div className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
              <p className='text-sm font-semibold text-slate-900 dark:text-white'>Verification status</p>
              <div className='mt-4 flex items-center gap-3'>
                <CheckCircle2 className='h-5 w-5 text-emerald-600' />
                <Badge variant='success'>Verified</Badge>
              </div>
              <p className='mt-3 text-sm text-slate-500 dark:text-slate-400'>Certificate has been validated and is active for external verification.</p>
            </div>
            <div className='space-y-3'>
              {['Issued by NYSC LMS', 'Verification code embedded', 'Audit-ready certificate history'].map((item) => (
                <div key={item} className='flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                  <ArrowRight className='h-4 w-4 text-emerald-600' />
                  <span className='text-sm text-slate-700 dark:text-slate-200'>{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>History</p>
          </CardHeader>
          <CardContent>
            <div className='space-y-3 text-sm text-slate-600 dark:text-slate-300'>
              <div className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                <p className='font-medium text-slate-900 dark:text-white'>12 May 2026</p>
                <p>Certificate issued and verified.</p>
              </div>
              <div className='rounded-3xl bg-slate-50 p-4 dark:bg-slate-900'>
                <p className='font-medium text-slate-900 dark:text-white'>18 May 2026</p>
                <p>External verification completed.</p>
              </div>
            </div>
            <div className='mt-6'>
              <Button variant='outline'>Audit history</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
