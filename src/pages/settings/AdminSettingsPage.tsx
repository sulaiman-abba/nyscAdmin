import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

export default function AdminSettingsPage() {
  return (
    <div className='space-y-8'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Admin settings</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Platform and profile configuration</h2>
      </div>
      <div className='grid gap-6 xl:grid-cols-2'>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Platform settings</p>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Session timeout</label>
              <Select>
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>60 minutes</option>
              </Select>
            </div>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Notification level</label>
              <Select>
                <option>All alerts</option>
                <option>Critical only</option>
                <option>Summary digest</option>
              </Select>
            </div>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Assessment mode</label>
              <Select>
                <option>Standard</option>
                <option>Strict verification</option>
                <option>Pilot mode</option>
              </Select>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className='font-semibold text-slate-900 dark:text-white'>Admin profile</p>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Name</label>
              <Input value='Olufemi Adebayo' readOnly />
            </div>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Email</label>
              <Input value='olufemi.adebayo@nysc.gov.ng' readOnly />
            </div>
            <div>
              <label className='mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200'>Password</label>
              <Input type='password' value='password123' readOnly />
            </div>
            <div className='flex gap-3'>
              <Button>Update profile</Button>
              <Button variant='outline'>Change password</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
