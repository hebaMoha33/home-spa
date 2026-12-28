-- Run once in Supabase SQL Editor, before enabling database settings.
-- All website access goes through server routes; no client/table access.
begin;
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null check(char_length(name) between 1 and 120),
  phone text not null, service text not null, duration text not null, message text not null default '',
  status text not null default 'new' check(status in ('new','contacted','confirmed','completed','cancelled')),
  price numeric(10,2) check(price>=0), admin_note text not null default ''
);
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(), question text not null check(char_length(question) between 1 and 180),
  answer text not null check(char_length(answer) between 1 and 2000),
  category integer not null check(category between 0 and 2), position integer not null default 0,
  visible boolean not null default true
);
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null check(char_length(name) between 1 and 60),
  rating integer not null check(rating between 1 and 5), text text not null check(char_length(text) between 10 and 700),
  status text not null default 'pending' check(status in ('pending','approved','rejected')),
  consent boolean not null check(consent=true)
);
alter table public.bookings enable row level security;
alter table public.faqs enable row level security;
alter table public.reviews enable row level security;
revoke all on public.bookings, public.faqs, public.reviews from anon, authenticated;
grant select, insert, update, delete on public.bookings, public.faqs, public.reviews to service_role;
-- Seed only if the FAQs table is empty on the first setup.
insert into public.faqs(question,answer,category,position,visible)
select * from (values
  ('هل الخدمة للرجال فقط؟', 'نعم. هوم سبا للرجال فقط، وجميع الأخصائيين رجال من الجنسية الفلبينية. لا نقدم جلسات للنساء ولا يوجد ضمن فريق المساج أخصائيات نساء.', 0, 10, true),
  ('هل تصلون إلى منزلي أو الفندق الذي أقيم فيه؟', 'نغطي جميع أحياء الرياض بخدمة المساج المنزلي والفندقي. أرسل اسم الحي أو الفندق لتنسيق الموعد، وراعِ تعليمات الفندق الخاصة بدخول الزوار.', 0, 20, true),
  ('هل تعملون على مدار الساعة؟', 'نعم، نقدم الخدمة على مدار 24 ساعة طوال أيام الأسبوع. تواصل معنا لمعرفة الأخصائي والمواعيد المتاحة لنوع المساج الذي تريده.', 0, 30, true),
  ('هل يوجد أخصائي لكل نوع مساج؟', 'يتوفر لدينا أخصائيون لأنواع المساج المختلفة. أخبر فريق خدمة العملاء بالنوع الذي تفضله ليتم التنسيق مع الأخصائي المناسب وفق التوفر.', 0, 40, true),
  ('كيف أتأكد من وقت وصول الأخصائي؟', 'تواصل معنا لتحديد الوقت المناسب وتأكيد الموعد قبل الزيارة. إذا تغير جدولك أو احتجت إلى متابعة موعد الوصول، يمكنك التواصل مباشرة عبر واتساب.', 1, 50, true),
  ('كيف أعرف السعر النهائي قبل الحجز؟', 'يختلف السعر حسب نوع الخدمة والمدة والطلب واليوم والموقع والوقت. أرسل تفاصيل طلبك عبر واتساب لمعرفة السعر الإجمالي قبل تأكيد الحجز.', 1, 60, true),
  ('هل أحتاج إلى تجهيز أدوات المساج في المنزل؟', 'لا، يحضر الأخصائي جميع التجهيزات والمواد اللازمة للجلسة، بما فيها سرير المساج والزيوت والمناشف. يكفي اختيار مساحة مناسبة في المنزل أو الفندق.', 2, 70, true),
  ('ماذا عن نظافة الأدوات والمناشف؟', 'يمكنك الاستفسار قبل الحجز عن طريقة تنظيف أدوات الجلسة وتجهيز المناشف والمفارش، وأي تفضيلات خاصة لديك.', 2, 80, true),
  ('هل يمكنني اختيار شدة المساج؟', 'وضح للأخصائي مسبقًا تفضيلك للضغط الخفيف أو المتوسط أو القوي، وأخبره مباشرة أثناء الجلسة إذا شعرت بعدم الارتياح.', 2, 90, true),
  ('كم تستغرق الجلسة؟', 'يمكنك اختيار 60 أو 90 أو 120 دقيقة في نموذج الحجز. أكد مدة الجلسة عند الاتفاق على الموعد.', 1, 100, true),
  ('هل يمكن تعديل الموعد أو إلغاؤه؟', 'تواصل معنا عبر واتساب إذا احتجت إلى تعديل الموعد أو إلغائه، واستفسر عن الشروط المطبقة قبل تأكيد حجزك.', 1, 110, true)
) as seed(question,answer,category,position,visible)
where not exists (select 1 from public.faqs);
commit;
