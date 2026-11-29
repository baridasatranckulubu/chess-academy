alter table public.academy_attendance add column if not exists class_name text;

create or replace function public.academy_attendance_class_roster(p_date date)
returns table(teacher_id uuid, teacher_name text, class_name text, student_id uuid,
              student_name text, status text)
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  caller_role text;
begin
  select p.role into caller_role from public.profiles p where p.id = caller;
  if caller_role is null or caller_role not in ('admin', 'teacher') then
    raise exception 'Yetki gerekli';
  end if;
  return query
    select ts.teacher_id, coach.display_name, ts.class_name, athlete.id, athlete.display_name, a.status
    from public.teacher_students ts
    join public.profiles coach on coach.id = ts.teacher_id
    join public.profiles athlete on athlete.id = ts.student_id
    join public.academy_student_schedule sc on sc.student_id = athlete.id
    left join public.academy_attendance a
      on a.teacher_id = ts.teacher_id and a.student_id = athlete.id and a.class_date = p_date
    where (caller_role = 'admin' or ts.teacher_id = caller)
      and extract(dow from p_date)::integer = any(sc.weekdays)
    order by coach.display_name, ts.teacher_id, ts.class_name, athlete.display_name, athlete.id;
end;
$$;

create or replace function public.academy_attendance_class_complete(
  p_date date, p_teacher uuid, p_class text, p_entries jsonb
)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  expected uuid[];
  entry jsonb;
  athlete uuid;
  mark text;
  seen uuid[] := array[]::uuid[];
  notification_key text;
begin
  if p_date is null or p_date > (now() at time zone 'Europe/Istanbul')::date
     or p_date < (now() at time zone 'Europe/Istanbul')::date - 730 then
    raise exception 'Tarih geçersiz';
  end if;
  if jsonb_typeof(p_entries) is distinct from 'array' then
    raise exception 'Yoklama listesi geçersiz';
  end if;
  select array_agg(r.student_id order by r.student_id) into expected
  from public.academy_attendance_class_roster(p_date) r
  where r.teacher_id = p_teacher and r.class_name = p_class;
  if expected is null or jsonb_array_length(p_entries) > 500
     or jsonb_array_length(p_entries) <> cardinality(expected) then
    raise exception 'Seçilen sınıftaki tüm sporcular işaretlenmelidir';
  end if;

  for entry in select value from jsonb_array_elements(p_entries) order by value->>'student_id' loop
    athlete := (entry->>'student_id')::uuid;
    mark := entry->>'status';
    if athlete is null or not (athlete = any(expected)) or athlete = any(seen) then
      raise exception 'Sporcu seçilen sınıfın yoklama listesinde değil veya tekrarlı';
    end if;
    if mark is null or mark not in ('present', 'absent', 'excused') then
      raise exception 'Sporcunun yoklaması işaretlenmedi';
    end if;
    seen := array_append(seen, athlete);
    insert into public.academy_attendance(teacher_id, student_id, class_date, status, class_name)
      values (p_teacher, athlete, p_date, mark, p_class)
      on conflict (teacher_id, student_id, class_date) do update
      set status = excluded.status, class_name = excluded.class_name, completed_at = now();

    if mark = 'absent' then
      notification_key := 'attendance:' || p_teacher::text || ':' || athlete::text || ':' || p_date::text;
      insert into public.academy_notifications(recipient_id, sender_id, category, title, body, reference_key)
        select athlete, auth.uid(), 'message', 'Antrenman yoklama bildirimi',
               to_char(p_date, 'DD.MM.YYYY') || ' tarihinde derse katılım sağlamadınız. Barida Satranç Akademisi ile iletişime geçebilirsiniz.',
               notification_key
        where not exists (
          select 1 from public.academy_notifications n
          where n.recipient_id = athlete and n.reference_key = notification_key
        );
    end if;
  end loop;
  return cardinality(seen);
end;
$$;

create or replace function public.academy_attendance_class_history(p_month date)
returns table(class_date date, teacher_id uuid, teacher_name text, class_name text,
              student_name text, status text)
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  caller_role text;
begin
  select p.role into caller_role from public.profiles p where p.id = caller;
  if caller_role is null or caller_role not in ('admin', 'teacher') then
    raise exception 'Yetki gerekli';
  end if;
  return query
    select a.class_date, a.teacher_id, coach.display_name, a.class_name, athlete.display_name, a.status
    from public.academy_attendance a
    join public.profiles athlete on athlete.id = a.student_id
    left join public.profiles coach on coach.id = a.teacher_id
    where (caller_role = 'admin' or a.teacher_id = caller)
      and a.class_date >= date_trunc('month', p_month)::date
      and a.class_date < (date_trunc('month', p_month) + interval '1 month')::date
    order by a.class_date desc, coach.display_name, a.teacher_id, a.class_name, athlete.display_name;
end;
$$;

revoke all on function public.academy_attendance_class_roster(date) from public, anon;
revoke all on function public.academy_attendance_class_complete(date, uuid, text, jsonb) from public, anon;
revoke all on function public.academy_attendance_class_history(date) from public, anon;
grant execute on function public.academy_attendance_class_roster(date) to authenticated;
grant execute on function public.academy_attendance_class_complete(date, uuid, text, jsonb) to authenticated;
grant execute on function public.academy_attendance_class_history(date) to authenticated;
