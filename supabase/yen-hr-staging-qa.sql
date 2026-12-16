-- Synthetic staging only. Run after migration and creation of one owner and one manager.
-- All writes (including audit and temporary membership disable) roll back.
begin;
do $qa$
declare
 owner_id uuid; manager_id uuid; synthetic_id text := 'PV-'||upper(left(replace(gen_random_uuid()::text,'-',''),16));
 rec jsonb; outcome jsonb; denied boolean; expected_count integer;
begin
 if (select count(*) from yen_hr_private.members where enabled and role='owner')<>1
    or (select count(*) from yen_hr_private.members where enabled and role='manager')<>1
 then raise exception 'Requires exactly one enabled synthetic owner and manager'; end if;
 select user_id into owner_id from yen_hr_private.members where enabled and role='owner';
 select user_id into manager_id from yen_hr_private.members where enabled and role='manager';
 if has_schema_privilege('anon','yen_hr_private','USAGE')
    or has_schema_privilege('authenticated','yen_hr_private','USAGE')
    or has_table_privilege('authenticated','yen_hr_private.interviews','SELECT,INSERT,UPDATE,DELETE')
    or has_function_privilege('anon','public.yen_hr_v1(text,jsonb,integer,text)','EXECUTE')
    or not has_function_privilege('authenticated','public.yen_hr_v1(text,jsonb,integer,text)','EXECUTE')
 then raise exception 'Unexpected grants'; end if;
 perform set_config('request.jwt.claim.sub',gen_random_uuid()::text,true);
 denied:=false;
 begin perform public.yen_hr_v1('list'); exception when insufficient_privilege then denied:=true; end;
 if not denied then raise exception 'Non-member must be denied'; end if;
 perform set_config('request.jwt.claim.sub',owner_id::text,true);
 if public.yen_hr_v1('list')->>'role' is distinct from 'owner' then raise exception 'Owner role incorrect'; end if;
 rec:=jsonb_build_object('id',synthetic_id,'created',now(),'updated',now(),'age','adult','scores','[null,null,null,null,null,null,null]'::jsonb,'checks','[]'::jsonb,'role','Phục vụ','schedule','SYNTHETIC','evidence','SYNTHETIC','decision','Chưa quyết định','state','draft');
 outcome:=public.yen_hr_v1('save',rec,0);
 if outcome->>'revision' is distinct from '1' then raise exception 'Create failed'; end if;
 perform set_config('request.jwt.claim.sub',manager_id::text,true);
 outcome:=public.yen_hr_v1('list');
 if outcome->>'role' is distinct from 'manager' or not exists(select 1 from jsonb_array_elements(outcome->'records') x where x->>'id'=synthetic_id) then raise exception 'Shared visibility failed'; end if;
 rec:=jsonb_set(rec,'{evidence}','"SYNTHETIC UPDATED"'::jsonb);
 outcome:=public.yen_hr_v1('save',rec,1);
 if outcome->>'revision' is distinct from '2' then raise exception 'Manager update failed'; end if;
 if public.yen_hr_v1('save',rec,1)->>'conflict' is distinct from 'true' then raise exception 'Stale revision was not rejected'; end if;
 denied:=false;
 begin perform public.yen_hr_v1('delete',null,2,synthetic_id); exception when insufficient_privilege then denied:=true; end;
 if not denied then raise exception 'Manager delete must be denied'; end if;
 denied:=false;
 begin perform public.yen_hr_v1('save',jsonb_set(rec,'{state}','"complete"'::jsonb),2); exception when invalid_parameter_value then denied:=true; end;
 if not denied then raise exception 'Incomplete completion must be denied'; end if;
 update yen_hr_private.members set enabled=false where user_id=manager_id;
 denied:=false;
 begin perform public.yen_hr_v1('list'); exception when insufficient_privilege then denied:=true; end;
 if not denied then raise exception 'Disabled membership must be denied'; end if;
 perform set_config('request.jwt.claim.sub',owner_id::text,true);
 if public.yen_hr_v1('delete',null,2,synthetic_id)->>'deleted' is distinct from 'true' then raise exception 'Owner delete failed'; end if;
 outcome:=public.yen_hr_v1('history',null,null,synthetic_id);
 if jsonb_array_length(outcome)<>3 or outcome->0->>'action' is distinct from 'delete' or outcome->1->>'action' is distinct from 'update' or outcome->2->>'action' is distinct from 'create' then raise exception 'Audit chain incorrect'; end if;
 raise notice 'Synthetic SQL contract passed; rolling back.';
end
$qa$;
rollback;
