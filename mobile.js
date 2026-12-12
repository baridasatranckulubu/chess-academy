/* Native features are optional: the same site continues to work in a browser. */
(()=>{'use strict';
 const C=window.Capacitor,native=!!C?.isNativePlatform?.();
 const vault=native?(C.Plugins?.SecureLogin||C.registerPlugin?.('SecureLogin')):null;
 let savedRole='student',credentialRevision=0,restoredRevision=-1;
 const roleTab={student:'authLoginTab',teacher:'authTeacherTab',admin:'authAdminTab'};
 const linkRole=()=>window.location?.search?({sporcu:'student',antrenor:'teacher',yonetim:'admin'})[new URLSearchParams(window.location.search).get('giris')]:undefined;
 function rememberedRole(role,identity){
  const name=String(identity||'').trim().normalize('NFC').toLocaleLowerCase('tr');
  return role==='teacher'&&name==='baridayönetim'?'admin':(roleTab[role]?role:'student');
 }
 const stored=key=>{try{return localStorage.getItem(key)}catch{return null}};
 // The native shell opens the public home on cold starts. Route existing sessions
 // to the panel; academy.js still verifies the account with Supabase before opening it.
 if(native&&['/','/index.html'].includes(location.pathname)&&!location.hash&&!location.search){
  try{const session=JSON.parse(stored('sb-kbqupsfylankcjgtjzld-auth-token')||'null');if(typeof session?.refresh_token==='string'&&session.refresh_token){location.replace('academy.html');return;}}catch{}
 }
 function message(text){let el=document.getElementById('mobileStatus');if(!el){el=document.createElement('p');el.id='mobileStatus';el.setAttribute('role','status');document.body.append(el)}el.textContent=text;el.hidden=!text;}
 function network(){message(navigator.onLine?'':'Çevrimdışısın. Giriş ve kayıt işlemleri için bağlantı gerekiyor. Açık çalışmalarını sürdürebilirsin.');}
 window.addEventListener('online',network);window.addEventListener('offline',network);network();
 if(native){document.documentElement.classList.add('barida-native');const App=C.Plugins?.App||C.registerPlugin?.('App');
  App.addListener('appStateChange',({isActive})=>{window.BaridaAppActive=isActive;window.dispatchEvent(new Event('barida-app-state'));window.BaridaSiteTime?.setAppActive(isActive);if(isActive)window.BaridaPush?.resume().catch(()=>{})});
  App.addListener('backButton',()=>{if(window.baridaHandleBack?.())return;if(location.pathname.endsWith('academy.html')&&document.getElementById('app')?.hidden!==false){location.href='index.html';return}App.minimizeApp();});
 }
 async function restore(explicit=false){
  const revision=++credentialRevision,identityField=document.getElementById('authEmail'),passwordField=document.getElementById('authPassword');
  if(!identityField||!passwordField)return false;const before=[identityField.value,passwordField.value];
  try{
   let item;
   if(vault)item=await vault.load();
   else if(explicit&&navigator.credentials&&window.PasswordCredential)item=await navigator.credentials.get({password:true,mediation:'optional'});
   if(!item||revision!==credentialRevision||identityField.value!==before[0]||passwordField.value!==before[1]||document.getElementById('app')?.hidden===false)return false;
   const identity=item.identity||item.id,password=item.password;
   if(!identity||!password)return false;
   savedRole=rememberedRole(item.role||stored('barida-login-role'),identity);
   if(linkRole()&&linkRole()!==savedRole)return false;
   document.getElementById(roleTab[savedRole])?.click();
   document.getElementById('authEmail').value=identity;document.getElementById('authPassword').value=password;document.getElementById('authRemember').checked=true;
   restoredRevision=credentialRevision;
   return true;
  }catch{return false;}
 }
 window.BaridaLoginMemory={
  async save(identity,password,role){
   credentialRevision++;savedRole=role||'student';try{localStorage.setItem('chess-academy-identity',identity);localStorage.setItem('barida-login-role',savedRole)}catch{}
   if(vault){await vault.save({identity,password,role:savedRole});return true;}
   if(navigator.credentials&&window.PasswordCredential){await navigator.credentials.store(new PasswordCredential({id:identity,password,name:identity}));return true;}
   return false;
  },
  async clear(){credentialRevision++;try{localStorage.removeItem('chess-academy-identity');localStorage.removeItem('barida-login-role')}catch{}if(vault)await vault.clear();},
  async forgetRejectedPassword(){
   if(!vault||restoredRevision!==credentialRevision)return false;
   restoredRevision=-1;
   try{await vault.clear()}catch{}
   return true;
  },
  restore
 };
 let nativeUiScheduled=false;
 function refreshNativeUi(){
  if(!native)return;const app=document.getElementById('app');if(!app||app.hidden)return;
  const sidebar=document.getElementById('sidebar');if(sidebar){
   let top=document.getElementById('nativeTopNav');if(!top){top=document.createElement('nav');top.id='nativeTopNav';top.setAttribute('aria-label','Uygulama bölümleri');sidebar.before(top)}
   const groups=Array.from(sidebar.querySelectorAll('.nav-category')),signature=groups.map(g=>g.textContent).join('|');
   top.style.setProperty('--native-menu-count',String(Math.max(1,Math.min(4,groups.length))));
   if(top.dataset.signature!==signature){top.dataset.signature=signature;top.replaceChildren();for(const group of groups){const title=group.querySelector('summary')?.textContent||'Menü',open=document.createElement('button');open.type='button';open.textContent=title;open.onclick=()=>{
    document.getElementById('nativeMenuDialog')?.remove();const dialog=document.createElement('dialog');dialog.id='nativeMenuDialog';const header=document.createElement('header'),heading=document.createElement('span'),close=document.createElement('button');heading.textContent=title;close.type='button';close.textContent='×';close.setAttribute('aria-label','Menüyü kapat');close.onclick=()=>dialog.close();header.append(heading,close);const items=document.createElement('div');items.className='native-menu-items';for(const target of group.querySelectorAll('button.navitem')){const b=document.createElement('button');b.type='button';b.textContent=target.textContent;b.onclick=()=>{dialog.close();target.click()};items.append(b)}dialog.append(header,items);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});document.body.append(dialog);dialog.showModal();
   };top.append(open)}}
  }
  if(document.getElementById('club-title')&&!document.getElementById('nativeQuickActions')){
   const section=document.createElement('section');section.id='nativeQuickActions';section.setAttribute('aria-label','Hızlı erişim');for(const [icon,label,route] of [['♟','Analiz','home'],['◇','Bulmacalar','tactics'],['✓','Ödevler','assignments'],['↗','Rating','progress'],['⊞','Koordinat Avı','coordinates'],['◷','Gelişimim','pet-home']]){const b=document.createElement('button');b.type='button';const i=document.createElement('span');i.textContent=icon;b.append(i,document.createTextNode(label));b.onclick=()=>window.baridaNavigate?.(route);section.append(b)}document.getElementById('club-title').after(section);
  }
 }
 function queueNativeUi(){if(nativeUiScheduled)return;nativeUiScheduled=true;requestAnimationFrame(()=>{nativeUiScheduled=false;refreshNativeUi()})}
 document.addEventListener('DOMContentLoaded',()=>{
  if(native&&document.getElementById('hero-title')){const links=document.createElement('nav');links.id='nativePublicShortcuts';links.setAttribute('aria-label','Kulüp kısayolları');for(const [title,url] of [['Sporcu / Antrenör Girişi','academy.html'],['Yönetim Girişi','academy.html?giris=yonetim'],['Kulübümüz','#biz-kimiz'],['İletişim','#iletisim']]){const a=document.createElement('a');a.textContent=title;a.href=url;links.append(a)}document.getElementById('hero-title').after(links);document.querySelectorAll('video').forEach(v=>{v.autoplay=false;v.preload='none'})}
  const form=document.getElementById('authForm');if(!form)return;
  for(const event of ['input','change'])form.addEventListener(event,()=>{credentialRevision++});
  for(const id of Object.values(roleTab))document.getElementById(id)?.addEventListener('click',()=>{credentialRevision++});
  const saved=stored('barida-login-role');if(saved&&!linkRole())document.getElementById(roleTab[rememberedRole(saved,stored('chess-academy-identity'))])?.click();
  if(native){
   restore();const nav=document.createElement('nav');nav.id='nativeBottomNav';nav.setAttribute('aria-label','Uygulama gezinmesi');
   for(const [icon,title,route] of [['⌂','Ana Sayfa','club-home'],['♞','Analiz','home'],['✓','Ödevler','assignments'],['↗','Rating','progress']]){
    const b=document.createElement('button');b.type='button';b.dataset.route=route;const span=document.createElement('span');span.textContent=icon;const label=document.createElement('small');label.textContent=title;b.append(span,label);b.onclick=()=>window.baridaNavigate?.(route);nav.append(b);
   }
   document.body.append(nav);const sync=()=>{nav.hidden=document.getElementById('app').hidden;document.documentElement.classList.toggle('native-signed-in',!nav.hidden)};
   new MutationObserver(sync).observe(document.getElementById('app'),{attributes:true,attributeFilter:['hidden']});sync();
   window.addEventListener('barida-section',e=>{nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.route===e.detail?'page':'false'));queueNativeUi()});new MutationObserver(queueNativeUi).observe(document.getElementById('view'),{childList:true});new MutationObserver(queueNativeUi).observe(document.getElementById('app'),{attributes:true,attributeFilter:['hidden']});queueNativeUi();
  }
 });
})();

