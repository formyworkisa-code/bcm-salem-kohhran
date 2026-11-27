-- Run this once in Supabase SQL Editor.
-- Returns only the signed-in user's own Admin/Treasurer role.
-- It does not expose the admin_roles table to the browser.

create or replace function public.get_current_admin_role()
returns text
language sql
security definer
stable
set search_path = ''
as $$
  select ar.role::text
  from public.admin_roles as ar
  where ar.user_id = (select auth.uid())
    and ar.role in ('admin', 'treasurer')
  limit 1;
$$;

revoke all on function public.get_current_admin_role() from public;
grant execute on function public.get_current_admin_role() to authenticated;
