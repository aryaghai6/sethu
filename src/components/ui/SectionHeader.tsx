import { cn } from '@/lib/utils'
import Link from 'next/link'

interface SectionHeaderProps {
  title: string
  href?: string
  action?: string
  className?: string
}

export default function SectionHeader({ title, href, action = 'See all', className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between mb-3', className)}>
      <h2 className="text-base font-semibold text-slate-800">{title}</h2>
      {href && (
        <Link href={href} className="text-xs font-medium text-green-600 hover:underline">
          {action}
        </Link>
      )}
    </div>
  )
}
