-- Run only in a dedicated synthetic-data staging project. No real applicants.
begin;
create schema if not exists yen_hr_private;
revoke all on schema yen_hr_private from public, anon, authenticated;
create table yen_hr_private.members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('owner','manager')),
 enabled boolean not null default true
);
create table yen_hr_private.interviews (
 id text primary key check(id ~ '^PV-[A-F0-9]{16}$'),
 record jsonb not null,
 revision integer not null default 1 check(revision>0),
 created_by uuid not null, updated_by uuid not null,
 updated_at timestamptz not null default now()
);
create table yen_hr_private.events (
 event_id bigint generated always as identity primary key,
 record_id text not null, actor uuid not null,
 action text not null check(action in ('create','update','delete')),
 revision integer not null, at timestamptz not null default now()
);
alter table yen_hr_private.members enable row level security;
alter table yen_hr_private.interviews enable row level security;
alter table yen_hr_private.events enable row level security;
revoke all on all tables in schema yen_hr_private from public, anon, authenticated;
-- RPC is the only application interface; each branch checks current membership.
create function yen_hr_private.yen_hr_v1(p_action text,p_record jsonb default null,p_revision integer default null,p_id text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid(); member_role text; row_data yen_hr_private.interviews%rowtype; rec_id text; result jsonb; allowed text[]; k text; item jsonb; age text;
begin
 select role into member_role from yen_hr_private.members where user_id=actor and enabled;
 if actor is null or member_role is null then raise exception 'HR access denied' using errcode='42501'; end if;
 if p_action='list' then
  select coalesce(jsonb_agg(to_jsonb(i) order by i.updated_at desc),'[]'::jsonb) into result from (select id,record,revision,updated_at from yen_hr_private.interviews order by updated_at desc limit 250) i;
  return jsonb_build_object('role',member_role,'records',result);
 elsif p_action='history' then
  select coalesce(jsonb_agg(to_jsonb(e) order by e.event_id desc),'[]'::jsonb) into result from (select ev.event_id,ev.record_id,ev.actor,ev.action,ev.revision,ev.at from yen_hr_private.events ev where ev.record_id=p_id order by ev.event_id desc limit 100) e;
  return result;
 elsif p_action='save' then
  if p_record is null or jsonb_typeof(p_record) is distinct from 'object' or octet_length(p_record::text)>24000 or p_revision is null or p_revision<0 then raise exception 'Invalid record' using errcode='22023'; end if;
  rec_id:=p_record->>'id'; age:=p_record->>'age';
  if rec_id is null or rec_id !~ '^PV-[A-F0-9]{16}$' or age is null or age not in ('','minor','adult')
    or not (p_record ?& array['id','created','updated','age','scores','checks','role','schedule','evidence','decision','state'])
    or exists(select 1 from jsonb_object_keys(p_record) as x(key) where key not in ('id','created','updated','age','scores','checks','role','schedule','evidence','decision','state','answers'))
    or jsonb_typeof(p_record->'scores') is distinct from 'array' or jsonb_typeof(p_record->'checks') is distinct from 'array'
    or jsonb_typeof(p_record->'schedule') is distinct from 'string' or length(p_record->>'schedule')>300
    or jsonb_typeof(p_record->'evidence') is distinct from 'string' or length(p_record->>'evidence')>2000
    or coalesce(p_record->>'state','') not in ('draft','complete')
    or coalesce(p_record->>'role','') not in ('Chưa chốt','Phục vụ','Phụ quầy','Thu ngân','Barista','Đa nhiệm','Phụ trách ca')
    or coalesce(p_record->>'decision','') not in ('Chưa quyết định','Đánh giá thêm','Mời nhận việc có điều kiện','Không phù hợp','Ứng viên rút')
    or jsonb_typeof(p_record->'created') is distinct from 'string' or jsonb_typeof(p_record->'updated') is distinct from 'string'
    then raise exception 'Invalid record' using errcode='22023'; end if;
  perform (p_record->>'created')::timestamptz,(p_record->>'updated')::timestamptz;
  if jsonb_array_length(p_record->'scores')<>7 or exists(select 1 from jsonb_array_elements(p_record->'scores') s where s<>'null'::jsonb and s::text !~ '^[1-5]$') then raise exception 'Invalid scores' using errcode='22023'; end if;
  allowed:=array['common-0','common-1','common-2','end-0','end-1','end-2','end-3','end-4']||case age when 'minor' then array['minor-0','minor-1','minor-2','minor-3'] when 'adult' then array['adult-0','adult-1','adult-2'] else array[]::text[] end;
  if exists(select 1 from jsonb_array_elements(p_record->'checks') s where jsonb_typeof(s)<>'string' or not (s#>>'{}'=any(allowed))) or (select count(distinct s) from jsonb_array_elements(p_record->'checks') s)<>jsonb_array_length(p_record->'checks') then raise exception 'Invalid checks' using errcode='22023'; end if;
  if p_record ? 'answers' then
   if jsonb_typeof(p_record->'answers') is distinct from 'object' then raise exception 'Invalid answers' using errcode='22023'; end if;
   for k,item in select key,value from jsonb_each(p_record->'answers') loop
    if not (k ~ '^q-[0-9]$' or (age in ('minor','adult') and k ~ ('^'||age||'-[0-3]$'))) or jsonb_typeof(item) is distinct from 'object' or jsonb_typeof(item->'note') is distinct from 'string' or length(item->>'note')>200 or coalesce(item->>'status','') not in ('pending','asked','skipped') or (item->>'status'='skipped' and length(btrim(item->>'note'))=0) then raise exception 'Invalid answer' using errcode='22023'; end if;
    if exists(select 1 from jsonb_object_keys(item) as x(key) where key not in ('status','note')) then raise exception 'Invalid answer keys' using errcode='22023'; end if;
   end loop;
  end if;
  if p_record->>'state'='complete' and (age='' or p_record->'scores' @> '[null]'::jsonb or jsonb_array_length(p_record->'checks')<>cardinality(allowed)) then raise exception 'Incomplete record' using errcode='22023'; end if;
  if p_revision=0 then
   -- serialize creation against the staging quota
   perform pg_advisory_xact_lock(76262026);
   if (select count(*) from yen_hr_private.interviews)>=250 then raise exception 'Staging quota' using errcode='22023'; end if;
   insert into yen_hr_private.interviews(id,record,created_by,updated_by) values(rec_id,p_record,actor,actor) on conflict do nothing returning * into row_data;
  else
   update yen_hr_private.interviews set record=p_record,revision=revision+1,updated_by=actor,updated_at=now() where id=rec_id and revision=p_revision returning * into row_data;
  end if;
  if not found then return jsonb_build_object('conflict',true); end if;
  insert into yen_hr_private.events(record_id,actor,action,revision) values(rec_id,actor,case when p_revision=0 then 'create' else 'update' end,row_data.revision);
  return jsonb_build_object('id',row_data.id,'record',row_data.record,'revision',row_data.revision,'updated_at',row_data.updated_at);
 elsif p_action='delete' then
  if member_role<>'owner' then raise exception 'Owner required' using errcode='42501'; end if;
  delete from yen_hr_private.interviews where id=p_id and revision=p_revision returning * into row_data;
  if not found then return jsonb_build_object('conflict',true); end if;
  insert into yen_hr_private.events(record_id,actor,action,revision) values(p_id,actor,'delete',row_data.revision);
  return jsonb_build_object('deleted',true);
 end if;
 raise exception 'Invalid action' using errcode='22023';
end $$;
revoke all on function yen_hr_private.yen_hr_v1(text,jsonb,integer,text) from public, anon, authenticated;
grant usage on schema yen_hr_private to authenticated;
grant execute on function yen_hr_private.yen_hr_v1(text,jsonb,integer,text) to authenticated;
create function public.yen_hr_v1(p_action text,p_record jsonb default null,p_revision integer default null,p_id text default null)
returns jsonb language sql security invoker set search_path = '' as $wrapper$
select yen_hr_private.yen_hr_v1(p_action,p_record,p_revision,p_id);
$wrapper$;
revoke all on function public.yen_hr_v1(text,jsonb,integer,text) from public,anon,authenticated;
grant execute on function public.yen_hr_v1(text,jsonb,integer,text) to authenticated;
commit;
