-- =====================================================================
-- منع Supabase من عمل pause للداتابيز — شغّله مرة واحدة في Supabase > SQL Editor
--
-- الموقع (Vercel Cron في vercel.json) بينده على /api/keep-alive كل يومين،
-- والـ route بتنده على الدالة keep_alive_ping() اللي بتحدّث وقت آخر ping.
-- الجدول صف واحد بس بيتحدّث في مكانه، فحجمه مش بيزيد.
-- الملف آمن لو اتشغّل أكتر من مرة، ومش بيلمس السيارات ولا الفئات.
-- =====================================================================

create table if not exists public.keep_alive (
  id int primary key default 1 check (id = 1), -- صف واحد بس
  last_ping_at timestamptz not null default now(),
  ping_count bigint not null default 0
);

insert into public.keep_alive (id) values (1) on conflict do nothing;

-- من غير policies: محدش يقدر يقرأ الجدول أو يعدّله من الموقع مباشرة، من الدالة بس
alter table public.keep_alive enable row level security;
revoke all on public.keep_alive from anon, authenticated;

-- الدالة مش بتاخد أي مدخلات، فأقصى حاجة حد يعملها بيها إنه يحدّث الوقت
create or replace function public.keep_alive_ping()
returns timestamptz
language sql
security definer
set search_path = ''
as $$
  update public.keep_alive
  set last_ping_at = now(), ping_count = ping_count + 1
  where id = 1
  returning last_ping_at;
$$;

revoke execute on function public.keep_alive_ping() from public;
grant execute on function public.keep_alive_ping() to anon, authenticated;

-- عشان الـ API يشوف الدالة الجديدة على طول
notify pgrst, 'reload schema';

-- للمتابعة في أي وقت: آخر ping امتى وكام مرة
select last_ping_at, ping_count from public.keep_alive;
