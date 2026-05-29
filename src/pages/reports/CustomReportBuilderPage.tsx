import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'

export default function CustomReportBuilderPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">Custom reports</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">Build tailored reporting dashboards</h2>
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Report definition</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Select the data, filters, and distribution format for the report.</p>
            </div>
            <Button variant="secondary" size="sm">Export</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Report name</label>
              <Input defaultValue="Learning progress digest" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Report format</label>
              <Select>
                <option>PDF</option>
                <option>CSV</option>
                <option>Excel</option>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Frequency</label>
              <Select>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Add filter</Button>
            <Button variant="outline">Choose recipients</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
