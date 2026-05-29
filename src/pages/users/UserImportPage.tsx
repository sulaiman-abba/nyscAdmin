import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'

export default function UserImportPage() {
  return (
    <div className='space-y-6 max-w-4xl mx-auto'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Staff Directory</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Bulk Staff Onboarding</h2>
      </div>

      <Card className="border-dashed border-2 border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
            <Upload className="h-8 w-8 text-emerald-600" />
          </div>
          <h3 className="text-lg font-bold mb-2">Upload Data File</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-sm">
            Drop your CSV or Excel file here to sync the staff directory. Ensure columns match the system schema.
          </p>
          <div className="flex gap-3">
            <Button variant="outline">Download Template</Button>
            <Button>Select File</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
              <p className="font-bold">Supported Formats</p>
            </div>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 list-disc pl-5">
              <li>Microsoft Excel (.xlsx, .xls)</li>
              <li>Comma Separated Values (.csv)</li>
              <li>Tab Delimited (.tsv)</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 text-white border-slate-800">
          <CardContent className="pt-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Validation Logic</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5" />
                <p className="text-sm">Auto-detects existing email addresses to prevent duplicates.</p>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5" />
                <p className="text-sm">Flags records with missing mandatory fields (Department, Role).</p>
              </div>
            </div>
            <div className="pt-4">
              <Button variant="secondary" className="w-full text-xs h-8">View Schema Documentation</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}