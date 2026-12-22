begin;
insert into auth.users(id,email) values
('bd301000-0000-4000-8000-000000000001','yen-qa-staff-a@example.invalid'),
('bd301000-0000-4000-8000-000000000002','yen-qa-staff-b@example.invalid'),
('bd301000-0000-4000-8000-000000000003','yen-qa-manager@example.invalid'),
('bd301000-0000-4000-8000-000000000004','yen-qa-nonmember@example.invalid');
insert into public.yen_ops_members(user_id,display_name,role) values
('bd301000-0000-4000-8000-000000000001','QA A','staff'),
('bd301000-0000-4000-8000-000000000002','QA B','staff'),
('bd301000-0000-4000-8000-000000000003','QA M','manager');
set local role authenticated;
select set_config('request.jwt.claim.sub','bd301000-0000-4000-8000-000000000001',true);
do $$ declare n int; ids text[]; begin
if (select count(*) from public.yen_ops_members)<>1 then raise exception 'FAIL member isolation'; end if;
if (select count(*) from public.yen_ops_templates)<>3 then raise exception 'FAIL templates'; end if;
insert into public.yen_ops_runs(shift,checked,notes) values('morning',array['t-0-0'],'QA synthetic');
if (select count(*) from public.yen_ops_runs where employee_name='QA A' and revision=1)<>1 then raise exception 'FAIL insert identity'; end if;
begin update public.yen_ops_runs set checked=array['invalid']; raise exception 'FAIL invalid task accepted'; exception when raise_exception then if sqlerrm<>'Invalid checklist task IDs' then raise; end if; end;
begin update public.yen_ops_runs set checked=array['t-0-0','t-0-0']; raise exception 'FAIL duplicate accepted'; exception when raise_exception then if sqlerrm<>'Invalid checklist task IDs' then raise; end if; end;
begin update public.yen_ops_runs set completed_at=now(); raise exception 'FAIL partial completion'; exception when raise_exception then if sqlerrm<>'Checklist incomplete' then raise; end if; end;
update public.yen_ops_runs set notes='QA updated' where revision=1; get diagnostics n=row_count; if n<>1 then raise exception 'FAIL update'; end if;
update public.yen_ops_runs set notes='QA stale' where revision=1; get diagnostics n=row_count; if n<>0 then raise exception 'FAIL stale revision'; end if;
select array_agg(t->>'id') into ids from public.yen_ops_templates cross join lateral jsonb_array_elements(tasks) t where shift='morning';
update public.yen_ops_runs set checked=ids,completed_at='2000-01-01'::timestamptz;
if (select count(*) from public.yen_ops_runs where completed_at>=transaction_timestamp() and revision=3)<>1 then raise exception 'FAIL server timestamp'; end if;
update public.yen_ops_runs set notes='QA mutate'; get diagnostics n=row_count; if n<>0 then raise exception 'FAIL immutable'; end if;
begin update public.yen_ops_members set role='manager'; raise exception 'FAIL escalation'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','bd301000-0000-4000-8000-000000000002',true);
do $$ begin if (select count(*) from public.yen_ops_runs)<>0 then raise exception 'FAIL staff reads other'; end if; insert into public.yen_ops_runs(shift) values('noon'); if (select count(*) from public.yen_ops_runs)<>1 then raise exception 'FAIL own run'; end if; end $$;
select set_config('request.jwt.claim.sub','bd301000-0000-4000-8000-000000000003',true);
do $$ declare n int; begin if (select count(*) from public.yen_ops_runs)<>2 then raise exception 'FAIL manager read'; end if; update public.yen_ops_runs set notes='QA forbidden'; get diagnostics n=row_count; if n<>0 then raise exception 'FAIL manager writes other'; end if; end $$;
select set_config('request.jwt.claim.sub','bd301000-0000-4000-8000-000000000004',true);
do $$ begin if (select count(*) from public.yen_ops_runs)<>0 or (select count(*) from public.yen_ops_templates)<>0 then raise exception 'FAIL nonmember read'; end if; begin insert into public.yen_ops_runs(shift) values('noon'); raise exception 'FAIL nonmember insert'; exception when raise_exception then if sqlerrm<>'Not an active member' then raise; end if; when insufficient_privilege then null; end; end $$;
reset role;
update public.yen_ops_members set active=false where user_id='bd301000-0000-4000-8000-000000000002';
set local role authenticated;
select set_config('request.jwt.claim.sub','bd301000-0000-4000-8000-000000000002',true);
do $$ begin if (select count(*) from public.yen_ops_runs)<>0 then raise exception 'FAIL revoked member'; end if; end $$;
reset role;
set local role anon;
do $$ begin begin perform count(*) from public.yen_ops_runs; raise exception 'FAIL anon read'; exception when insufficient_privilege then null; end; end $$;
reset role;
rollback;
select 'PASS: synthetic RLS, validation, revision, immutable completion, revoked access, anonymous denial; rolled back' as result;