import { Building2, Plus, MoreVertical, Users } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

const departments = [
  { id: 'D1', name: 'Information & Communication Technology', code: 'ICT', staffCount: 42, head: 'Dr. Sarah Aliyu', status: 'Active' },
  { id: 'D2', name: 'Human Resource Management', code: 'HRM', staffCount: 28, head: 'Mr. John Okafor', status: 'Active' },
  { id: 'D3', name: 'Corporate Affairs', code: 'CORP', staffCount: 15, head: 'Amina Yusuf', status: 'Active' },
  { id: 'D4', name: 'Finance & Accounts', code: 'FIN', staffCount: 34, head: 'Ibrahim Musa', status: 'Restructuring' },
]

export default function DepartmentManagementPage() {
  return (
    <div className='space-y-6'>
      <div className='flex items-end justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Organization</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Departmental Architecture</h2>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" /> Create Unit
        </Button>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {departments.map((dept) => (
          <Card key={dept.id} className="hover:border-emerald-500/50 transition-all cursor-pointer">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              </div>
              <Badge variant={dept.status === 'Active' ? 'success' : 'warning'}>{dept.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{dept.name}</h3>
                <p className="text-xs text-slate-500 mt-1 font-mono tracking-wider">{dept.code}</p>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Users className="h-4 w-4" />
                <span>{dept.staffCount} Staff Members</span>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="text-xs">
                  <p className="text-slate-500 uppercase font-semibold">Head of Unit</p>
                  <p className="text-slate-900 dark:text-white font-medium">{dept.head}</p>
                </div>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <p className="font-semibold text-slate-900 dark:text-white">Recent Organizational Changes</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              "New Unit 'Digital Verification' added under ICT",
              "Department 'FIN' marked for restructuring by Admin Samuel",
              "Staff re-assignment: 12 members moved from CORP to HRM"
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                {log}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}