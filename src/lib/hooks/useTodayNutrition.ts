'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { sumNutrients, scaleNutrients, gramsFromServing } from '@/lib/utils'
import { FoodNutrients, ServingUnit } from '@/lib/types'

const EMPTY: FoodNutrients = {
  calories:0, protein_g:0, carbs_g:0, fat_g:0, fiber_g:0, sugar_g:0,
  sodium_mg:0, potassium_mg:0, calcium_mg:0, iron_mg:0, magnesium_mg:0,
  zinc_mg:0, vitamin_a_mcg:0, vitamin_c_mg:0, vitamin_d_mcg:0,
  vitamin_b12_mcg:0, folate_mcg:0, omega3_mg:0,
}

export function useTodayNutrition() {
  const [totals, setTotals] = useState<FoodNutrients>(EMPTY)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const today = new Date().toISOString().split('T')[0]

      const { data: logs } = await supabase
        .from('meal_logs')
        .select('*, foods(*)')
        .gte('logged_at', `${today}T00:00:00`)
        .lte('logged_at', `${today}T23:59:59`)

      if (!logs || logs.length === 0) { setLoading(false); return }

      const nutrients = logs.map(log => {
        // Use snapshotted values if available (logged after schema update)
        if (log.calories !== null) {
          return {
            calories: log.calories ?? 0,
            protein_g: log.protein_g ?? 0,
            carbs_g: log.carbs_g ?? 0,
            fat_g: log.fat_g ?? 0,
            fiber_g: log.fiber_g ?? 0,
            iron_mg: log.iron_mg ?? 0,
            calcium_mg: log.calcium_mg ?? 0,
            vitamin_b12_mcg: log.vitamin_b12_mcg ?? 0,
            vitamin_d_mcg: log.vitamin_d_mcg ?? 0,
            sugar_g: 0, sodium_mg: 0, potassium_mg: 0, magnesium_mg: 0,
            zinc_mg: 0, vitamin_a_mcg: 0, vitamin_c_mg: 0, folate_mcg: 0, omega3_mg: 0,
          } as FoodNutrients
        }
        // Compute from food nutrients
        if (!log.foods) return EMPTY
        const grams = gramsFromServing(log.quantity, log.quantity_unit as ServingUnit, log.foods.serving_size_g)
        return scaleNutrients(log.foods as unknown as FoodNutrients, grams)
      })

      setTotals(sumNutrients(nutrients))
      setLoading(false)
    }

    fetch()
  }, [])

  return { totals, loading }
}
