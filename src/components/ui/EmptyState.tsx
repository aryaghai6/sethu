import { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  cta?: string
  ctaHref?: string
  className?: string
}

export default function EmptyState({ icon: Icon, title, description, cta, ctaHref, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-10 text-center px-4', className)}>
      <div className="bg-slate-100 rounded-2xl p-4 mb-4">
        <Icon size={28} className="text-slate-400" />
      </div>
      <h3 className="font-semibold text-slate-700 mb-1">{title}</h3>
      <p className="text-sm text-slate-400 mb-4 max-w-xs">{description}</p>
      {cta && ctaHref && (
        <Link
          href={ctaHref}
          className="bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-500 transition-colors"
        >
          {cta}
        </Link>
      )}
    </div>
  )
}
