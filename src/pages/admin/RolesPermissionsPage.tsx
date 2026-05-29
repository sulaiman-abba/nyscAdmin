import { Info, Save } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'

const roles = [
  { name: 'Super Admin', description: 'Unrestricted system access' },
  { name: 'Compliance Officer', description: 'Audit and integrity management' },
  { name: 'Regional Coordinator', description: 'State-level oversight' },
  { name: 'Course Developer', description: 'Curriculum and asset management' },
]

export default function RolesPermissionsPage() {
  return (
    <div className='space-y-6'>
      <div className='flex items-end justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Security & Governance</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Roles & Permissions Matrix</h2>
        </div>
        <Button variant="brand">
          <Save className="mr-2 h-4 w-4" /> Deploy Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Permission Module</th>
                  {roles.map(role => (
                    <th key={role.name} className="px-4 py-4 text-center font-semibold">{role.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {['User Management', 'Course Publishing', 'Financial Records', 'Security Audit', 'System Settings'].map(module => (
                  <tr key={module} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{module}</td>
                    {roles.map(role => (
                      <td key={role.name + module} className="px-4 py-4 text-center">
                        <input 
                          type="checkbox" 
                          defaultChecked={role.name === 'Super Admin'} 
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600" 
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/20">
            <CardHeader className="pb-2 flex flex-row items-center gap-2">
              <Info className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-500">Security Note</span>
            </CardHeader>
            <CardContent className="text-sm text-emerald-900/80 dark:text-emerald-400/80 leading-relaxed">
              Permissions follow the Principle of Least Privilege (PoLP). Any escalation of privileges is logged in the system audit trail.
            </CardContent>
          </Card>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase text-slate-500 px-1">Role Definitions</p>
            {roles.map(role => (
              <div key={role.name} className="p-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                <p className="text-sm font-bold">{role.name}</p>
                <p className="text-xs text-slate-500 mt-1">{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}