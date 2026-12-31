-- すでに tasks テーブルを作ったプロジェクト用。
-- SQL Editor に貼り付けて実行する。
-- ログイン前に作ったタスクは持ち主がいないので削除する。

alter table public.tasks
  add column if not exists user_id uuid references auth.users (id) on delete cascade;

delete from public.tasks
where user_id is null;

alter table public.tasks
  alter column user_id set default auth.uid();

alter table public.tasks
  alter column user_id set not null;

alter table public.tasks enable row level security;

drop policy if exists "tasks_select_anon" on public.tasks;
drop policy if exists "tasks_insert_anon" on public.tasks;
drop policy if exists "tasks_update_anon" on public.tasks;
drop policy if exists "tasks_delete_anon" on public.tasks;
drop policy if exists "tasks_select_own" on public.tasks;
drop policy if exists "tasks_insert_own" on public.tasks;
drop policy if exists "tasks_update_own" on public.tasks;
drop policy if exists "tasks_delete_own" on public.tasks;

create policy "tasks_select_own"
  on public.tasks
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "tasks_insert_own"
  on public.tasks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "tasks_update_own"
  on public.tasks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "tasks_delete_own"
  on public.tasks
  for delete
  to authenticated
  using (auth.uid() = user_id);
