import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  sub?: string
  icon?: LucideIcon
  accent?: 'green' | 'orange' | 'blue' | 'red' | 'purple'
  progress?: number   // 0-100
  className?: string
}

const ACCENT = {
  green:  { bg: 'bg-green-50',  text: 'text-green-700',  bar: 'bg-green-500',  icon: 'text-green-500'  },
  orange: { bg: 'bg-orange-50', text: 'text-orange-700', bar: 'bg-orange-500', icon: 'text-orange-500' },
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   bar: 'bg-blue-500',   icon: 'text-blue-500'   },
  red:    { bg: 'bg-red-50',    text: 'text-red-700',    bar: 'bg-red-500',    icon: 'text-red-500'    },
  purple: { bg: 'bg-purple-50', text: 'text-purple-700', bar: 'bg-purple-500', icon: 'text-purple-500' },
}

export default function StatCard({
  label, value, unit, sub, icon: Icon, accent = 'green', progress, className
}: StatCardProps) {
  const a = ACCENT[accent]
  return (
    <div className={cn('bg-white rounded-2xl p-4 border border-slate-100 shadow-sm', className)}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
        {Icon && (
          <span className={cn('p-1.5 rounded-lg', a.bg)}>
            <Icon size={14} className={a.icon} />
          </span>
        )}
      </div>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        {unit && <span className="text-sm text-slate-500 mb-0.5">{unit}</span>}
      </div>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      {progress !== undefined && (
        <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all', a.bar)}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
    </div>
  )
}
