import { Send, Phone, Mail } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

export default function BroadcastManagerPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Communications</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>System Broadcast Manager</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <Card>
          <CardHeader>
            <p className="font-semibold text-slate-900 dark:text-white">Compose Message</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Target Audience</label>
              <Select>
                <option>All Staff</option>
                <option>Cohort 12 Only</option>
                <option>Department: ICT</option>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Channel</label>
              <div className="flex gap-4">
                <Button variant="outline" size="sm" className="flex-1 gap-2 border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Phone className="h-4 w-4" /> Push
                </Button>
                <Button variant="outline" size="sm" className="flex-1 gap-2">
                  <Mail className="h-4 w-4" /> Email
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Urgent: Compliance Update" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message Body</label>
              <textarea 
                className="w-full min-h-[150px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                placeholder="Type your announcement here..."
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline">Schedule</Button>
              <Button className="gap-2">
                <Send className="h-4 w-4" /> Send Now
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-slate-950 text-white border-slate-800 overflow-hidden">
            <CardHeader className="bg-slate-900/50 border-slate-800">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Mobile Preview</p>
            </CardHeader>
            <CardContent className="p-8 flex justify-center">
              <div className="w-64 h-[400px] border-4 border-slate-800 rounded-[3rem] p-4 relative bg-slate-900">
                <div className="w-20 h-1 bg-slate-800 rounded-full mx-auto mb-8" />
                <div className="bg-white/10 backdrop-blur rounded-2xl p-3 border border-white/5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-emerald-400">NYSC LMS</span>
                    <span className="text-[8px] text-slate-500">now</span>
                  </div>
                  <div className="h-2 w-24 bg-white/20 rounded" />
                  <div className="h-2 w-full bg-white/10 rounded" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}