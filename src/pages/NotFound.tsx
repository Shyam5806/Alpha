import { Link } from 'react-router-dom'
import { FiAlertCircle } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-500/10">
        <FiAlertCircle className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
      </div>
      <h1 className="mb-2 text-4xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="mb-6 max-w-sm text-slate-500 dark:text-slate-400">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have been moved.
      </p>
      <Link to="/products">
        <Button>Back to Products</Button>
      </Link>
    </div>
  )
}
