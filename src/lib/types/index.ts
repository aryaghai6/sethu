// ─── User ────────────────────────────────────────────────────────────────────
export type Goal = 'cut' | 'bulk' | 'maintain' | 'recomp'
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
export type DietType = 'vegetarian' | 'non_vegetarian' | 'eggetarian' | 'vegan' | 'jain'

export interface UserProfile {
  id: string
  email: string
  name: string
  height_cm: number
  current_weight_kg: number
  training_age_months: number
  goal: Goal
  activity_level: ActivityLevel
  diet_type: DietType
  created_at: string
}

// ─── Workout ─────────────────────────────────────────────────────────────────
export type MuscleGroup =
  | 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps'
  | 'forearms' | 'core' | 'quads' | 'hamstrings' | 'glutes'
  | 'calves' | 'full_body'

export type Equipment =
  | 'barbell' | 'dumbbell' | 'cable' | 'machine'
  | 'bodyweight' | 'kettlebell' | 'resistance_band' | 'other'

export interface Exercise {
  id: string
  name: string
  muscle_group: MuscleGroup
  secondary_muscles: MuscleGroup[]
  equipment: Equipment
  is_compound: boolean
  is_unilateral: boolean
  video_url?: string
}

export interface SetLog {
  id: string
  session_id: string
  exercise_id: string
  exercise?: Exercise
  set_number: number
  weight_kg: number
  reps: number
  rpe?: number           // 1-10 Rate of Perceived Exertion
  is_warmup: boolean
  is_pr: boolean
  rest_seconds?: number
  created_at: string
}

export interface WorkoutSession {
  id: string
  user_id: string
  date: string
  duration_min?: number
  notes?: string
  perceived_fatigue?: number   // 1-10
  session_rpe?: number         // 1-10
  sets?: SetLog[]
  created_at: string
}

// ─── Nutrition ───────────────────────────────────────────────────────────────
export type ServingUnit = 'katori' | 'roti' | 'piece' | 'glass' | 'cup' | 'gram' | 'ml' | 'tbsp' | 'tsp'
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_workout' | 'post_workout'
export type LoggedVia = 'search' | 'camera' | 'barcode' | 'recipe' | 'voice'
export type RegionTag = 'north' | 'south' | 'east' | 'west' | 'street' | 'packaged' | 'generic'

export interface FoodNutrients {
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
  fiber_g: number
  sugar_g: number
  sodium_mg: number
  potassium_mg: number
  calcium_mg: number
  iron_mg: number
  magnesium_mg: number
  zinc_mg: number
  vitamin_a_mcg: number
  vitamin_c_mg: number
  vitamin_d_mcg: number
  vitamin_b12_mcg: number
  folate_mcg: number
  omega3_mg: number
}

export interface Food {
  id: string
  name: string
  aliases: string[]            // regional names — 'pohe', 'poha', 'aval' all map here
  category: string
  serving_unit: ServingUnit
  serving_size_g: number       // how many grams = 1 serving_unit
  is_composite: boolean        // true for thali, biryani etc
  region_tag: RegionTag
  nutrients_per_100g: FoodNutrients
}

export interface RecipeIngredient {
  food_id: string
  food?: Food
  quantity: number
  unit: ServingUnit
}

export interface Recipe {
  id: string
  user_id: string
  name: string
  ingredients: RecipeIngredient[]
  total_servings: number
  created_at: string
}

export interface MealLog {
  id: string
  user_id: string
  datetime: string
  meal_type: MealType
  food_id?: string
  food?: Food
  recipe_id?: string
  recipe?: Recipe
  quantity: number
  quantity_unit: ServingUnit
  logged_via: LoggedVia
  photo_url?: string
  nutrients?: FoodNutrients   // computed at log time
  created_at: string
}

// ─── Body Metrics ────────────────────────────────────────────────────────────
export interface BodyMetric {
  id: string
  user_id: string
  date: string
  weight_kg: number
  waist_cm?: number
  bodyfat_pct?: number
  progress_photo_url?: string
  created_at: string
}

// ─── Daily Targets ───────────────────────────────────────────────────────────
export interface DailyTargets {
  id: string
  user_id: string
  date: string
  calorie_target: number
  protein_target_g: number
  carb_target_g: number
  fat_target_g: number
  fiber_target_g: number
  iron_target_mg: number
  calcium_target_mg: number
  is_training_day: boolean
}

// ─── Dashboard / Aggregates ──────────────────────────────────────────────────
export interface DailyNutritionSummary {
  date: string
  totals: FoodNutrients
  targets: DailyTargets
  meal_count: number
  log_count: number
}

export interface WeeklyVolume {
  muscle_group: MuscleGroup
  total_sets: number
  recommended_min: number
  recommended_max: number
}
