'use client'

// TODO Day 16: pull from real meal_logs aggregated data
const MICROS = [
  { label: 'Iron',       consumed: 11,  target: 17,  unit: 'mg',  warn: true  },
  { label: 'Calcium',    consumed: 480, target: 600, unit: 'mg',  warn: false },
  { label: 'Vitamin B12',consumed: 0.6, target: 1,   unit: 'mcg', warn: true  },
  { label: 'Vitamin D',  consumed: 3,   target: 10,  unit: 'mcg', warn: true  },
  { label: 'Fiber',      consumed: 18,  target: 35,  unit: 'g',   warn: false },
  { label: 'Zinc',       consumed: 7,   target: 12,  unit: 'mg',  warn: false },
]

export default function MicroNutrientPanel() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
      {MICROS.map(({ label, consumed, target, unit, warn }) => {
        const pct = Math.min((consumed / target) * 100, 100)
        const low = pct < 60
        return (
          <div key={label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                {warn && low && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />}
                {label}
              </span>
              <span className="text-slate-500">
                {consumed}<span className="text-slate-300"> / {target}{unit}</span>
              </span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${low ? 'bg-amber-400' : 'bg-green-500'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )
      })}
      <p className="text-[11px] text-slate-400 pt-1">
        🔶 Under 60% of daily target — based on ICMR 2020 RDAs
      </p>
    </div>
  )
}
