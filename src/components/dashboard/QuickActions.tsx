'use client'
import Link from 'next/link'
import { Plus, Camera, Dumbbell } from 'lucide-react'

const ACTIONS = [
  { href: '/workout/log',   icon: Dumbbell, label: 'Log workout', accent: 'bg-slate-900 text-white' },
  { href: '/nutrition/log', icon: Plus,     label: 'Log meal',    accent: 'bg-green-600 text-white' },
  { href: '/nutrition/camera', icon: Camera, label: 'Snap food',  accent: 'bg-orange-500 text-white' },
]

export default function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {ACTIONS.map(({ href, icon: Icon, label, accent }) => (
        <Link
          key={href}
          href={href}
          className={`${accent} rounded-2xl flex flex-col items-center justify-center
                      gap-1.5 py-4 transition-opacity hover:opacity-90 active:scale-95`}
        >
          <Icon size={20} strokeWidth={2} />
          <span className="text-xs font-semibold">{label}</span>
        </Link>
      ))}
    </div>
  )
}
