import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'

export default function NotFoundPage() {
  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Page not found</p>
      <h1 className='mt-4 text-5xl font-semibold text-slate-950 dark:text-white'>404</h1>
      <p className='mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400'>The page you are looking for does not exist or has been moved. Use the navigation to continue managing the LMS.</p>
      <Link to='/dashboard'>
        <Button className='mt-8'>Return to dashboard</Button>
      </Link>
    </div>
  )
}
