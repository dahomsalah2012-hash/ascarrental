-- =====================================================================
-- تأمين لوحة التحكم — شغّله مرة واحدة في Supabase > SQL Editor
--
-- المشكلة: السياسات اللي في schema.sql بتسمح لأي "مستخدم مسجّل" يضيف ويعدّل ويمسح
-- السيارات والفئات والصور. ولو التسجيل مفتوح في Supabase (ده الافتراضي)، أي حد يقدر
-- يعمل حساب بالـ anon key (اللي بيكون ظاهر في كود الموقع) ويمسح كل حاجة.
--
-- الخطوات:
--   1) Supabase > Authentication > Sign In / Providers
--      اقفل "Allow new users to sign up"
--   2) غيّر الإيميل اللي تحت (admin@example.com) لإيميل حساب الأدمن الحقيقي
--   3) شغّل الملف ده كله، وآخر سطر لازم يطلع إيميل الأدمن
-- =====================================================================

-- جدول الأدمنز (من غير أي policies = محدش يقدر يقرأه أو يعدّله من الموقع، من هنا بس)
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

-- ⚠️ غيّر الإيميل ده (لازم الحساب يكون موجود في Authentication > Users)
insert into public.admins (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict do nothing;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- الفئات والسيارات: الكتابة للأدمن بس
drop policy if exists "admin write categories" on public.categories;
drop policy if exists "admin write cars" on public.cars;
create policy "admin write categories" on public.categories for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin write cars" on public.cars for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- السيارات المخفية ما تظهرش لحد غير الأدمن (حتى من الـ API مباشرة)
drop policy if exists "public read cars" on public.cars;
create policy "public read cars" on public.cars for select
  using (is_active or (select public.is_admin()));

-- الصور: الرفع والتعديل والمسح للأدمن بس
drop policy if exists "admin insert media" on storage.objects;
drop policy if exists "admin update media" on storage.objects;
drop policy if exists "admin delete media" on storage.objects;
create policy "admin insert media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy "admin update media" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy "admin delete media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

-- لازم يطلع إيميل الأدمن هنا. لو مطلعش حاجة: الإيميل في خطوة 2 غلط ومحدش هيقدر يعدّل
select u.email as admin_email from public.admins a join auth.users u on u.id = a.user_id;
