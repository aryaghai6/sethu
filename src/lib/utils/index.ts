import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { FoodNutrients, ServingUnit } from '@/lib/types'

// ─── Tailwind class merge ─────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── Epley 1RM formula ────────────────────────────────────────────────────────
// Estimates one-rep max from a set of weight x reps
export function epley1RM(weight: number, reps: number): number {
  if (reps === 1) return weight
  return Math.round(weight * (1 + reps / 30))
}

// ─── Serving unit → grams conversion ─────────────────────────────────────────
// Default gram weights per unit for Indian portions
export const SERVING_UNIT_GRAMS: Record<ServingUnit, number> = {
  katori:  150,   // standard katori ~150ml ≈ 150g for most dal/sabzi
  roti:     35,   // one medium roti (30cm diameter)
  piece:    80,   // generic — varies by food, override with food.serving_size_g
  glass:   240,
  cup:     240,
  gram:      1,
  ml:        1,
  tbsp:     15,
  tsp:       5,
}

export function gramsFromServing(quantity: number, unit: ServingUnit, foodServingGrams?: number): number {
  const baseGrams = foodServingGrams ?? SERVING_UNIT_GRAMS[unit]
  return quantity * baseGrams
}

// ─── Nutrient scaling ────────────────────────────────────────────────────────
// Scale nutrients from per-100g values to actual grams consumed
export function scaleNutrients(per100g: FoodNutrients, grams: number): FoodNutrients {
  const factor = grams / 100
  return Object.fromEntries(
    Object.entries(per100g).map(([k, v]) => [k, Math.round(v * factor * 100) / 100])
  ) as unknown as FoodNutrients
}

// ─── Nutrient totals ─────────────────────────────────────────────────────────
export function sumNutrients(items: FoodNutrients[]): FoodNutrients {
  const zero: FoodNutrients = {
    calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0, sugar_g: 0,
    sodium_mg: 0, potassium_mg: 0, calcium_mg: 0, iron_mg: 0, magnesium_mg: 0,
    zinc_mg: 0, vitamin_a_mcg: 0, vitamin_c_mg: 0, vitamin_d_mcg: 0,
    vitamin_b12_mcg: 0, folate_mcg: 0, omega3_mg: 0,
  }
  return items.reduce((acc, n) => {
    return Object.fromEntries(
      Object.entries(acc).map(([k, v]) => [k, v + (n[k as keyof FoodNutrients] ?? 0)])
    ) as unknown as FoodNutrients
  }, zero)
}

// ─── Warm-up set generator ────────────────────────────────────────────────────
export function generateWarmupSets(workingWeightKg: number) {
  return [
    { pct: 40, weight: Math.round(workingWeightKg * 0.4 / 2.5) * 2.5, reps: 10, label: '40%' },
    { pct: 60, weight: Math.round(workingWeightKg * 0.6 / 2.5) * 2.5, reps: 6,  label: '60%' },
    { pct: 80, weight: Math.round(workingWeightKg * 0.8 / 2.5) * 2.5, reps: 3,  label: '80%' },
  ]
}

// ─── Plate calculator ─────────────────────────────────────────────────────────
// Returns plates needed on each side for a given total (assumes 20kg bar)
export function calculatePlates(totalKg: number, barKg = 20) {
  const available = [20, 15, 10, 5, 2.5, 1.25]
  let remaining = (totalKg - barKg) / 2
  const plates: { weight: number; count: number }[] = []

  for (const plate of available) {
    if (remaining <= 0) break
    const count = Math.floor(remaining / plate)
    if (count > 0) {
      plates.push({ weight: plate, count })
      remaining -= count * plate
    }
  }
  return plates
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}
