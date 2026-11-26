begin;
create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.learning_progress enable row level security;
revoke all on public.learning_progress from anon;
grant select, insert, update on public.learning_progress to authenticated;
create policy "Read own learning progress" on public.learning_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own learning progress" on public.learning_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own learning progress" on public.learning_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create or replace function public.save_learning_progress(p_expected bigint, p_state jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare uid uuid := auth.uid(); affected integer; new_revision bigint; saved timestamptz;
begin
  if uid is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if jsonb_typeof(p_state) is distinct from 'object' or p_state->>'version' is distinct from '2'
    or jsonb_typeof(p_state->'records') is distinct from 'object'
    or p_state#>>'{cloudMeta,profile}' is distinct from 'supabase:' || uid::text
    or octet_length(p_state::text) > 4500000 then
    raise exception 'Invalid progress snapshot' using errcode='22023';
  end if;
  if p_expected is null then
    insert into public.learning_progress(user_id, revision, state) values (uid, 1, p_state)
    on conflict (user_id) do nothing returning revision, updated_at into new_revision, saved;
  else
    update public.learning_progress set revision=revision+1, state=p_state, updated_at=now()
    where user_id=uid and revision=p_expected returning revision, updated_at into new_revision, saved;
  end if;
  get diagnostics affected = row_count;
  if affected=0 then return jsonb_build_object('error','revision_conflict'); end if;
  return jsonb_build_object('profile','supabase:' || uid::text,'etag',new_revision::text,'savedAt',floor(extract(epoch from saved)*1000));
end $$;
revoke execute on function public.save_learning_progress(bigint,jsonb) from public, anon;
grant execute on function public.save_learning_progress(bigint,jsonb) to authenticated;
commit;
