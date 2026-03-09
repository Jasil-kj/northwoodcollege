-- Supabase Setup Script for EduReach Academy

-- 1. inquiries table
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text not null,
  course text,
  message text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. faculty table
create table public.faculty (
  id uuid primary key default gen_random_uuid(),
  name text,
  title text,
  department text,
  photo text,
  description text
);

-- 3. departments table
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text,
  icon text,
  description text
);

-- 4. scholarships table
create table public.scholarships (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  apply_link text
);

-- 5. gallery table
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text,
  caption text,
  category text
);

-- Note: Ensure Row Level Security (RLS) is disabled for testing or properly configured if going to production.
-- For a quick demo/testing phase, you can disable RLS for these tables:
-- alter table public.faculty disable row level security;
-- alter table public.departments disable row level security;
-- alter table public.scholarships disable row level security;
-- alter table public.gallery disable row level security;
-- alter table public.inquiries disable row level security;
