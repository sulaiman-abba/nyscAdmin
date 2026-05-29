import { Image, Video, FileText, Search, Grid, List as ListIcon, Filter } from 'lucide-react'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'

const assets = [
  { name: 'Integrity_Overview.mp4', size: '42 MB', type: 'Video', date: '2h ago' },
  { name: 'Ethics_Handbook_2026.pdf', size: '1.2 MB', type: 'Document', date: '5h ago' },
  { name: 'Brand_Identity_Guide.zip', size: '15 MB', type: 'Archive', date: '1d ago' },
  { name: 'Staff_Orientation_v2.png', size: '800 KB', type: 'Image', date: '2d ago' },
]

export default function MediaVaultPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Digital Asset Management</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Enterprise Media Vault</h2>
        </div>
        <Button variant="brand">Upload New Asset</Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input placeholder="Search shared assets..." className="pl-10" />
        </div>
        <Button variant="outline" size="sm"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
        <div className="flex border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden h-9">
          <Button variant="ghost" className="rounded-none px-3 bg-slate-100 dark:bg-slate-900"><Grid className="h-4 w-4" /></Button>
          <Button variant="ghost" className="rounded-none px-3"><ListIcon className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {assets.map((asset) => (
          <Card key={asset.name} className="group overflow-hidden">
            <div className="h-32 bg-slate-100 dark:bg-slate-900 flex items-center justify-center border-b border-slate-200 dark:border-slate-800 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/20 transition-colors">
              {asset.type === 'Video' && <Video className="h-8 w-8 text-slate-400 group-hover:text-emerald-600" />}
              {asset.type === 'Document' && <FileText className="h-8 w-8 text-slate-400 group-hover:text-emerald-600" />}
              {asset.type === 'Archive' && <FileText className="h-8 w-8 text-slate-400 group-hover:text-emerald-600" />}
              {asset.type === 'Image' && <Image className="h-8 w-8 text-slate-400 group-hover:text-emerald-600" />}
            </div>
            <CardContent className="p-4">
              <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{asset.name}</p>
              <div className="mt-2 flex items-center justify-between text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                <span>{asset.size}</span>
                <span>{asset.date}</span>
              </div>
              <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="outline" size="sm" className="h-7 text-[10px] flex-1">Copy Link</Button>
                <Button variant="secondary" size="sm" className="h-7 text-[10px] flex-1">Delete</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}