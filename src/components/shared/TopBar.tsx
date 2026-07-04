'use client'
import { usePathname } from 'next/navigation'
import { Bell } from 'lucide-react'
import { APP_NAME } from '@/lib/constants'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': APP_NAME,
  '/workout':   'Workout',
  '/nutrition': 'Nutrition',
  '/progress':  'Progress',
  '/profile':   'Profile',
}

export default function TopBar() {
  const path = usePathname()
  const title = PAGE_TITLES[path] ?? APP_NAME

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
        <h1 className={title === APP_NAME ? 'text-xl font-bold text-slate-900' : 'text-lg font-semibold text-slate-900'}>
          {title}
        </h1>
        <button className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-500">
          <Bell size={20} />
        </button>
      </div>
    </header>
  )
}
