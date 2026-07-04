'use client'

interface MacroData { consumed: number; target: number }

interface MacroRingProps {
  calories: MacroData
  protein:  MacroData
  carbs:    MacroData
  fat:      MacroData
}

function Bar({ label, consumed, target, color }: { label: string; consumed: number; target: number; color: string }) {
  const pct = Math.min((consumed / target) * 100, 100)
  return (
    <div className="flex-1">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>{label}</span>
        <span className="font-medium text-slate-700">{consumed}<span className="text-slate-400">/{target}g</span></span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function MacroRing({ calories, protein, carbs, fat }: MacroRingProps) {
  const calPct = Math.min((calories.consumed / calories.target) * 100, 100)
  const remaining = calories.target - calories.consumed
  const circumference = 2 * Math.PI * 52
  const strokeDash = (calPct / 100) * circumference

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
      <div className="flex items-center gap-5">
        {/* Circular calorie ring */}
        <div className="relative flex-shrink-0">
          <svg width="120" height="120" className="-rotate-90">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#f1f5f9" strokeWidth="10" />
            <circle
              cx="60" cy="60" r="52"
              fill="none" stroke="#f97316" strokeWidth="10"
              strokeDasharray={`${strokeDash} ${circumference}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-slate-900">{calories.consumed}</span>
            <span className="text-[10px] text-slate-400">kcal</span>
            <span className="text-[10px] text-orange-500 font-medium">{remaining > 0 ? `${remaining} left` : 'goal hit!'}</span>
          </div>
        </div>

        {/* Macro bars */}
        <div className="flex-1 flex flex-col gap-3">
          <Bar label="Protein" consumed={protein.consumed} target={protein.target} color="bg-blue-500" />
          <Bar label="Carbs"   consumed={carbs.consumed}   target={carbs.target}   color="bg-yellow-400" />
          <Bar label="Fat"     consumed={fat.consumed}     target={fat.target}     color="bg-pink-400" />
        </div>
      </div>
    </div>
  )
}
