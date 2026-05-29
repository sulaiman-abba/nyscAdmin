import { BellRing, CheckCircle2, ShieldAlert } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { notifications } from '../../data/mockData'

export default function NotificationsCenterPage() {
  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Notification center</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>System alerts and reminders</h2>
      </div>
      <Card>
        <CardHeader>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Recent notifications</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Manage message read status and notification categories.</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {notifications.map((notification) => (
              <div key={notification.id} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-slate-900'>
                <div className='flex items-start justify-between gap-4'>
                  <div className='flex items-center gap-3'>
                    <span className='flex h-10 w-10 items-center justify-center rounded-3xl bg-emerald-600 text-white'>
                      {notification.type === 'Alert' ? <ShieldAlert className='h-5 w-5' /> : notification.type === 'Reminder' ? <BellRing className='h-5 w-5' /> : <CheckCircle2 className='h-5 w-5' />}
                    </span>
                    <div>
                      <p className='font-semibold text-slate-950 dark:text-white'>{notification.title}</p>
                      <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>{notification.date}</p>
                    </div>
                  </div>
                  <Badge variant={notification.status === 'Unread' ? 'danger' : 'default'}>{notification.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
