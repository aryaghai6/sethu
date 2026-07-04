import { DailyTargets } from '@/lib/types'

// ─── Default daily targets (training day) ────────────────────────────────────
// These are starting points — overridden by user's calculated TDEE on setup
export const DEFAULT_TRAINING_TARGETS: Partial<DailyTargets> = {
  calorie_target: 2200,
  protein_target_g: 160,
  carb_target_g: 240,
  fat_target_g: 65,
  fiber_target_g: 35,
  iron_target_mg: 17,       // ICMR RDA for Indian adult male (higher for women: 21mg)
  calcium_target_mg: 600,   // ICMR RDA
  is_training_day: true,
}

export const DEFAULT_REST_TARGETS: Partial<DailyTargets> = {
  calorie_target: 1900,
  protein_target_g: 160,
  carb_target_g: 190,
  fat_target_g: 65,
  fiber_target_g: 35,
  iron_target_mg: 17,
  calcium_target_mg: 600,
  is_training_day: false,
}

// ─── Micronutrient RDAs (ICMR 2020 values) ───────────────────────────────────
export const MICRO_RDAS = {
  iron_mg:        { male: 17,  female: 21,  label: 'Iron',       unit: 'mg' },
  calcium_mg:     { male: 600, female: 600, label: 'Calcium',    unit: 'mg' },
  vitamin_d_mcg:  { male: 10,  female: 10,  label: 'Vitamin D',  unit: 'mcg' },
  vitamin_b12_mcg:{ male: 1,   female: 1,   label: 'Vitamin B12',unit: 'mcg' },
  zinc_mg:        { male: 12,  female: 10,  label: 'Zinc',       unit: 'mg' },
  magnesium_mg:   { male: 340, female: 310, label: 'Magnesium',  unit: 'mg' },
  folate_mcg:     { male: 200, female: 200, label: 'Folate',     unit: 'mcg' },
  fiber_g:        { male: 40,  female: 40,  label: 'Fiber',      unit: 'g' },
}

// ─── Weekly volume targets per muscle group (sets) ───────────────────────────
// Based on Israetel/Renaissance Periodization recommendations
export const VOLUME_TARGETS = {
  chest:       { min: 10, max: 20 },
  back:        { min: 10, max: 25 },
  shoulders:   { min: 6,  max: 20 },
  biceps:      { min: 6,  max: 20 },
  triceps:     { min: 6,  max: 20 },
  quads:       { min: 8,  max: 20 },
  hamstrings:  { min: 6,  max: 20 },
  glutes:      { min: 4,  max: 16 },
  calves:      { min: 6,  max: 16 },
  core:        { min: 4,  max: 16 },
}

// ─── Indian portion unit labels ───────────────────────────────────────────────
export const UNIT_LABELS: Record<string, string> = {
  katori: 'Katori (bowl)',
  roti:   'Roti / Chapati',
  piece:  'Piece',
  glass:  'Glass',
  cup:    'Cup',
  gram:   'Grams (g)',
  ml:     'ml',
  tbsp:   'Tablespoon',
  tsp:    'Teaspoon',
}

export const APP_NAME = 'SETHU'
export const APP_TAGLINE = 'Strength · Energy · Tracking · Health · Unified'
