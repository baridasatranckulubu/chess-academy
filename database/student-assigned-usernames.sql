create or replace function public.create_academy_profile()
returns trigger language plpgsql security definer set search_path='' as $$
declare
 display text;
 phone_value text;
 address_value text;
 desired text;
begin
 display:=btrim(coalesce(new.raw_user_meta_data->>'display_name',''));
 phone_value:=nullif(regexp_replace(coalesce(new.raw_user_meta_data->>'phone',''),'[[:space:]()-]','','g'),'');
 address_value:=nullif(btrim(coalesce(new.raw_user_meta_data->>'home_address','')),'');
 if display='' then raise exception 'Invalid full name';end if;
 if phone_value is not null and phone_value !~ '^[+][1-9][0-9]{7,14}$' then raise exception 'Invalid phone number';end if;
 if address_value is not null and char_length(address_value) not between 10 and 500 then raise exception 'Invalid address';end if;
 -- Only the trusted Edge Function sets this app metadata.
 desired:=coalesce(new.raw_app_meta_data->>'barida_student_username',left('player_'||replace(new.id::text,'-',''),24));
 insert into public.profiles(id,username,display_name,role) values(new.id,desired,display,'student');
 insert into public.profile_contact(user_id,phone,home_address) values(new.id,phone_value,address_value);
 insert into public.student_progress(user_id) values(new.id);
 insert into public.user_preferences(user_id) values(new.id);
 return new;
end $$;

create or replace function public.academy_login_identity(p_identity text,p_student boolean default false)
returns table(id uuid,email text,role text,scheme text)
language sql stable security definer set search_path='' as $$
 select p.id,u.email::text,p.role::text,u.raw_app_meta_data->>'barida_password_scheme'
 from public.profiles p join auth.users u on u.id=p.id
 where (
  p_student and p.role='student' and u.email like 'student-%@students.invalid'
  and case when u.raw_app_meta_data ? 'barida_student_username'
    then p.username=lower(translate(normalize(trim(p_identity)), 'Iİ', 'ıi'))
    else lower(trim(p.display_name))=lower(trim(p_identity))
  end
 ) or (
  not p_student and p.role in ('admin','teacher')
  and case when position('@' in p_identity)>0 then lower(u.email)=lower(trim(p_identity)) else p.username=p_identity end
 )
 order by coalesce(u.raw_app_meta_data ? 'barida_student_username',false) desc,p.id
 limit 10;
$$;
