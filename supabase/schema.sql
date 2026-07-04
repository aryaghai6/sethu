-- ════════════════════════════════════════════════════════════════
-- SETHU — Full Database Schema
-- Run this in: supabase.com → your project → SQL Editor → New query
-- ════════════════════════════════════════════════════════════════

create extension if not exists "uuid-ossp";

-- ── PROFILES ────────────────────────────────────────────────────
create table public.profiles (
  id                  uuid references auth.users(id) on delete cascade primary key,
  name                text not null,
  height_cm           numeric(5,1),
  current_weight_kg   numeric(5,2),
  training_age_months integer default 0,
  goal                text check (goal in ('cut','bulk','maintain','recomp')) default 'maintain',
  activity_level      text check (activity_level in ('sedentary','light','moderate','active','very_active')) default 'moderate',
  diet_type           text check (diet_type in ('vegetarian','non_vegetarian','eggetarian','vegan','jain')) default 'non_vegetarian',
  created_at          timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', 'User'));
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── EXERCISES ───────────────────────────────────────────────────
create table public.exercises (
  id               uuid default uuid_generate_v4() primary key,
  name             text not null unique,
  muscle_group     text not null,
  secondary_muscles text[] default '{}',
  equipment        text not null,
  is_compound      boolean default false,
  is_unilateral    boolean default false,
  video_url        text,
  created_at       timestamptz default now()
);
alter table public.exercises enable row level security;
create policy "Exercises are public read" on public.exercises for select using (true);

-- ── WORKOUT SESSIONS ────────────────────────────────────────────
create table public.workout_sessions (
  id                uuid default uuid_generate_v4() primary key,
  user_id           uuid references public.profiles(id) on delete cascade not null,
  date              date not null default current_date,
  duration_min      integer,
  notes             text,
  perceived_fatigue integer check (perceived_fatigue between 1 and 10),
  session_rpe       integer check (session_rpe between 1 and 10),
  created_at        timestamptz default now()
);
alter table public.workout_sessions enable row level security;
create policy "Users manage own sessions" on public.workout_sessions for all using (auth.uid() = user_id);
create index idx_sessions_user_date on public.workout_sessions(user_id, date desc);

-- ── SETS ────────────────────────────────────────────────────────
create table public.sets (
  id           uuid default uuid_generate_v4() primary key,
  session_id   uuid references public.workout_sessions(id) on delete cascade not null,
  exercise_id  uuid references public.exercises(id) not null,
  set_number   integer not null,
  weight_kg    numeric(6,2) not null default 0,
  reps         integer not null,
  rpe          integer check (rpe between 1 and 10),
  is_warmup    boolean default false,
  is_pr        boolean default false,
  rest_seconds integer,
  created_at   timestamptz default now()
);
alter table public.sets enable row level security;
create policy "Users manage own sets" on public.sets for all using (
  exists (select 1 from public.workout_sessions s where s.id = session_id and s.user_id = auth.uid())
);
create index idx_sets_session   on public.sets(session_id);
create index idx_sets_exercise  on public.sets(exercise_id);

-- ── BODY METRICS ────────────────────────────────────────────────
create table public.body_metrics (
  id                 uuid default uuid_generate_v4() primary key,
  user_id            uuid references public.profiles(id) on delete cascade not null,
  date               date not null default current_date,
  weight_kg          numeric(5,2),
  waist_cm           numeric(5,1),
  bodyfat_pct        numeric(4,1),
  progress_photo_url text,
  created_at         timestamptz default now()
);
alter table public.body_metrics enable row level security;
create policy "Users manage own metrics" on public.body_metrics for all using (auth.uid() = user_id);

-- ── FOODS ───────────────────────────────────────────────────────
create table public.foods (
  id             uuid default uuid_generate_v4() primary key,
  name           text not null,
  aliases        text[] default '{}',
  category       text,
  serving_unit   text not null default 'gram',
  serving_size_g numeric(7,2) not null default 100,
  is_composite   boolean default false,
  region_tag     text default 'generic',
  calories       numeric(7,2) default 0,
  protein_g      numeric(7,2) default 0,
  carbs_g        numeric(7,2) default 0,
  fat_g          numeric(7,2) default 0,
  fiber_g        numeric(7,2) default 0,
  sugar_g        numeric(7,2) default 0,
  sodium_mg      numeric(8,2) default 0,
  potassium_mg   numeric(8,2) default 0,
  calcium_mg     numeric(8,2) default 0,
  iron_mg        numeric(7,3) default 0,
  magnesium_mg   numeric(8,2) default 0,
  zinc_mg        numeric(7,3) default 0,
  vitamin_a_mcg  numeric(8,2) default 0,
  vitamin_c_mg   numeric(7,2) default 0,
  vitamin_d_mcg  numeric(7,3) default 0,
  vitamin_b12_mcg numeric(7,3) default 0,
  folate_mcg     numeric(8,2) default 0,
  omega3_mg      numeric(8,2) default 0,
  created_at     timestamptz default now()
);
alter table public.foods enable row level security;
create policy "Foods are public read" on public.foods for select using (true);
create index idx_foods_fts on public.foods using gin(to_tsvector('simple', name));
create index idx_foods_aliases on public.foods using gin(aliases);

-- ── RECIPES ─────────────────────────────────────────────────────
create table public.recipes (
  id             uuid default uuid_generate_v4() primary key,
  user_id        uuid references public.profiles(id) on delete cascade not null,
  name           text not null,
  ingredients    jsonb not null default '[]',
  total_servings integer not null default 1,
  created_at     timestamptz default now()
);
alter table public.recipes enable row level security;
create policy "Users manage own recipes" on public.recipes for all using (auth.uid() = user_id);

-- ── MEAL LOGS ───────────────────────────────────────────────────
create table public.meal_logs (
  id              uuid default uuid_generate_v4() primary key,
  user_id         uuid references public.profiles(id) on delete cascade not null,
  logged_at       timestamptz not null default now(),
  meal_type       text check (meal_type in ('breakfast','lunch','dinner','snack','pre_workout','post_workout')) not null,
  food_id         uuid references public.foods(id),
  recipe_id       uuid references public.recipes(id),
  quantity        numeric(7,2) not null,
  quantity_unit   text not null default 'gram',
  logged_via      text check (logged_via in ('search','camera','barcode','recipe','voice')) default 'search',
  photo_url       text,
  calories        numeric(7,2),
  protein_g       numeric(7,2),
  carbs_g         numeric(7,2),
  fat_g           numeric(7,2),
  fiber_g         numeric(7,2),
  iron_mg         numeric(7,3),
  calcium_mg      numeric(8,2),
  vitamin_b12_mcg numeric(7,3),
  vitamin_d_mcg   numeric(7,3),
  created_at      timestamptz default now()
);
alter table public.meal_logs enable row level security;
create policy "Users manage own meal logs" on public.meal_logs for all using (auth.uid() = user_id);
create index idx_meal_logs_user_date on public.meal_logs(user_id, logged_at desc);

-- ── DAILY TARGETS ───────────────────────────────────────────────
create table public.daily_targets (
  id               uuid default uuid_generate_v4() primary key,
  user_id          uuid references public.profiles(id) on delete cascade not null,
  date             date not null default current_date,
  calorie_target   integer not null default 2200,
  protein_target_g integer not null default 160,
  carb_target_g    integer not null default 240,
  fat_target_g     integer not null default 65,
  fiber_target_g   integer not null default 35,
  iron_target_mg   numeric(5,1) default 17,
  calcium_target_mg integer default 600,
  is_training_day  boolean default true,
  unique(user_id, date)
);
alter table public.daily_targets enable row level security;
create policy "Users manage own targets" on public.daily_targets for all using (auth.uid() = user_id);

-- ── EXERCISE SEED (20 exercises) ────────────────────────────────
insert into public.exercises (name, muscle_group, secondary_muscles, equipment, is_compound) values
  ('Barbell Back Squat',     'quads',      array['glutes','hamstrings','core'], 'barbell',    true),
  ('Barbell Bench Press',    'chest',      array['triceps','shoulders'],        'barbell',    true),
  ('Deadlift',               'back',       array['glutes','hamstrings','core'], 'barbell',    true),
  ('Pull-up',                'back',       array['biceps','core'],              'bodyweight', true),
  ('Overhead Press',         'shoulders',  array['triceps','core'],             'barbell',    true),
  ('Barbell Row',            'back',       array['biceps','core'],              'barbell',    true),
  ('Romanian Deadlift',      'hamstrings', array['glutes','back'],              'barbell',    true),
  ('Dumbbell Lunge',         'quads',      array['glutes','hamstrings'],        'dumbbell',   false),
  ('Incline Dumbbell Press', 'chest',      array['shoulders','triceps'],        'dumbbell',   true),
  ('Cable Row',              'back',       array['biceps'],                     'cable',      false),
  ('Dumbbell Curl',          'biceps',     array['forearms'],                   'dumbbell',   false),
  ('Tricep Pushdown',        'triceps',    array[],                             'cable',      false),
  ('Leg Press',              'quads',      array['glutes','hamstrings'],        'machine',    false),
  ('Lateral Raise',          'shoulders',  array[],                             'dumbbell',   false),
  ('Face Pull',              'shoulders',  array['back'],                       'cable',      false),
  ('Plank',                  'core',       array['shoulders'],                  'bodyweight', false),
  ('Hip Thrust',             'glutes',     array['hamstrings'],                 'barbell',    false),
  ('Leg Curl',               'hamstrings', array[],                             'machine',    false),
  ('Calf Raise',             'calves',     array[],                             'machine',    false),
  ('Dumbbell Row',           'back',       array['biceps'],                     'dumbbell',   false);
