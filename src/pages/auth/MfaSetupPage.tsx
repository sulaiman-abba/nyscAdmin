import { Smartphone, ShieldCheck } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'

export default function MfaSetupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Two-Factor Auth</h1>
          <p className="text-sm text-slate-500">Secure your enterprise account</p>
        </div>

        <Card className="border-slate-200 dark:border-slate-800 shadow-soft">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-semibold">Authenticator App</h2>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
               <div className="h-40 w-40 bg-slate-100 flex items-center justify-center rounded-lg border-2 border-dashed border-slate-300">
                  <span className="text-[10px] text-slate-400 uppercase font-bold text-center px-4">QR Code<br/>Scan in app</span>
               </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Verification Code</label>
              <Input placeholder="000000" className="text-center text-lg tracking-[0.5em] font-mono h-12" maxLength={6} />
            </div>

            <Button className="w-full h-12">Verify & Activate</Button>
          </CardContent>
        </Card>

        <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-800 dark:text-emerald-400 leading-relaxed">
            MFA is mandatory for all administrative accounts to protect sensitive resource data.
          </p>
        </div>
      </div>
    </div>
  )
}