import { Puzzle, Globe, Database, ShieldCheck, ArrowRight, Settings as SettingsIcon } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

const integrations = [
  { name: 'Identity Service', provider: 'Azure AD', status: 'Connected', icon: ShieldCheck, description: 'SSO and automated user provisioning.' },
  { name: 'Payment Gateway', provider: 'Paystack', status: 'Inactive', icon: Globe, description: 'Process internal grants and corporate fees.' },
  { name: 'Cloud Storage', provider: 'AWS S3', status: 'Connected', icon: Database, description: 'Asset hosting and disaster recovery backups.' },
]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>System Ecosystem</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>API & Integrations</h2>
        </div>
        <Button variant="outline"><Puzzle className="mr-2 h-4 w-4" /> Marketplace</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((app) => (
          <Card key={app.name} className="hover:shadow-soft transition-all border-slate-200/60 dark:border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                <app.icon className="h-6 w-6 text-slate-600 dark:text-slate-400" />
              </div>
              <Badge variant={app.status === 'Connected' ? 'success' : 'outline'}>{app.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{app.name}</h3>
                <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">{app.provider}</p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed min-h-[40px]">
                {app.description}
              </p>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1 text-xs h-9">
                  <SettingsIcon className="mr-2 h-3.5 w-3.5" /> Configure
                </Button>
                <Button variant="outline" size="sm" className="h-9 w-9 p-0"><ArrowRight className="h-4 w-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}