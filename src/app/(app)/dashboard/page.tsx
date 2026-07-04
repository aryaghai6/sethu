import { Dumbbell, UtensilsCrossed, Flame, Zap } from 'lucide-react'
import StatCard from '@/components/ui/StatCard'
import SectionHeader from '@/components/ui/SectionHeader'
import MacroRing from '@/components/dashboard/MacroRing'
import MicroNutrientPanel from '@/components/dashboard/MicroNutrientPanel'
import QuickActions from '@/components/dashboard/QuickActions'

export default function DashboardPage() {
  // TODO Day 10: replace with real Supabase data
  const mockCalories   = { consumed: 1420, target: 2200 }
  const mockProtein    = { consumed: 98,   target: 160  }
  const mockWorkout    = { sets: 18, volume: 4200, session_rpe: null }
  const isTrainingDay  = true

  return (
    <div className="space-y-5">

      {/* Greeting */}
      <div>
        <h2 className="text-xl font-bold text-slate-900">Good morning 👋</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          {isTrainingDay ? 'Training day · higher targets active' : 'Rest day · recovery targets active'}
        </p>
      </div>

      {/* Quick actions */}
      <QuickActions />

      {/* Calorie + macro ring */}
      <div>
        <SectionHeader title="Today's nutrition" href="/nutrition" />
        <MacroRing
          calories={mockCalories}
          protein={mockProtein}
          carbs={{ consumed: 180, target: 240 }}
          fat={{ consumed: 42, target: 65 }}
        />
      </div>

      {/* Key stats row */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Calories"
          value={mockCalories.consumed}
          unit={`/ ${mockCalories.target}`}
          icon={Flame}
          accent="orange"
          progress={(mockCalories.consumed / mockCalories.target) * 100}
        />
        <StatCard
          label="Protein"
          value={`${mockProtein.consumed}g`}
          unit={`/ ${mockProtein.target}g`}
          icon={Zap}
          accent="blue"
          progress={(mockProtein.consumed / mockProtein.target) * 100}
        />
        <StatCard
          label="Sets logged"
          value={mockWorkout.sets}
          unit="sets"
          icon={Dumbbell}
          accent="purple"
        />
        <StatCard
          label="Volume"
          value={(mockWorkout.volume / 1000).toFixed(1)}
          unit="k kg"
          icon={UtensilsCrossed}
          accent="green"
        />
      </div>

      {/* Micronutrient panel */}
      <div>
        <SectionHeader title="Micronutrients" href="/nutrition" action="Full breakdown" />
        <MicroNutrientPanel />
      </div>

    </div>
  )
}
