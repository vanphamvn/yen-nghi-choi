begin;
create table public.yen_inv_items(
 id uuid primary key default gen_random_uuid(), name text not null unique check(length(btrim(name)) between 1 and 100),
 unit text not null check(length(btrim(unit)) between 1 and 20),
 price numeric check(price between 0 and 1000000000), pack numeric not null check(pack between 0.000001 and 1000000000),
 lead integer not null check(lead between 0 and 90), cover integer not null check(cover between 1 and 90), buffer integer not null check(buffer between 0 and 30),
 free_min numeric not null default 0 check(free_min between 0 and 1000000000), active boolean not null default true
);
create table public.yen_inv_counts(
 id uuid primary key default gen_random_uuid(), item_id uuid not null references public.yen_inv_items(id),
 day date not null, stock numeric not null check(stock between 0 and 1000000000),
 used numeric check(used between 0 and 1000000000), incoming numeric not null default 0 check(incoming between 0 and 1000000000),
 arrival date, factor numeric not null default 1 check(factor>0 and factor<=10),
 actor uuid not null default auth.uid() references public.yen_ops_members(user_id), created_at timestamptz not null default now(),
 check(day <= (now() at time zone 'Asia/Ho_Chi_Minh')::date),
 check((incoming=0 and arrival is null) or (incoming>0 and arrival is not null and arrival>=day))
);
comment on column public.yen_inv_counts.used is 'Actual measured consumption on preceding calendar day, nullable when unknown; latest snapshot for each day wins.';
create index yen_inv_counts_item_day_idx on public.yen_inv_counts(item_id,day desc,created_at desc);
create index yen_inv_counts_actor_idx on public.yen_inv_counts(actor);
create table public.yen_inv_drinks(id uuid primary key default gen_random_uuid(),name text not null unique check(length(btrim(name)) between 1 and 100),active boolean not null default true);
create table public.yen_inv_recipe_lines(drink_id uuid not null references public.yen_inv_drinks(id),item_id uuid not null references public.yen_inv_items(id),qty numeric not null check(qty>0 and qty<=1000000000),primary key(drink_id,item_id));
create index yen_inv_recipe_item_idx on public.yen_inv_recipe_lines(item_id);
create table public.yen_inv_sales(drink_id uuid not null references public.yen_inv_drinks(id),day date not null check(day <= (now() at time zone 'Asia/Ho_Chi_Minh')::date),qty integer not null check(qty between 0 and 1000000),primary key(drink_id,day));
create index yen_inv_sales_day_idx on public.yen_inv_sales(day);
create table public.yen_inv_plans(id uuid primary key default gen_random_uuid(),item_id uuid not null references public.yen_inv_items(id),day date not null default ((now() at time zone 'Asia/Ho_Chi_Minh')::date),qty numeric not null check(qty>0 and qty<=1000000000),unit text not null check(length(btrim(unit)) between 1 and 20),price numeric check(price between 0 and 1000000000),note text not null default '' check(length(note)<=1000),status text not null default 'draft' check(status in ('draft','approved','cancelled')),actor uuid not null default auth.uid() references public.yen_ops_members(user_id),created_at timestamptz not null default now(),reviewer uuid references public.yen_ops_members(user_id),reviewed_at timestamptz);
create unique index yen_inv_plans_one_draft on public.yen_inv_plans(item_id) where status='draft';
create index yen_inv_plans_item_idx on public.yen_inv_plans(item_id);
create index yen_inv_plans_actor_idx on public.yen_inv_plans(actor);
create index yen_inv_plans_reviewer_idx on public.yen_inv_plans(reviewer);
alter table public.yen_inv_items enable row level security;
revoke all on public.yen_inv_items from public,anon,authenticated;
grant select on public.yen_inv_items to authenticated;
create policy yen_inv_items_manager_read on public.yen_inv_items for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_items_manager_insert on public.yen_inv_items for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_items_manager_update on public.yen_inv_items for update to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager')) with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
alter table public.yen_inv_counts enable row level security;
revoke all on public.yen_inv_counts from public,anon,authenticated;
grant select on public.yen_inv_counts to authenticated;
create policy yen_inv_counts_manager_read on public.yen_inv_counts for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_counts_manager_insert on public.yen_inv_counts for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager') and actor=(select auth.uid()));

alter table public.yen_inv_drinks enable row level security;
revoke all on public.yen_inv_drinks from public,anon,authenticated;
grant select on public.yen_inv_drinks to authenticated;
create policy yen_inv_drinks_manager_read on public.yen_inv_drinks for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_drinks_manager_insert on public.yen_inv_drinks for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_drinks_manager_update on public.yen_inv_drinks for update to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager')) with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
alter table public.yen_inv_recipe_lines enable row level security;
revoke all on public.yen_inv_recipe_lines from public,anon,authenticated;
grant select on public.yen_inv_recipe_lines to authenticated;
create policy yen_inv_recipe_lines_manager_read on public.yen_inv_recipe_lines for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_recipe_lines_manager_insert on public.yen_inv_recipe_lines for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_recipe_lines_manager_update on public.yen_inv_recipe_lines for update to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager')) with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
alter table public.yen_inv_sales enable row level security;
revoke all on public.yen_inv_sales from public,anon,authenticated;
grant select on public.yen_inv_sales to authenticated;
create policy yen_inv_sales_manager_read on public.yen_inv_sales for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_sales_manager_insert on public.yen_inv_sales for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_sales_manager_update on public.yen_inv_sales for update to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager')) with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
alter table public.yen_inv_plans enable row level security;
revoke all on public.yen_inv_plans from public,anon,authenticated;
grant select on public.yen_inv_plans to authenticated;
create policy yen_inv_plans_manager_read on public.yen_inv_plans for select to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
create policy yen_inv_plans_manager_insert on public.yen_inv_plans for insert to authenticated with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager') and actor=(select auth.uid()) and status='draft' and reviewer is null and reviewed_at is null);
create policy yen_inv_plans_manager_update on public.yen_inv_plans for update to authenticated using (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager') and status='draft') with check (exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and m.role='manager'));
grant insert(name,unit,price,pack,lead,cover,buffer,free_min,active),update(name,price,pack,lead,cover,buffer,free_min,active) on public.yen_inv_items to authenticated;
grant insert(item_id,day,stock,used,incoming,arrival,factor) on public.yen_inv_counts to authenticated;
grant insert(name,active),update(name,active) on public.yen_inv_drinks to authenticated;
grant insert(drink_id,item_id,qty),update(qty) on public.yen_inv_recipe_lines to authenticated;
grant insert(drink_id,day,qty),update(qty) on public.yen_inv_sales to authenticated;
grant insert(item_id,qty,unit,price,note),update(status) on public.yen_inv_plans to authenticated;
create function public.yen_inv_review_plan() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.status<>'draft' or new.status not in ('approved','cancelled') then raise exception 'Invalid transition'; end if;
 new.reviewer=auth.uid();new.reviewed_at=now();return new;
end;$$;
revoke all on function public.yen_inv_review_plan() from public,anon,authenticated;
create trigger yen_inv_plan_review before update on public.yen_inv_plans for each row execute function public.yen_inv_review_plan();
commit;