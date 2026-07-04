import Link from 'next/link'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center px-6 text-white">
      <div className="max-w-md w-full text-center space-y-8">

        {/* Logo */}
        <div>
          <h1 className="text-6xl font-bold tracking-tight text-white">{APP_NAME}</h1>
          <p className="mt-2 text-sm text-slate-400 tracking-widest uppercase">{APP_TAGLINE}</p>
        </div>

        {/* Headline */}
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold leading-snug">
            One app for how Indians actually eat and train.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Log workouts, track nutrition in katori and roti — not grams.
            Full micronutrients. No paywall on the features that matter.
          </p>
        </div>

        {/* Proof points */}
        <ul className="text-left space-y-2 text-sm text-slate-300">
          {[
            '🏋️  Set logging with auto-progression and PR detection',
            '🍱  Composite Indian meals logged in one tap',
            '🔬  Iron, B12, calcium — not just calories',
            '📊  Training + nutrition in one unified dashboard',
          ].map(item => (
            <li key={item} className="flex items-start gap-2">{item}</li>
          ))}
        </ul>

        {/* CTAs */}
        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/signup"
            className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold
                       py-3 px-6 rounded-xl transition-colors text-center"
          >
            Start tracking free
          </Link>
          <Link
            href="/login"
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium
                       py-3 px-6 rounded-xl transition-colors text-center"
          >
            Sign in
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          Built in public · Day 1 of 30 · India-first
        </p>
      </div>
    </main>
  )
}
