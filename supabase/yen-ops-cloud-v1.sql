-- Yên Operations cloud v1. Apply once to yen-hr after review.
begin;
create table public.yen_ops_members (
 user_id uuid primary key references auth.users(id) on delete restrict,
 display_name text not null check (char_length(btrim(display_name)) between 1 and 100),
 role text not null check (role in ('staff','manager')),
 active boolean not null default true
);
create table public.yen_ops_templates (
 shift text not null check (shift in ('morning','noon','evening')),
 version integer not null check (version > 0),
 tasks jsonb not null check (jsonb_typeof(tasks) = 'array' and jsonb_array_length(tasks)>0),
 primary key (shift,version)
);
insert into public.yen_ops_templates(shift,version,tasks) values
('morning',1,'[{"id":"t-0-0","label":"Mở tất cả các cửa"},{"id":"t-0-1","label":"Bật máy pha cà phê"},{"id":"t-0-2","label":"Bật máy POS"},{"id":"t-0-3","label":"Chuẩn bị tiền lẻ"},{"id":"t-1-0","label":"Mua đá bi"},{"id":"t-1-1","label":"Làm trà đá"},{"id":"t-2-0","label":"Dọn rác sân vườn"},{"id":"t-2-1","label":"Xếp bàn ghế ngay ngắn"},{"id":"t-3-0","label":"Lau sàn"},{"id":"t-3-1","label":"Lau cửa và kính"},{"id":"t-3-2","label":"Vệ sinh bồn rửa tay"},{"id":"t-3-3","label":"Lau gương lavabo"},{"id":"t-3-4","label":"Vệ sinh nhà vệ sinh"},{"id":"t-4-0","label":"Mở nhạc nhẹ buổi sáng"},{"id":"t-4-1","label":"Bật quạt cho không gian thông thoáng"},{"id":"t-4-2","label":"Kiểm tra tổng thể quán"}]'::jsonb),
('noon',1,'[{"id":"t-0-0","label":"Thu gom ly, rửa ly và dụng cụ đã dùng"},{"id":"t-0-1","label":"Lau bàn, ghế và xếp lại ngay ngắn"},{"id":"t-0-2","label":"Quét rác, lau sàn khu vực bẩn hoặc ướt"},{"id":"t-0-3","label":"Dọn rác sân vườn"},{"id":"t-1-0","label":"Lau mặt quầy và vệ sinh khu vực pha chế"},{"id":"t-1-1","label":"Vệ sinh bồn rửa tay và gương lavabo"},{"id":"t-1-2","label":"Kiểm tra, vệ sinh WC; bổ sung giấy và xà phòng nếu thiếu"},{"id":"t-1-3","label":"Kiểm tra thùng rác, đổ rác nếu đầy"},{"id":"t-2-0","label":"Kiểm tra đá bi và đá viên, bổ sung nếu thiếu"},{"id":"t-2-1","label":"Kiểm tra trà đá, bổ sung nếu thiếu"},{"id":"t-2-2","label":"Kiểm tra cốt trà, cà phê hạt, sữa và topping; chuẩn bị thêm theo nhu cầu"},{"id":"t-2-3","label":"Kiểm tra hạn dùng, nhãn và bảo quản lạnh nguyên liệu"},{"id":"t-2-4","label":"Kiểm tra ly, nắp, ống hút, bao mang đi và bổ sung"},{"id":"t-3-0","label":"Kiểm tra tiền lẻ và các đơn hàng còn dang dở"},{"id":"t-3-1","label":"Kiểm tra máy pha, máy POS và thiết bị đang sử dụng"},{"id":"t-3-2","label":"Kiểm tra không gian máy lạnh, quạt và nhạc"},{"id":"t-3-3","label":"Báo quản lý nguyên liệu sắp hết hoặc sự cố chưa xử lý"},{"id":"t-3-4","label":"Thống nhất người trực quầy và giờ nghỉ nếu có đổi ca"}]'::jsonb),
('evening',1,'[{"id":"t-0-0","label":"Kiểm tra các đơn hàng đã thanh toán"},{"id":"t-0-1","label":"Kiểm đếm tiền mặt"},{"id":"t-0-2","label":"Đối chiếu doanh thu trên POS"},{"id":"t-0-3","label":"Báo cáo chênh lệch tiền mặt (nếu có)"},{"id":"t-0-4","label":"Tắt máy POS"},{"id":"t-1-0","label":"Rửa toàn bộ ly và dụng cụ pha chế"},{"id":"t-1-1","label":"Vệ sinh máy pha cà phê"},{"id":"t-1-2","label":"Vệ sinh máy xay cà phê"},{"id":"t-1-3","label":"Vệ sinh máy xay sinh tố"},{"id":"t-1-4","label":"Lau sạch mặt quầy"},{"id":"t-1-5","label":"Vệ sinh bồn rửa và khay thoát nước"},{"id":"t-1-6","label":"Thu gom và đổ rác"},{"id":"t-2-0","label":"Đậy kín các hộp nguyên liệu"},{"id":"t-2-1","label":"Bảo quản nguyên liệu trong tủ lạnh"},{"id":"t-2-2","label":"Xử lý nguyên liệu hết hạn sử dụng"},{"id":"t-2-3","label":"Kiểm tra nguyên liệu cần bổ sung ngày mai"},{"id":"t-2-4","label":"Kiểm tra cửa tủ lạnh đã đóng kín"},{"id":"t-3-0","label":"Lau bàn và ghế"},{"id":"t-3-1","label":"Thu dọn bàn ghế sân vườn"},{"id":"t-3-2","label":"Dọn rác sân vườn"},{"id":"t-3-3","label":"Quét và lau sàn"},{"id":"t-3-4","label":"Vệ sinh bồn rửa tay và gương"},{"id":"t-3-5","label":"Vệ sinh nhà vệ sinh"},{"id":"t-3-6","label":"Đổ rác các khu vực"},{"id":"t-4-0","label":"Tắt máy pha cà phê"},{"id":"t-4-1","label":"Tắt các thiết bị pha chế"},{"id":"t-4-2","label":"Tắt máy lạnh"},{"id":"t-4-3","label":"Tắt quạt"},{"id":"t-4-4","label":"Tắt loa"},{"id":"t-4-5","label":"Tắt đèn và bảng hiệu"},{"id":"t-4-6","label":"Đảm bảo tủ lạnh và camera vẫn hoạt động"},{"id":"t-5-0","label":"Kiểm tra các vòi nước đã khóa"},{"id":"t-5-1","label":"Kiểm tra tài sản và đồ đạc"},{"id":"t-5-2","label":"Đóng và khóa tất cả các cửa"},{"id":"t-5-3","label":"Kéo thử từng cửa để xác nhận đã khóa chắc chắn"},{"id":"t-5-4","label":"Kiểm tra tổng thể lần cuối"}]'::jsonb);
create table public.yen_ops_runs (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references public.yen_ops_members(user_id),
 work_date date not null default ((now() at time zone 'Asia/Ho_Chi_Minh')::date),
 shift text not null,
 version integer not null default 1,
 checked text[] not null default '{}',
 notes text not null default '' check(char_length(notes)<=2000),
 revision integer not null default 1,
 employee_name text not null,
 completed_at timestamptz,
 updated_at timestamptz not null default now(),
 unique(user_id,work_date,shift),
 foreign key(shift,version) references public.yen_ops_templates(shift,version)
);
alter table public.yen_ops_members enable row level security;
alter table public.yen_ops_templates enable row level security;
alter table public.yen_ops_runs enable row level security;
revoke all on public.yen_ops_members,public.yen_ops_templates,public.yen_ops_runs from public,anon,authenticated;
grant select on public.yen_ops_members,public.yen_ops_templates,public.yen_ops_runs to authenticated;
grant insert (work_date,shift,version,checked,notes,completed_at) on public.yen_ops_runs to authenticated;
grant update (checked,notes,completed_at) on public.yen_ops_runs to authenticated;
create policy yen_ops_member_self on public.yen_ops_members for select to authenticated using(user_id=(select auth.uid()) and active);
create policy yen_ops_template_member on public.yen_ops_templates for select to authenticated using(exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active));
create policy yen_ops_runs_read on public.yen_ops_runs for select to authenticated using(exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active and (m.role='manager' or yen_ops_runs.user_id=m.user_id)));
create policy yen_ops_runs_insert on public.yen_ops_runs for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active));
create policy yen_ops_runs_update on public.yen_ops_runs for update to authenticated using(user_id=(select auth.uid()) and completed_at is null and exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active)) with check(user_id=(select auth.uid()) and exists(select 1 from public.yen_ops_members m where m.user_id=(select auth.uid()) and m.active));
create function public.yen_ops_validate_run() returns trigger language plpgsql security invoker set search_path='' as $$
declare allowed text[]; person text;
begin
 if auth.uid() is null or new.user_id<>auth.uid() then raise exception 'Not authorized'; end if;
 select display_name into person from public.yen_ops_members where user_id=auth.uid() and active;
 if person is null then raise exception 'Not an active member'; end if;
 if tg_op='UPDATE' then
  if old.completed_at is not null then raise exception 'Completed run is immutable'; end if;
  if (new.user_id,new.work_date,new.shift,new.version) is distinct from (old.user_id,old.work_date,old.shift,old.version) then raise exception 'Identity cannot change'; end if;
  new.revision=old.revision+1;
  new.employee_name=old.employee_name;
 else
  if new.version<>1 then raise exception 'Invalid version'; end if;
  if new.work_date<>((now() at time zone 'Asia/Ho_Chi_Minh')::date) then raise exception 'New runs must be for today'; end if;
  new.revision=1; new.employee_name=person;
 end if;
 select array_agg(t->>'id') into allowed from public.yen_ops_templates s cross join lateral jsonb_array_elements(s.tasks) t where s.shift=new.shift and s.version=new.version;
 if allowed is null or not(new.checked <@ allowed) or array_position(new.checked,null) is not null or cardinality(new.checked)<>(select count(distinct x) from unnest(new.checked) x) then raise exception 'Invalid checklist task IDs'; end if;
 if new.completed_at is not null then
  if cardinality(new.checked)<>cardinality(allowed) then raise exception 'Checklist incomplete'; end if;
  new.completed_at=now();
 end if;
 new.updated_at=now(); return new;
end; $$;
revoke all on function public.yen_ops_validate_run() from public,anon,authenticated;
create trigger yen_ops_validate_run_before before insert or update on public.yen_ops_runs for each row execute function public.yen_ops_validate_run();
commit;
