import {protect} from "../_shared/protection.ts";
import {newPasswordAttributes} from "../_shared/passwords.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.0";
Deno.serve(protect(async (req) => {
 const origin = "*";
 const headers = {"Content-Type":"application/json","Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS"};
 const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(req.method==="OPTIONS") return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 const token=req.headers.get("Authorization")?.replace(/^Bearer /,"");
 if(!token)return reply({error:"Unauthorized"},401);
 const url=Deno.env.get("SUPABASE_URL");
 const key=Deno.env.get("SUPABASE_ANON_KEY");
 const service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!key||!service)return reply({error:"Configuration error"},503);
 const client=createClient(url,key);
 const {data:{user},error}=await client.auth.getUser(token);
 if(error||!user)return reply({error:"Unauthorized"},401);
 const privileged=createClient(url,service);
 const {data:profile}=await privileged.from("profiles").select("role").eq("id",user.id).single();
 if(!["admin","teacher"].includes(profile?.role))return reply({error:"Forbidden"},403);
 const body=await req.json();
 const teacher_id=profile.role==="teacher"?user.id:String(body.teacher_id||"");
 const class_name=String(body.class_name||"A").trim();
 const {data:coach}=await privileged.from("profiles").select("id").eq("id",teacher_id).eq("role","teacher").maybeSingle();
 if(!coach||!class_name||class_name.length>40)return reply({error:"Geçerli bir antrenör ve sınıf seçin."},400);
 const username=typeof body.username==="string"?body.username.trim().normalize("NFC").toLocaleLowerCase("tr"):"";
 if(body.username!==undefined){
  if(!/^[\p{L}\p{N}_.-]+$/u.test(username)||username==="baridayönetim"){
   return reply({error:"Kullanıcı adı için harf, rakam, nokta, alt çizgi veya kısa çizgi kullanın."},400);
  }
  const {data:existing,error:lookupError}=await privileged.from("profiles").select("id").eq("username",username).maybeSingle();
  if(lookupError)return reply({error:"Kullanıcı adı şu anda kontrol edilemedi. Tekrar deneyin."},503);
  if(existing)return reply({error:"Bu kullanıcı adı zaten kullanılıyor."},409);
 }
 const display_name=String(body.display_name||"").trim().replace(/\s+/g," ");
 const phone=String(body.phone||"").replace(/[\s()-]/g,"");
 const home_address="";
 const birth_date=body.birth_date?String(body.birth_date):null;
 const gender=["male","female"].includes(body.gender)?body.gender:null;
 const has_license=typeof body.has_license==="boolean"?body.has_license:null;
 const tc_identity_no=body.tc_identity_no?String(body.tc_identity_no):null;
 if(birth_date&&(!/^\d{4}-\d{2}-\d{2}$/.test(birth_date)||Number.isNaN(Date.parse(birth_date))))return reply({error:"Geçersiz doğum tarihi"},400);
 if(tc_identity_no&&!/^[0-9]{11}$/.test(tc_identity_no))return reply({error:"T.C. kimlik numarası 11 rakam olmalıdır"},400);
 const password=String(body.password||"");
 if(!display_name||(phone&&!/^\+[1-9][0-9]{7,14}$/.test(phone))||!password)return reply({error:"Ad soyad ve şifre boş bırakılamaz. Telefon girildiğinde +90 ile başlayan geçerli bir numara kullanın."},400);
 const email="student-"+crypto.randomUUID()+"@students.invalid";
 const credentials=await newPasswordAttributes(password);
 const app_metadata=username?{...credentials.app_metadata,barida_student_username:username}:credentials.app_metadata;
 const {data:created,error:creationError}=await privileged.auth.admin.createUser({email,...credentials,app_metadata,email_confirm:true,user_metadata:{display_name,phone}});
 if(creationError||!created.user){console.error("student account creation failed",creationError?.code,creationError?.status);return reply({error:"Sporcu hesabı oluşturulamadı. Bilgileri kontrol edip yeniden deneyin."},500);}
 const {error:linkError}=await privileged.from("teacher_students").insert({teacher_id,student_id:created.user.id,class_name});
 if(linkError){await privileged.auth.admin.deleteUser(created.user.id);return reply({error:"Sporcu antrenöre bağlanamadı; hesap oluşturulmadı. Tekrar deneyin."},500)}
 const {error:detailsError}=await privileged.rpc("academy_save_student_details",{p_student_id:created.user.id,p_birth_date:birth_date,p_gender:gender,p_has_license:has_license,p_tc_identity_no:tc_identity_no});
 if(detailsError){await privileged.from("teacher_students").delete().eq("student_id",created.user.id);await privileged.auth.admin.deleteUser(created.user.id);return reply({error:"Öğrenci bilgileri güvenli şekilde kaydedilemedi"},500)}
 return reply({ok:true,student_id:created.user.id,display_name,username:username||null});
}));
