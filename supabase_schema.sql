-- Create a table for public caregiver profiles
create table caregivers (
  id uuid references auth.users on delete cascade not null primary key,
  first_name text,
  last_name text,
  location text,
  gender text check (gender in ('M', 'F')),
  age int,
  role text,
  experience int,
  skills text[], -- Array of strings
  bio text,
  hourly_rate numeric,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table caregivers enable row level security;

-- Create policies
-- 1. Everyone can view caregivers (Public Read)
create policy "Public profiles are viewable by everyone."
  on caregivers for select
  using ( true );

-- 2. Users can insert their own profile (Authenticated Insert)
create policy "Users can insert their own profile."
  on caregivers for insert
  with check ( auth.uid() = id );

-- 3. Users can update their own profile (Authenticated Update)
create policy "Users can update own profile."
  on caregivers for update
  using ( auth.uid() = id );
