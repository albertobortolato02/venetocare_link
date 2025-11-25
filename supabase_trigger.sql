-- Function to automatically create caregiver profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  -- Check if the new user has the role 'caregiver' in their metadata
  if new.raw_user_meta_data->>'role' = 'caregiver' then
    insert into public.caregivers (
      id,
      first_name,
      last_name,
      location,
      gender,
      age,
      role,
      experience,
      skills,
      hourly_rate
    )
    values (
      new.id,
      new.raw_user_meta_data->>'first_name',
      new.raw_user_meta_data->>'last_name',
      new.raw_user_meta_data->>'location',
      new.raw_user_meta_data->>'gender',
      (new.raw_user_meta_data->>'age')::int,
      new.raw_user_meta_data->>'caregiver_role',
      (new.raw_user_meta_data->>'experience')::int,
      -- Convert JSONB array to Text Array
      (select array_agg(x) from jsonb_array_elements_text(new.raw_user_meta_data->'skills') t(x)),
      0 -- Default hourly rate
    );
  end if;
  return new;
end;
$$;

-- Create the trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
