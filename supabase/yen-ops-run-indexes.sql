create index yen_ops_runs_shift_version_idx on public.yen_ops_runs(shift,version);
create index yen_ops_runs_work_date_idx on public.yen_ops_runs(work_date,shift,updated_at desc);
