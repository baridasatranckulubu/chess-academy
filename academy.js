(()=>{'use strict';
const LD=window.CHESS_LESSONS,lessons=LD.ids,LANG_ORDER=['tr','en','de','it','ru','az'];
const lessonFull=(i,l)=>{const e=LD.langs[l]&&LD.langs[l][lessons[i]];return e&&e.title&&e.body&&e.question&&e.correct&&e.wrong&&e.wrong.length===2?e:null};
const lx=i=>lessonFull(i,lang)||lessonFull(i,'tr');
const lessonMissing=i=>!lessonFull(i,lang);
const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[a[k],a[r]]=[a[r],a[k]]}return a};
const UI={"Gerçek kayıt gerektirmeyen, kişisel veri toplamayan antrenman önizlemesi.":{"de": "Lokale Vorschau ohne Anmeldung und ohne Erhebung personenbezogener Daten.", "it": "Anteprima locale senza registrazione e senza raccolta di dati personali.", "ru": "Локальный предпросмотр без регистрации и без сбора персональных данных.", "az": "Qeydiyyat tələb etməyən, şəxsi məlumat toplamayan yerli təlim önizləməsi."},"🧩 Taktik Merkezi":{"de": "🧩 Taktikzentrum", "it": "🧩 Centro tattico", "ru": "🧩 Тактический центр", "az": "🧩 Taktika mərkəzi"},"♟ Satranç Tahtası":{"de": "♟ Schachbrett", "it": "♟ Scacchiera", "ru": "♟ Шахматная доска", "az": "♟ Şahmat taxtası"},"Çalışmanı panelden ayrılmadan yapabilirsin. Tam ekran için aşağıdaki bağlantıyı kullan.":{"de": "Übe, ohne dein Dashboard zu verlassen. Nutze den Link unten für den Vollbildmodus.", "it": "Esercitati senza lasciare la dashboard. Usa il link qui sotto per lo schermo intero.", "ru": "Занимайтесь, не выходя из панели. Для полноэкранного режима используйте ссылку ниже.", "az": "Paneldən çıxmadan məşq edə bilərsən. Tam ekran üçün aşağıdakı keçiddən istifadə et."},"↗ Tam ekranda aç":{"de": "↗ Im Vollbild öffnen", "it": "↗ Apri a schermo intero", "ru": "↗ Открыть на весь экран", "az": "↗ Tam ekranda aç"},"Öğrenme ipucu: Her hamleden önce rakibin tehdidini kontrol et.":{"de": "Lerntipp: Prüfe vor jedem Zug die Drohungen des Gegners.", "it": "Consiglio: controlla le minacce dell’avversario prima di ogni mossa.", "ru": "Совет: перед каждым ходом проверяй угрозы соперника.", "az": "Öyrənmə məsləhəti: Hər gedişdən əvvəl rəqibin təhlükəsini yoxla."},"Gerçek satranç tahtasında 28 mat sorusu ve hamle denemeleri için ana çalışma alanını aç.":{"de": "Öffne den Hauptbereich für 28 Matt-Aufgaben und Zugübungen auf dem echten Schachbrett.", "it": "Apri l’area principale per 28 esercizi di matto e prove di mosse sulla scacchiera.", "ru": "Откройте основную доску: 28 задач на мат и тренировка ходов.", "az": "Real şahmat taxtasında 28 mat tapşırığı və gediş məşqləri üçün əsas iş sahəsini aç."},"♟ Tahtayı panelde aç":{"de": "♟ Brett im Dashboard öffnen", "it": "♟ Apri la scacchiera nella dashboard", "ru": "♟ Открыть доску в панели", "az": "♟ Taxtanı paneldə aç"},"🧩 Taktik merkezine geç":{"de": "🧩 Zum Taktikzentrum", "it": "🧩 Vai al centro tattico", "ru": "🧩 Перейти в тактический центр", "az": "🧩 Taktika mərkəzinə keç"},"İlgili çalışmaları çalış ve öğrendiklerini tahtada uygula.":{"de": "Lerne die Lektionen und übe sie dann auf dem Brett.", "it": "Studia le lezioni, poi mettile in pratica sulla scacchiera.", "ru": "Изучайте уроки, затем практикуйтесь на доске.", "az": "Dərsləri öyrən və öyrəndiklərini taxtada tətbiq et."},"Çalışmaya git":{"de": "Zur Lektion", "it": "Apri la lezione", "ru": "Открыть урок", "az": "Dərsə keç"},"Ödevleri tamamlayıp ilerlemeni takip edebilirsin.":{"de": "Schließe Aufgaben ab und verfolge deinen Fortschritt.", "it": "Completa i compiti e segui i tuoi progressi.", "ru": "Выполняйте задания и отслеживайте свой прогресс.", "az": "Tapşırıqları tamamlayıb irəliləyişini izləyə bilərsən."},"Henüz ödev yok. Antrenör demosunda bir ödev oluşturabilirsin.":{"de": "Noch keine Aufgaben. Im Lehrer-Demo kannst du eine erstellen.", "it": "Nessun compito per ora. Puoi crearne uno nella demo insegnante.", "ru": "Заданий пока нет. Создайте задание в демо учителя.", "az": "Hələ tapşırıq yoxdur. Müəllim demosunda tapşırıq yarada bilərsən."},"Ödevler yalnızca bu tarayıcıdaki deneme verisidir. Gerçek antrenör-sporcu ataması değildir.":{"de": "Aufgaben sind nur lokale Demodaten in diesem Browser, keine echte Lehrer-Schüler-Zuordnung.", "it": "I compiti sono solo dati demo locali in questo browser, non una vera assegnazione insegnante-studente.", "ru": "Задания — это лишь локальные демоданные в этом браузере, а не реальное назначение учитель–ученик.", "az": "Tapşırıqlar yalnız bu brauzerdəki sınaq məlumatıdır, real müəllim-şagird təyinatı deyil."},"Deneme ilerlemesini sıfırla":{"de": "Demo-Fortschritt zurücksetzen", "it": "Azzera i progressi demo", "ru": "Сбросить демо-прогресс", "az": "Sınaq irəliləyişini sıfırla"},"Yerel deneme ilerlemesi silinsin mi?":{"de": "Lokalen Demo-Fortschritt löschen?", "it": "Eliminare i progressi demo locali?", "ru": "Удалить локальный демо-прогресс?", "az": "Yerli sınaq irəliləyişi silinsin?"}};
const LESSON_LABEL={tr:'ÇALIŞMA',en:'LESSON',de:'LEKTION',it:'LEZIONE',ru:'УРОК',az:'DƏRS'};
const MISSING_NOTE={tr:'Bu çalışma henüz bu dilde mevcut değil; Türkçe gösteriliyor.',en:'This lesson is not available in this language yet; showing Turkish.',de:'Diese Lektion ist in dieser Sprache noch nicht verfügbar; Türkisch wird angezeigt.',it:'Questa lezione non è ancora disponibile in questa lingua; viene mostrata in turco.',ru:'Этот урок пока недоступен на этом языке; показан турецкий.',az:'Bu dərs hələ bu dildə mövcud deyil; türkcə göstərilir.'};
const bi=(trT,enT)=>lang==='tr'?trT:lang==='en'?enT:((UI[trT]&&UI[trT][lang])||enT);;const words={"tr":["Sporcu / Veli","Antrenör","Kurslar","Alıştırmalar","Ödevler","İlerleme","Ayarlar","Çıkış","Antrenman paneli","Başlamak için bir çalışma seç","Çalışmayı tamamla","Sonraki çalışma","Doğru!","Tekrar dene","Yeni ödev oluştur","Ödev adı","Çalışma seç","Ödev ekle","Tamamlandı","Bekliyor","Yerel demo • Gerçek hesap değildir","Deneme girişi","Çalışmalar","Başarı","Mat çalışması","Kullanıcı adı","Şifre","Giriş yap","Sporcu/Veli denemesi","Antrenör denemesi"],"en":["Student / Parent","Teacher","Courses","Practice","Assignments","Progress","Settings","Sign out","Learning dashboard","Choose a lesson","Complete lesson","Next lesson","Correct!","Try again","Create assignment","Assignment title","Select lesson","Add assignment","Completed","Pending","Local demo • Not a real account","Try demo","Lessons","Success","Mate practice","Username","Password","Sign in","Student/parent demo","Teacher demo"],"de":["Schüler / Eltern","Lehrer","Kurse","Übungen","Aufgaben","Fortschritt","Einstellungen","Abmelden","Lernbereich","Lektion auswählen","Lektion abschließen","Nächste Lektion","Richtig!","Noch einmal","Aufgabe erstellen","Titel","Lektion wählen","Hinzufügen","Erledigt","Offen","Lokale Demo • Kein echtes Konto","Demo starten","Lektionen","Erfolg","Matttraining","Benutzername","Passwort","Anmelden","Schüler/Eltern Demo","Lehrer Demo"],"it":["Studente / Genitore","Insegnante","Corsi","Esercizi","Compiti","Progressi","Impostazioni","Esci","Area didattica","Scegli una lezione","Completa lezione","Lezione successiva","Corretto!","Riprova","Crea compito","Titolo","Scegli lezione","Aggiungi","Completato","In attesa","Demo locale • Non è un account","Prova demo","Lezioni","Successo","Scacco matto","Nome utente","Password","Accedi","Demo studente/genitore","Demo insegnante"],"ru":["Ученик / Родитель","Учитель","Курсы","Практика","Задания","Прогресс","Настройки","Выйти","Учебный кабинет","Выберите урок","Завершить урок","Следующий урок","Верно!","Попробуйте снова","Создать задание","Название","Выберите урок","Добавить","Выполнено","Ожидает","Локальная демоверсия • Не аккаунт","Демо","Уроки","Успех","Мат в один ход","Имя пользователя","Пароль","Войти","Демо ученика/родителя","Демо учителя"],"az":["Şagird / Valideyn","Müəllim","Kurslar","Məşqlər","Tapşırıqlar","İrəliləyiş","Parametrlər","Çıxış","Təhsil paneli","Dərs seçin","Dərsi tamamla","Növbəti dərs","Doğrudur!","Yenidən cəhd et","Tapşırıq yarat","Başlıq","Dərs seç","Əlavə et","Tamamlandı","Gözləyir","Yerli demo • Real hesab deyil","Demonu aç","Dərslər","Uğur","Mat məşqi","İstifadəçi adı","Şifrə","Daxil ol","Şagird/valideyn demo","Müəllim demo"]};
const $=id=>document.getElementById(id);
let lang='tr',role='',section='courses',selected=0,quizDone=false;let realUser=null,realProfile=null,studentAccountActive=true,sessionGeneration=0;
const storageKey='chess-academy-v15-demo';
const roster=[{id:'deniz',name:'Deniz Yılmaz',user:'deniz.demo'},{id:'ece',name:'Ece Demir',user:'ece.demo'},{id:'mert',name:'Mert Kaya',user:'mert.demo'}];
let activeStudent='deniz',teacherStudent='deniz',sessionStart=0,sessionTicker=0;
function emptyStudent(){return {completed:[],assignments:[],questions:0,correct:0,seconds:0,videos:[],activity:[],levelOverride:null}}
function getStore(){try{const x=JSON.parse(localStorage.getItem(storageKey)||'{}');if(x&&x.students)return x}catch{}return {students:Object.fromEntries(roster.map(x=>[x.id,emptyStudent()]))}}
let store=getStore();
function studentData(id){if(!store.students[id])store.students[id]=emptyStudent();const d=store.students[id];if(!Array.isArray(d.activity))d.activity=[];return d}
let progressSaveQueue=Promise.resolve();
function persist(){
 if(realUser&&role==='student'&&authClient){
  const snapshot={user_id:realUser.id,completed_lessons:[...new Set(data.completed)].filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length),correct_answers:Math.max(0,Math.floor(data.correct||0)),questions_answered:Math.max(0,Math.floor(data.questions||0)),updated_at:new Date().toISOString()};
  progressSaveQueue=progressSaveQueue.catch(()=>{}).then(async()=>{if(realUser?.id!==snapshot.user_id||role!=='student')return;const {data:sessionData}=await authClient.auth.getSession();if(realUser?.id!==snapshot.user_id||sessionData?.session?.user?.id!==snapshot.user_id)return;const {error}=await authClient.rpc('academy_merge_progress',{p_completed:snapshot.completed_lessons});if(error&&realUser?.id===snapshot.user_id){console.error('Progress sync failed',error);const status=$('progressSyncStatus');if(status)status.textContent='İlerleme sunucuya kaydedilemedi. Bağlantıyı kontrol edin.';}});
  return;
 }
 if(!realUser){try{localStorage.setItem(storageKey,JSON.stringify(store))}catch{}}
}
async function loadRealProgress(){
 if(!realUser||!authClient||realProfile?.role!=='student')return;const owner=realUser.id,generation=sessionGeneration;
 const {data:record,error}=await authClient.from('student_progress').select('completed_lessons,correct_answers,questions_answered').eq('user_id',realUser.id).maybeSingle();
 if(realUser?.id!==owner||sessionGeneration!==generation)return;
 if(error){authStatus('İlerleme yüklenemedi: '+error.message,true);return;}
 const d=emptyStudent();
 if(record){d.completed=Array.isArray(record.completed_lessons)?record.completed_lessons.filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length):[];d.correct=record.correct_answers||0;d.questions=record.questions_answered||0;}
 store.students[realUser.id]=d;syncStudent();window.BaridaResultSync?.resume(authClient,realUser.id,refreshResultCounters);try{const old=JSON.parse(localStorage.getItem('chess-academy-adaptive-v21')||'{}');if((!localStorage.getItem('barida-legacy-results-owner')||localStorage.getItem('barida-legacy-results-owner')===realUser.id)&&!localStorage.getItem('barida-results-migrated:'+realUser.id)&&Array.isArray(old.history)){for(const item of old.history)if(/^[a-zA-Z0-9_-]{1,32}$/.test(item.id||'')&&typeof item.ok==='boolean')window.BaridaResultSync?.push(authClient,realUser.id,'puzzle',item.id,item.ok,refreshResultCounters);localStorage.setItem('barida-results-migrated:'+realUser.id,'1');localStorage.setItem('barida-legacy-results-owner',realUser.id)}}catch{}if(section==='club-home')render();
}
async function refreshResultCounters(){if(!realUser||role!=='student')return;const owner=realUser.id,generation=sessionGeneration;const {data:totals,error}=await authClient.rpc('barida_rating_dashboard');if(realUser?.id!==owner||sessionGeneration!==generation)return;if(error)throw error;if(totals){data.questions=Number(totals.solved)||0;data.correct=Number(totals.correct)||0;window.dispatchEvent(new Event('barida-results-changed'))}}
window.addEventListener('message',e=>{if(e.origin!==location.origin||!realUser||role!=='student'||e.data?.type!=='barida-training-result')return;const frame=[...document.querySelectorAll('#view iframe')].find(f=>f.contentWindow===e.source);if(!frame||!['puzzle','tactic'].includes(e.data.source)||typeof e.data.success!=='boolean'||!/^[a-zA-Z0-9:_-]{1,100}$/.test(e.data.item||''))return;window.BaridaResultSync.push(authClient,realUser.id,e.data.source,e.data.item,e.data.success,refreshResultCounters,e.data.rating,(value)=>{if(frame.isConnected)frame.contentWindow.postMessage({type:'barida-puzzle-rating',...value},location.origin)})});
window.addEventListener('barida-result-sync-error',e=>{let status=$('progressSyncStatus');if(!status){status=node('p','muted');status.id='progressSyncStatus';$('view').prepend(status)}status.textContent='Sonuç cihazda bekliyor; bağlantı gelince yeniden gönderilecek. '+e.detail});
function syncStudent(){data=studentData(activeStudent)}
function addSeconds(){if(realUser)return;if(role==='student'&&sessionStart){const n=Math.max(0,Math.min(300,Math.floor((Date.now()-sessionStart)/1000)));studentData(activeStudent).seconds+=n;sessionStart=Date.now();persist()}}
function studentXP(d){return (d.beginnerXP||0)+(d.completed?.length||0)*50+(d.correct||0)*10+Math.min(500,Math.floor((d.seconds||0)/60)*2)}
function lessonMinLevel(i){const level=LD.meta?.[lessons[i]]?.level;return level==='advanced'?12:level==='intermediate'?6:1}
function studentRating(d){return Math.max(400,Math.min(3000,Number(d.puzzleRating)||1000))}
function studentLevel(d){return d.levelOverride==null?Math.max(1,Math.min(20,1+Math.floor((studentRating(d)-400)/130))):Math.max(1,Math.min(20,Number(d.levelOverride)||1))}
function duration(sec){const m=Math.floor((sec||0)/60);return m>=60?Math.floor(m/60)+' sa '+m%60+' dk':m+' dk'}
function currentName(){return realProfile?.role==='admin'?'Barida Satranç Kulübü':realUser?(realProfile?.display_name||realProfile?.username||'Oyuncu'):(roster.find(x=>x.id===activeStudent)?.name||'Sporcu')}
function safeAssignments(id){return studentData(id).assignments}

let data=studentData(activeStudent);function save(){persist()}
const t=i=>words[lang][i],name=i=>lx(i).title;
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(text,cb,cls='btn'){const b=node('button',cls,text);b.type='button';b.onclick=cb;return b}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.data?.type!=='chess-academy-beginner-xp'||role!=='student'||section!=='beginner'||![...document.querySelectorAll('#view iframe')].some(f=>f.contentWindow===e.source))return;const n=Number(e.data.xp);if(!Number.isInteger(n)||n<0||n>360)return;data.beginnerXP=Math.max(data.beginnerXP||0,n);persist()});
const hiddenPages=new Set(["beginner","school","rival-search","lichess","lichess-player-hub","openings","practice","rush","endgame","daily","board","classroom","courses"]);
function showSection(s){window.BaridaTraffic?.page(s);if(['arena','arena-archive'].includes(s))s='club-home';if(hiddenPages.has(s))s='pet-home';const form=$('studentCreateForm'),dialog=$('studentCreateDialog');if(form&&dialog&&!dialog.contains(form))dialog.append(form);section=s;render();window.dispatchEvent(new CustomEvent('barida-section',{detail:s}))}
window.baridaHandleBack=function(){const dialog=document.querySelector('dialog[open]');if(dialog){dialog.close();return true}const bell=$('caAdminBellPanel');if(bell&&!bell.hidden){closeNotificationPanel();return true}if(role&&section!=='club-home'){showSection('club-home');return true}return false};
window.baridaNavigate=function(s){if(!role)return false;showSection(s);return true};
const homeBrand=document.querySelector('.topbar .brand');if(homeBrand){homeBrand.setAttribute('aria-label','Barida Satranç Kulübü ana sayfa');homeBrand.onclick=e=>{if(role&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();document.querySelectorAll('.nav-category').forEach(x=>x.open=false);showSection('club-home')}};}
function login(r){if(realUser)window.BaridaTraffic?.connect(authClient,realUser.id);$('createStudentOpen').hidden=!(r==='teacher'&&!!realUser);role=r;if(realUser)window.BaridaSiteTime?.connect(authClient,realUser.id,'https://kbqupsfylankcjgtjzld.supabase.co','sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG');sessionStart=r==='student'?Date.now():0;syncStudent();section='club-home';$('entry').hidden=true;$('app').hidden=false;render()}
async function logout(){window.baridaBeginLogout?.();await window.BaridaTraffic?.logout();sessionGeneration++;progressSaveQueue=Promise.resolve();window.BaridaNotificationFiles?.reset();window.BaridaResultSync?.disconnect();await window.BaridaPush?.disconnect();window.BaridaSiteTime?.disconnect();addSeconds();sessionStart=0;if(realUser&&authClient){await authClient.auth.signOut();realUser=null;realProfile=null;}role='';studentAccountActive=true;$('caThemeToggle')?.remove();$('caAdminBellWrap')?.remove();$('caAdminBellPanel')?.remove();notificationCache=[];notificationTimer=0;notificationAccount='';paymentSyncTimer=0;$('createStudentOpen').hidden=true;$('profileName').textContent='';$('entry').hidden=false;$('app').hidden=true;renderEntry()}
function renderEntry(){document.documentElement.lang=lang;$('entryTitle').textContent=t(8);$('entryNote').textContent=realUser?'':t(20);$('entryStudent').textContent=t(28);$('entryTeacher').textContent=t(29);$('entrySub').textContent=bi('Gerçek kayıt gerektirmeyen, kişisel veri toplamayan antrenman önizlemesi.','A local preview with no personal data collection.');}
function render(){if(section!=='pet-home')developmentRevision++;if(realUser&&realProfile?.role==='student'&&!studentAccountActive)section='account-paused';if(hiddenPages.has(section))section='pet-home';ensureAdminBell();ensureThemeSwitch();if(role==='teacher'&&section==='student-detail'){}document.documentElement.lang=lang;renderEntry();$('demoBanner').textContent=t(20);$('roleLabel').textContent=realProfile?.role==='admin'?'♚ Yönetici':role==='teacher'?'♛ '+t(1):'♙ '+currentName();$('profileName').textContent=realUser?currentName():(role==='teacher'?'Antrenör • Demo':currentName());$('heading').textContent=t(8);$('courseCount').textContent=String((role==='teacher'?studentData(teacherStudent):data).completed.length);$('sidebar').replaceChildren();const navGroups=[['🎯 Antrenman',[['pet-home','📈 Gelişim Merkezim'],['home','♟ Analiz Tahtası'],['federation','🏆 TSF Kaynakları'],['tactics','🧩 Bulmacalar'],['coordinates','🎯 Koordinat Avı'],]],['🎓 Akademi',[['assignments','📝 Ödevler'],['progress','📈 Rating ve İlerleme']]]];if(role==='teacher'||realProfile?.role==='admin')navGroups.unshift(['♛ Antrenör Çalışma Alanı',[['teacher-home','♛ Antrenör Çalışma Alanı'],['teacher-students','Sporcular'],['attendance','📅 Yoklama'],['teacher-overview','Sınıf Raporları'],['lichess-student-games','♟ Lichess Maç Takibi']]]);if(realProfile?.role==='admin'&&realUser)navGroups.unshift(['🛡️ Yönetim',[['staff-home','🛡️ Kulüp Yönetim Merkezi'],['admin-teachers','♛ Antrenör Kaydı'],['admin-teacher-list','♛ Antrenör Yönetimi'],['admin-messages','✉️ Bildirim Gönder'],['admin-payments','💳 Ödemeler'],['admin-students','👥 Sporcu Yönetimi'],['attendance','📅 Sınıf Yoklaması'],['student-register','＋ Sporcu Kaydı'],['admin-rating','🏆 Rating Yönetimi'],['admin-accounts','🔑 Yönetici Hesapları'],['admin-traffic','📊 Trafik Kayıtları'],['site-updates','✨ Site İçi Güncellemeler']]]);let mobileNav=$('clubMobileNav');if(!mobileNav){mobileNav=node('select');mobileNav.id='clubMobileNav';mobileNav.setAttribute('aria-label','Bölüm seçin');$('sidebar').before(mobileNav)}mobileNav.replaceChildren();const placeholder=node('option','','Bölüm seçin');placeholder.value='';placeholder.disabled=true;placeholder.selected=section==='club-home';mobileNav.append(placeholder);for(const [label,links] of navGroups){const group=node('optgroup');group.label=label;for(const [key,title] of links){const option=node('option','',title);option.value=key;option.selected=section===key;group.append(option)}mobileNav.append(group)}mobileNav.onchange=()=>showSection(mobileNav.value);for(const [label,links] of navGroups){const group=document.createElement('details');group.className='nav-category';const title=document.createElement('summary');title.textContent=label;const inner=document.createElement('div');inner.className='nav-category-items';for(const [key,name] of links){const item=button(name,()=>{document.querySelectorAll('.nav-category').forEach(x=>x.open=false);showSection(key)},'navitem'+(section===key?' active':''));item.setAttribute('aria-current',section===key?'page':'false');inner.append(item)}group.append(title,inner);if(links.some(([key])=>key==='teacher-home')){group.classList.add('barida-teacher-nav');group.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){group.open=true}});group.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!group.contains(document.activeElement)){group.open=false}})} $('sidebar').append(group)}document.querySelectorAll('.nav-category').forEach(group=>group.addEventListener('toggle',()=>{if(group.open){document.querySelectorAll('.nav-category').forEach(other=>{if(other!==group)other.open=false});const studentMenu=$('studentPanelMenu');if(studentMenu){studentMenu.hidden=true;$('createStudentOpen').setAttribute('aria-expanded','false')}}}));$('logout').textContent=t(7);$('view').className='';$('view').replaceChildren();$('view').classList.toggle('ca-payments-view',section==='admin-payments');if(section==='account-paused'){$('view').append(node('h2','','⏸ Sporcu hesabın pasif'),node('p','', 'Hesabın yönetim tarafından geçici olarak pasife alındı. Oturum açabilirsin ancak çalışmalara ve ödevlerine erişim kapalıdır. Geçmiş kayıtların korunur. Hesabın yeniden aktif edildiğinde sayfayı yenile.'));}if(section==='club-home')window.BaridaClub.render($('view'),showSection);if(section==='admin-traffic'){if(realProfile?.role==='admin')window.BaridaTraffic?.render($('view'),authClient);else $('view').append(node('p','auth-error','Bu sayfa yalnızca yönetime açıktır.'));}if(section==='site-updates'){if(realProfile?.role==='admin')window.BaridaClub.updates($('view'));else $('view').append(node('p','auth-error','Bu sayfa yalnızca yönetime açıktır.'));}if(section==='pet-home'){petAcademy();if(realProfile?.role==='student')studentPasswordHelp($('view'));}if(section==='admin-accounts'){if(realProfile?.role==='admin'&&realUser){const owner=realUser.id,generation=sessionGeneration;window.BaridaAdminAccounts.render($('view'),{userId:owner,isCurrent:()=>realUser?.id===owner&&sessionGeneration===generation&&section==='admin-accounts',request:adminAccountAction})}else $('view').append(node('p','auth-error','Bu sayfa yalnızca yönetime açıktır.'));}if(section==='staff-home')staffDashboard();if(section==='teacher-home')teacherHome();if(section==='home')home();if(section==='rival-search')rivalSearch();if(section==='lichess')embedded('/lichess','♟ Lichess');if(section==='students')students();if(section==='teacher-students')teacherStudentsOverview();if(section==='attendance')renderAttendance();if(section==='admin-teachers')adminTeachers();if(section==='admin-teacher-list')adminTeacherList();if(section==='admin-messages')adminMessages();if(section==='admin-payments')adminPayments();if(section==='admin-students')adminStudents();if(section==='student-register')renderStudentRegistration();if(section==='teacher-overview')teacherOverview();if(section==='lichess-student-games')lichessStudentGames();if(section==='lichess-player-hub')lichessPlayerHub();if(section==='student-detail'){if(realUser)renderRealStudentDetail();else studentDetail();}if(section==='courses')courses();if(section==='practice')practice();if(section==='beginner')embedded('beginner.html?v=20261020-seamfix56','🌱 Satranç İlk Adım');if(section==='federation')embedded('federation.html','🏆 TSF ve Resmî Kaynaklar');if(section==='tactics')embedded('puzzles.html?v=20261025-history1','🧩 Bulmacalar');if(['school','openings','rush','endgame','daily'].includes(section))embedded('training-lab.html?v=20261020-seamfix56&mode='+({school:'lessons',openings:'openings',rush:'rush',endgame:'endgame',daily:'daily'}[section]),'♛ Uygulamalı Satranç Laboratuvarı');if(section==='coordinates')embedded('coordinates.html?v=20261025-lichess-sfx1','🎯 Koordinat Avı');if(section==='board')embedded('/lichess','İnteraktif Satranç Tahtası');if(section==='classroom')embedded('classroom.html?v=20261019-unified57','Sınıf Analizi ve Hamle Defteri');if(section==='assignments'){if(realUser)realAssignments();else assignments();}if(section==='progress')baridaRatingPage();if(section==='admin-rating')baridaRatingPage(true);if(realUser)refreshAdminBell();}

const CA_THEME_KEY='barida-academy-theme';
function applyAcademyTheme(theme){const light=theme==='light';document.documentElement.dataset.academyTheme=light?'light':'dark';document.querySelectorAll('#view iframe').forEach(f=>{try{f.contentDocument.documentElement.dataset.academyTheme=light?'light':'dark'}catch{}});try{localStorage.setItem(CA_THEME_KEY,light?'light':'dark')}catch{}const btn=$('caThemeToggle');if(btn){const piece=realProfile?.role==='admin'?'♚':role==='teacher'?'♛':'♟';const lightPiece=realProfile?.role==='admin'?'♔':role==='teacher'?'♕':'♙';btn.textContent=light?piece:lightPiece;btn.title=light?'Koyu temaya geç':'Açık temaya geç';btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(light))}}
function ensureThemeSwitch(){const logout=$('logout');if(!logout)return;let btn=$('caThemeToggle');if(!btn){btn=button('♔',()=>applyAcademyTheme(document.documentElement.dataset.academyTheme==='light'?'dark':'light'),'btn outline');btn.id='caThemeToggle';btn.style.cssText='min-width:44px;width:44px;min-height:42px;padding:8px;font-size:25px;line-height:1;order:899;flex:0 0 auto';logout.before(btn)}applyAcademyTheme(document.documentElement.dataset.academyTheme||'dark')}
try{document.documentElement.dataset.academyTheme=localStorage.getItem(CA_THEME_KEY)==='light'?'light':'dark'}catch{document.documentElement.dataset.academyTheme='dark'}
let notificationCache=[],notificationTimer=0,notificationAccount='',paymentSyncTimer=0,notificationPending=null,notificationPendingOwner='';
window.addEventListener('barida-notifications-changed',()=>refreshAdminBell(true));
window.addEventListener('barida-push-open',event=>{const owner=realUser?.id;Promise.resolve(refreshAdminBell(true)).then(async()=>{if(realUser?.id!==owner||section!=='club-home')return;if($('caAdminBellPanel')?.hidden)await toggleNotificationPanel();if(realUser?.id===owner)[...document.querySelectorAll('[data-notification-id]')].find(el=>el.dataset.notificationId===String(event.detail))?.scrollIntoView({block:'nearest'})})});
function closeNotificationPanel(){const panel=$('caAdminBellPanel');if(panel)panel.hidden=true;const bell=$('caAdminBell');bell?.setAttribute('aria-expanded','false')}
function positionNotificationPanel(){const panel=$('caAdminBellPanel'),bell=$('caAdminBell');if(!panel||!bell||panel.hidden)return;const rect=bell.getBoundingClientRect(),gap=9,width=Math.min(380,window.innerWidth-20);panel.style.width=width+'px';panel.style.left=Math.max(10,Math.min(window.innerWidth-width-10,rect.right-width))+'px';panel.style.right='auto';const below=window.innerHeight-rect.bottom-gap,above=rect.top-gap;const placeBelow=below>=Math.min(280,above)||below>=above;panel.style.top=placeBelow?(rect.bottom+gap)+'px':'auto';panel.style.bottom=placeBelow?'auto':(window.innerHeight-rect.top+gap)+'px';panel.style.maxHeight=Math.max(100,Math.min(430,placeBelow?below:above)-8)+'px'}
if(!window.__caBellDismissInstalled){window.__caBellDismissInstalled=true;document.addEventListener('pointerdown',event=>{const panel=$('caAdminBellPanel');if(!panel||panel.hidden)return;if(event.target.closest('#caAdminBellWrap')||panel.contains(event.target))return;closeNotificationPanel()},true);document.addEventListener('keydown',event=>{if(event.key==='Escape')closeNotificationPanel()});window.addEventListener('resize',positionNotificationPanel);window.addEventListener('scroll',positionNotificationPanel,true)}
function ensureAdminBell(){
 const logout=$('logout');if(!logout)return;logout.style.marginLeft='0';logout.style.order='901';
 const wrap=$('caAdminBellWrap');
 if(!realUser){wrap?.remove();$('caAdminBellPanel')?.remove();notificationAccount='';return}
 if(wrap&&notificationAccount===realUser.id)return;
 wrap?.remove();$('caAdminBellPanel')?.remove();notificationAccount=realUser.id;
 const holder=node('div','');holder.id='caAdminBellWrap';holder.style.cssText='position:relative;display:inline-flex;align-items:center;margin:0 8px 0 auto;flex:0 0 auto;order:900';
 const bell=button('🔔',()=>toggleNotificationPanel(),'btn outline');bell.id='caAdminBell';bell.title='Bildirimler';bell.style.cssText='min-width:43px;width:43px;padding:9px;display:inline-flex;align-items:center;justify-content:center;font-size:20px';bell.setAttribute('aria-label','Bildirimleri aç');bell.setAttribute('aria-expanded','false');
 const badge=node('span','');badge.id='caAdminBellCount';badge.style.cssText='position:absolute;right:-5px;top:-9px;background:#d52e44;color:#fff;border-radius:20px;padding:2px 6px;font-size:11px;font-weight:800;pointer-events:none';badge.hidden=true;
 const panel=node('div','');panel.id='caAdminBellPanel';panel.hidden=true;panel.style.cssText='position:fixed;top:80px;right:16px;z-index:10000;width:min(90vw,380px);max-height:430px;overflow:auto;padding:15px;border:1px solid #d5b273;border-radius:14px;background:#102735;color:#fff;box-shadow:0 14px 35px #000b';
 holder.append(bell,badge);logout.before(holder);document.body.append(panel);
}
async function refreshAdminBell(force=false){
 if(!realUser||!authClient)return;ensureAdminBell();if(notificationPending&&notificationPendingOwner===realUser.id)return notificationPending;
 if(!force&&Date.now()-notificationTimer<30000)return;
 const owner=realUser.id;notificationPendingOwner=owner;
 notificationPending=(async()=>{try{
  if(realProfile?.role==='admin'&&Date.now()-paymentSyncTimer>300000){const sync=await authClient.rpc('academy_sync_payment_notifications');if(sync.error)console.warn('Ödeme bildirimi senkronize edilemedi:',sync.error.message);else if(realUser?.id===owner)paymentSyncTimer=Date.now()}
  if(realUser?.id!==owner)return;
  const {data,error}=await authClient.from('academy_notifications').select('id,category,title,body,created_at,read_at,assignment_id,attachments').eq('recipient_id',owner).order('created_at',{ascending:false}).limit(100);
  if(error)throw error;if(realUser?.id!==owner)return;
  notificationCache=(data||[]).filter(n=>! /^(payment|billing|fee)/i.test(n.category||'')||realProfile?.role==='admin');notificationTimer=Date.now();
  const unread=notificationCache.filter(x=>!x.read_at).length;
  const badge=$('caAdminBellCount');if(badge){badge.hidden=unread===0;badge.textContent=unread>99?'99+':String(unread)}
  renderNotificationPanel();
 }catch(e){console.warn('Bildirimler alınamadı:',e.message)}finally{if(notificationPendingOwner===owner){notificationPending=null;notificationPendingOwner='';}}})();return notificationPending;
}
function renderNotificationPanel(){
 const panel=$('caAdminBellPanel');if(!panel||panel.hidden)return;
 window.BaridaNotificationFiles?.clearPreviews();panel.replaceChildren();panel.append(node('h3','','🔔 Bildirimler'));
 if(!notificationCache.length)panel.append(node('p','muted','Henüz bildiriminiz yok.'));
 for(const n of notificationCache){const row=node('div','');row.dataset.notificationId=n.id;row.style.cssText='padding:11px 0;border-bottom:1px solid #ffffff28;'+(!n.read_at?'border-left:3px solid #e9c27e;padding-left:9px;':'');row.append(node('strong','',n.title),node('p','',n.body),node('small','',new Date(n.created_at).toLocaleString('tr-TR')));if((n.category||'').startsWith('assignment'))row.append(button('📝 Ödevlere git',()=>{closeNotificationPanel();showSection('assignments')},'btn small'));if(n.category==='teacher_password_reset')row.append(button('🔑 Antrenörlere git',()=>{closeNotificationPanel();showSection('admin-teacher-list')},'btn small'));panel.append(row);const owner=realUser?.id;window.BaridaNotificationFiles?.render(row,n.attachments,{client:authClient,user:owner,isCurrent:()=>realUser?.id===owner})}
}
async function toggleNotificationPanel(){
 const panel=$('caAdminBellPanel'),bell=$('caAdminBell'),owner=realUser?.id;if(!panel||!owner)return;
 const opening=panel.hidden;if(!opening){closeNotificationPanel();return}panel.hidden=false;bell?.setAttribute('aria-expanded','true');positionNotificationPanel();
 await refreshAdminBell(true);
 if(realUser?.id!==owner||!panel.isConnected||panel.hidden)return;
 const ids=notificationCache.filter(x=>!x.read_at).map(x=>x.id);
 if(!ids.length)return;
 const {error}=await authClient.from('academy_notifications').update({read_at:new Date().toISOString()}).in('id',ids);
 if(!error&&realUser?.id===owner&&panel.isConnected){notificationCache.forEach(x=>{if(ids.includes(x.id))x.read_at=new Date().toISOString()});const badge=$('caAdminBellCount');if(badge)badge.hidden=true;renderNotificationPanel()}
}
function trainingReminderControl(view){
 if(realProfile?.role!=='admin'||!realUser)return;
 const panel=node('section','card'),status=node('p','muted',''),send=button('♟ Sporculara çalışma hatırlatması gönder',async()=>{
  if(send.disabled)return;send.disabled=true;status.textContent='Hatırlatmalar gönderiliyor…';
  try{request=request||crypto.randomUUID();const {data:count,error}=await authClient.rpc('academy_send_training_reminder',{p_request:request});if(error)throw error;status.textContent='✓ '+count+' aktif sporcuya çalışma hatırlatması gönderildi.';request=null}catch(e){status.textContent='Gönderilemedi: '+e.message}finally{send.disabled=false}
 },'btn gold');let request=null;
 send.id='sendTrainingReminder';status.id='trainingReminderStatus';status.setAttribute('role','status');panel.append(send,node('p','muted','Otomatik hatırlatmalar 09.00–21.00 arasında, son 24 saatte giriş yapmamış sporculara günde bir kez gönderilir. Manuel gönderim bu düzeni değiştirmez.'),status);view.append(panel);
}
async function adminMessages(){
 const view=$('view');if(realProfile?.role!=='admin'||!realUser){view.append(node('p','auth-error','Yalnızca yönetici mesaj gönderebilir.'));return}
 trainingReminderControl(view);
 const form=node('form','ca-message-form');form.noValidate=false;
 const header=node('div','ca-message-head');
 header.append(node('div','ca-message-eyebrow','♟ BARIDA SATRANÇ KULÜBÜ · YÖNETİM'),node('h2','','✉️ Bildirim ve Mesaj Gönder'),node('p','','Sporculara, antrenörlere veya seçtiğiniz kişiye platform içi duyuru gönderin.'));
 const fields=node('div','ca-message-body');
 fields.append(node('div','ca-message-step','01 · Alıcıları belirleyin'));
 const targetLabel=node('label','','Alıcı grubu'),target=node('select');target.name='audience';for(const [key,label] of [['admins','🛡️ Yalnızca yönetim'],['all','🌐 Herkes (yönetici, antrenör, sporcu)'],['students','🎓 Yalnızca sporcular'],['teachers','♛ Yalnızca antrenörler'],['class','♟ Sınıfa özel'],['individual','👤 Tek kişiye özel']]){const opt=node('option','',label);opt.value=key;target.append(opt)}target.hidden=true;target.setAttribute('aria-hidden','true');targetLabel.append(target);const audienceButtons=node('div');clubChoiceButtons(target,audienceButtons,'Alıcı grubu');targetLabel.append(audienceButtons);fields.append(targetLabel);
 const audienceHint=node('div','ca-message-hint','Seçilen gruptaki tüm hesaplara bildirim gönderilir.');fields.append(audienceHint);
 const userLabel=node('label','ca-message-wide','Alıcı seçin'),userSelect=node('select');userSelect.name='recipient';userLabel.append(userSelect);userLabel.hidden=true;fields.append(userLabel);
 const classLabel=node('fieldset','club-choice-field ca-message-wide');classLabel.append(node('legend','','Sınıf seçin'));classLabel.hidden=true;const classSelect=node('select');classSelect.hidden=true;classSelect.setAttribute('aria-hidden','true');classSelect.name='messageClass';const classButtons=node('div');const classHint=node('p','ca-message-hint','Sınıflar yükleniyor…');classLabel.append(classSelect,classButtons,classHint);fields.append(classLabel);let messageClasses=[];
 target.onchange=()=>{classLabel.hidden=target.value!=='class';userLabel.hidden=target.value!=='individual';audienceHint.textContent=target.value==='class'?'Seçtiğiniz antrenörün sınıfındaki aktif sporcular bildirimi alır.':target.value==='individual'?'Yalnızca seçtiğiniz kullanıcı bildirimi alır.':target.value==='students'?'Bildirim sadece sporcu hesaplarına gönderilir.':target.value==='teachers'?'Bildirim sadece antrenör hesaplarına gönderilir.':'Seçilen gruptaki tüm hesaplara bildirim gönderilir.'};
 fields.append(node('div','ca-message-step','02 · Bildirimi hazırlayın'));
 const titleLabel=node('label','ca-message-wide','Bildirim başlığı'),title=node('input');title.name='title';title.required=true;title.maxLength=160;title.placeholder='Örneğin: Haftalık çalışma programı güncellendi';titleLabel.append(title);fields.append(titleLabel);
 const bodyLabel=node('label','ca-message-wide','Mesaj içeriği'),body=node('textarea');body.name='body';body.required=true;body.maxLength=2000;body.rows=6;body.placeholder='Göndermek istediğiniz duyuruyu buraya yazın...';bodyLabel.append(body);fields.append(bodyLabel);
 fields.append(node('p','ca-message-hint','Ödeme, aidat ve borç içerikli bildirimler seçilen gruptan bağımsız olarak yalnızca yönetime iletilir.'));
 const counter=node('div','ca-message-counter','0 / 2000 karakter');body.addEventListener('input',()=>{counter.textContent=body.value.length+' / 2000 karakter'});fields.append(counter);
 const attachmentOwner=realUser.id,attachments=window.BaridaNotificationFiles?.mount(fields,{client:authClient,user:attachmentOwner,isCurrent:()=>realUser?.id===attachmentOwner&&realProfile?.role==='admin',onChange:n=>{body.required=n===0}});
 const footer=node('div','ca-message-foot');const status=node('p','ca-message-status','');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const send=button('📨 Bildirimi Gönder',()=>{},'btn gold ca-message-submit');send.type='submit';footer.append(send,status);
 form.append(header,fields,footer);view.append(form);
 form.onsubmit=async event=>{
  event.preventDefault();if(!form.reportValidity())return;
  if(target.value==='class'&&!classSelect.value){status.textContent='Lütfen bir sınıf seçin.';status.dataset.state='error';return}
  if(target.value==='individual'&&!userSelect.value){status.textContent='Lütfen alıcı seçin.';status.dataset.state='error';return}
  if(!confirm('Bu bildirimi seçilen alıcılara göndermek istiyor musunuz?'))return;
  form.querySelectorAll('input,textarea,select,button').forEach(el=>el.disabled=true);status.textContent='Bildirim gönderiliyor…';status.dataset.state='loading';
  try{
   const chosen=messageClasses[Number(classSelect.value)];
   const {data,error}=attachments?.count()?await attachments.send({p_target:target.value,p_title:title.value.trim(),p_body:body.value.trim(),p_user_id:target.value==='individual'?userSelect.value:null,p_teacher:target.value==='class'?chosen.teacher_id:null,p_class:target.value==='class'?chosen.class_name:null}):target.value==='class'?await authClient.rpc('academy_send_class_notification',{p_teacher:chosen.teacher_id,p_class:chosen.class_name,p_title:title.value.trim(),p_body:body.value.trim()}):await authClient.rpc('academy_send_notification',{p_target:target.value,p_title:title.value.trim(),p_body:body.value.trim(),p_user_id:target.value==='individual'?userSelect.value:null});
   if(error)throw error;
   status.textContent='✓ '+data+' kullanıcıya bildirim gönderildi.';status.dataset.state='success';body.value='';attachments?.complete();counter.textContent='0 / 2000 karakter';notificationTimer=0;refreshAdminBell(true);
  }catch(e){status.textContent='Gönderilemedi: '+e.message;status.dataset.state='error'}finally{form.querySelectorAll('input,textarea,select,button').forEach(el=>el.disabled=false)}
 };
 try{const {data:context,error:classError}=await authClient.rpc('barida_assignment_targets');if(classError)throw classError;messageClasses=context?.groups||[];messageClasses.forEach((g,i)=>{const opt=node('option','',(g.teacher_name||'Antrenör')+' · '+g.class_name+' sınıfı · '+g.recipient_count+' sporcu');opt.value=String(i);classSelect.append(opt)});clubChoiceButtons(classSelect,classButtons,'Mesaj gönderilecek sınıf');classHint.textContent=messageClasses.length?'Mesaj yalnızca seçili sınıfa gider.':'Henüz aktif sporcu içeren bir sınıf bulunmuyor.'}catch(e){classHint.textContent='Sınıflar yüklenemedi: '+e.message}
 const {data,error}=await authClient.rpc('academy_notification_recipients');
 if(error){status.textContent='Kişi listesi yüklenemedi: '+error.message;status.dataset.state='error';return}
 for(const person of data||[]){const opt=node('option','',(person.display_name||person.username||'Kullanıcı')+' · '+person.role);opt.value=person.id;userSelect.append(opt)}
}
let paymentBadgeCache={at:0,count:0};
async function paymentNotificationBadge(){/* Ödeme uyarıları yalnızca sağ üst bildirim zilinde gösterilir. */}
// Yöneticiye özel sporcu ödeme takibi. WhatsApp bağlantısı kullanıcı onayıyla açılır;
// WhatsApp Business API bağlı olmadığı için otomatik mesaj gönderildiği iddia edilmez.
const payDate=(d)=>{const [y,m,day]=d.split('-').map(Number);return new Date(y,m-1,day,12)};
const payISO=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function paymentDue(plan,index){const date=payDate(plan.startDate);if(plan.cadence==='daily')date.setDate(date.getDate()+index);else if(plan.cadence==='weekly')date.setDate(date.getDate()+7*index);else if(plan.cadence==='custom')date.setDate(date.getDate()+Number(plan.customDays||1)*index);else {const day=date.getDate();date.setDate(1);date.setMonth(date.getMonth()+index);const last=new Date(date.getFullYear(),date.getMonth()+1,0).getDate();date.setDate(Math.min(day,last))}return payISO(date)}
function paymentDates(plan,until){const result=[];if(!plan?.enabled)return result;for(let i=0;i<1500;i++){const date=paymentDue(plan,i);if(date>until)break;result.push(date)}return result}
const money=n=>Number(n||0).toLocaleString('tr-TR',{style:'currency',currency:'TRY'});
async function paymentRPC(action,payload={}){const {data,error}=await authClient.rpc('academy_admin_payment_action',{p_action:action,p_payload:payload});if(error)throw error;return data}
let adminPaymentMonth='';
function monthlyPaymentTotals(students,month){
  const start=month+'-01';
  const cents=amount=>Math.round(Number(amount)*100)||0;
  let received=0,remaining=0;
  for(const {plan,receipts=[]} of students){
    const paidDates=new Set();
    for(const receipt of receipts||[]){
      if(!receipt.dueDate?.startsWith(month+'-'))continue;
      paidDates.add(receipt.dueDate);
      received+=cents(receipt.amount);
    }
    if(!plan?.enabled||!plan.startDate||plan.startDate.slice(0,7)>month)continue;
    const amount=cents(plan.amount);
    // Find the first due date in the month without scanning the entire plan history.
    let first=0,last=0;
    if(plan.startDate<start){
      last=1;
      while(last<4194304&&paymentDue(plan,last)<start){first=last+1;last*=2}
      while(first<last){
        const middle=Math.floor((first+last)/2);
        if(paymentDue(plan,middle)<start)first=middle+1;else last=middle;
      }
    }
    for(let i=first;i<first+31;i++){
      const due=paymentDue(plan,i);
      if(!due.startsWith(month+'-'))break;
      if(!paidDates.has(due))remaining+=amount;
    }
  }
  return {expected:(received+remaining)/100,received:received/100,remaining:remaining/100};
}
function paymentMonthSummary(students,currentMonth){
  if(!adminPaymentMonth)adminPaymentMonth=currentMonth;
  const panel=node('section','panel ca-payment-month-summary');
  panel.setAttribute('aria-labelledby','ca-payment-month-heading');
  const heading=node('h3','','Aylık Ödeme Özeti');heading.id='ca-payment-month-heading';
  const label=node('label','','Ay ');
  const picker=node('input','ca-payments-input');picker.type='month';picker.value=adminPaymentMonth;
  if(picker.type!=='month')picker.placeholder='YYYY-AA';
  label.append(picker);
  const display=node('div','');
  display.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:12px;margin-top:12px';
  const values={};
  for(const [key,title] of [['expected','Beklenen'],['received','Tahsil edilen'],['remaining','Kalan']]){
    const metric=node('div','');
    metric.append(node('div','muted',title),values[key]=node('strong','',''));
    display.append(metric);
  }
  const renderTotals=()=>{
    const totals=monthlyPaymentTotals(students,adminPaymentMonth);
    for(const [key,value] of Object.entries(totals))values[key].textContent=money(value);
  };
  picker.addEventListener('change',()=>{
    if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(picker.value)||Number(picker.value.slice(0,4))<1900){
      picker.value=adminPaymentMonth;return;
    }
    adminPaymentMonth=picker.value;renderTotals();
  });
  renderTotals();
  panel.append(heading,label,display,node('p','muted','Ödemeler vade ayına göre gösterilir. Planı olmayan sporcular için yeni ödeme hesaplanmaz.'));
  return panel;
}
async function adminPayments(){
 const view=$('view');if(realProfile?.role!=='admin'||!realUser){view.append(node('p','auth-error','Bu bölüm yalnızca yönetici içindir.'));return}
 view.append(node('h2','','💳 Sporcu Ödemeleri'),node('p','muted','Sporcu kayıtlarından isim ve telefon bilgileri alınır. Vade yaklaşınca yönetici panelinde uyarı görünür. WhatsApp mesajı gönderme işlemi onayınızla açılır.'));
 const status=node('p','muted','Ödeme kayıtları yükleniyor…');view.append(status);view.classList.add('ca-payments-view');
 try{
 const students=await paymentRPC('list');let accountStatuses=new Map();try{const records=await studentRPC('list');accountStatuses=new Map(records.map(st=>[st.id,st.active!==false]))}catch{}const today=payISO(new Date()),future=new Date();future.setDate(future.getDate()+35);const until=payISO(future);
 const alerts=[];let totalReceived=0;for(const st of students){const receipts=st.receipts||[];totalReceived+=receipts.reduce((n,r)=>n+Number(r.amount),0);if(!st.plan?.enabled)continue;const paid=new Set(receipts.map(r=>r.dueDate));for(const date of paymentDates(st.plan,until)){if(paid.has(date))continue;const diff=Math.round((payDate(date)-payDate(today))/86400000);if(diff<=Number(st.plan.remindDays||0))alerts.push({st,date,diff})}}
 alerts.sort((a,b)=>a.date.localeCompare(b.date));
 status.textContent='👥 '+students.length+' sporcu · 🔔 '+alerts.length+' yaklaşan/gecikmiş ödeme · 💰 Tüm dönemlerde tahsil edilen '+money(totalReceived);
  view.append(paymentMonthSummary(students,today.slice(0,7)));
 const alertBox=node('section','panel ca-payments-alerts');alertBox.append(node('h3','','🔔 Ödeme bildirimleri ('+alerts.length+')'));
 if(!alerts.length)alertBox.append(node('p','muted','Şu anda yaklaşan veya gecikmiş ödeme bulunmuyor.'));
 for(const {st,date,diff} of alerts.slice(0,80)){const row=node('div','');row.style.cssText='padding:10px;border-bottom:1px solid #ffffff24';row.append(node('strong','',st.name+' · '+money(st.plan.amount)),node('p','',diff<0?'⚠️ '+Math.abs(diff)+' gün gecikti. Son ödeme: '+date:diff===0?'🔴 Bugün son ödeme günü: '+date:'⏰ '+diff+' gün sonra ödeme günü: '+date));row.append(button('Ödeme alındı ✓',async()=>{if(!confirm(st.name+' için '+date+' tarihli '+money(st.plan.amount)+' ödeme alındı mı?'))return;try{await paymentRPC('mark_paid',{studentId:st.id,dueDate:date});paymentBadgeCache.at=0;notificationTimer=0;showSection('admin-payments')}catch(e){alert(e.message)}},'btn small'));const digits=String(st.phone||'').replace(/\D/g,'');if(digits){const phone=digits.startsWith('0')?'90'+digits.slice(1):digits.startsWith('90')?digits:'90'+digits;const msg='Sayın velimiz, '+st.name+' adlı sporcumuzun '+date+' tarihli '+money(st.plan.amount)+' tutarındaki ödeme günü yaklaşmaktadır. Son ödeme tarihiniz '+date+'. Daha fazla bilgi için BARIDA Satranç Kulübü ile iletişime geçiniz.';const wa=node('a','btn small','💬 WhatsApp mesajını hazırla');wa.href='https://wa.me/'+phone+'?text='+encodeURIComponent(msg);wa.target='_blank';wa.rel='noopener noreferrer';wa.style.marginLeft='8px';row.append(wa)}else row.append(node('p','muted','WhatsApp için kayıtlı telefon yok.'));alertBox.append(row)}
 view.append(alertBox);
 const search=node('input','ca-payments-search');search.placeholder='🔎 Sporcu ara';view.append(search);
 const list=node('div','ca-payments-list');view.append(list);
 const renderList=()=>{list.replaceChildren();for(const st of students.filter(x=>(x.name+' '+x.username).toLocaleLowerCase('tr').includes(search.value.toLocaleLowerCase('tr')))){
 const card=node('details','panel ca-payments-card');const label=(st.name||st.username||'İsimsiz sporcu');const guardian=st.parentName||st.parent_name||st.guardianName||st.guardian_name||st.parent?.name||st.guardian?.name||'';const summary=node('summary','ca-payments-summary');const title=node('span','ca-payments-summary-person');title.append(node('strong','',label),node('small','',guardian?'Veli: '+guardian:'Sporcu hesabı'));const state=node('span','ca-payments-summary-state',(accountStatuses.get(st.id)===false?'⏸ Hesap pasif · ':'✓ Hesap aktif · ')+(st.plan?(st.plan.enabled?'Aktif plan':'Pasif plan'):'Plan yok'));summary.append(title,state,node('span','ca-payments-chevron','⌄'));card.append(summary);const content=node('div','ca-payments-detail');card.append(content);content.append(node('p','muted','📞 '+(st.phone||'Telefon kayıtlı değil')));
 const plan=st.plan;const paid=st.receipts||[];content.append(node('p','',plan?'💰 '+money(plan.amount)+' · '+({daily:'Günlük',weekly:'Haftalık',monthly:'Aylık',custom:'Özel'}[plan.cadence])+' · Başlangıç '+plan.startDate+' · '+(plan.enabled?'Aktif':'Pasif'):'Henüz ödeme planı tanımlanmadı'));
 content.append(node('p','muted','✓ '+paid.length+' ödeme · Toplam '+money(paid.reduce((n,r)=>n+Number(r.amount),0))+' tahsil edildi.'));
 const edit=button(plan?'⚙️ Planı düzenle':'➕ Ödeme planı oluştur',()=>{content.querySelector('.ca-payments-editor')?.remove();const form=node('form','ca-payments-editor');const field=(label,type,value)=>{const wrap=node('label','ca-payments-field',label+' '),input=node('input');input.type=type;input.value=value??'';input.required=true;input.className='ca-payments-input';wrap.append(input);form.append(wrap);return input};
 const amount=field('Tutar (TL)','number',plan?.amount||'');amount.min='0';amount.step='.01';const start=field('İlk ödeme günü','date',plan?.startDate||today);const cadenceWrap=node('label','ca-payments-field','Tekrar '),cadence=node('select');for(const [k,v] of Object.entries({daily:'Günlük',weekly:'Haftalık',monthly:'Aylık',custom:'Özel gün aralığı'})){const option=node('option','',v);option.value=k;cadence.append(option)}cadence.value=plan?.cadence||'monthly';cadenceWrap.append(cadence);form.append(cadenceWrap);const custom=field('Özel: kaç günde bir','number',plan?.customDays||30);custom.min='1';custom.max='3650';custom.required=false;const reminder=field('Kaç gün önce uyarı','number',plan?.remindDays??3);reminder.min='0';reminder.max='90';const enabledWrap=node('label','ca-payments-field ca-payments-check','Aktif '),enabled=node('input');enabled.type='checkbox';enabled.checked=plan?.enabled!==false;enabledWrap.append(enabled);form.append(enabledWrap);form.append(button('💾 Kaydet',async()=>{if(!form.reportValidity())return;try{await paymentRPC('save_plan',{studentId:st.id,amount:Number(amount.value),startDate:start.value,cadence:cadence.value,customDays:cadence.value==='custom'?Number(custom.value):null,remindDays:Number(reminder.value),enabled:enabled.checked});showSection('admin-payments')}catch(e){alert(e.message)}},'btn gold'));form.append(button('İptal',()=>form.remove(),'btn small'));content.append(form)});content.append(edit);
 if(plan){content.append(button('🗑️ Ödeme planını sil',async()=>{
  const hasHistory=(st.receipts||[]).length>0;
  if(!confirm(st.name+' sporcusunun ödeme planı silinsin mi?'+(hasHistory?'\\nÖdeme geçmişi korunacak.':'')))return;
  try{const {error}=await authClient.rpc('academy_admin_delete_payment_plan',{p_student_id:st.id,p_delete_history:false});if(error)throw error;paymentBadgeCache.at=0;showSection('admin-payments')}catch(e){alert('Silinemedi: '+e.message)}
 },'btn small'))}
 if(plan){const end=new Date();end.setDate(end.getDate()+31);const paidDates=new Set(paid.map(r=>r.dueDate));const dues=paymentDates({...plan,enabled:true},payISO(end)).slice(-48);const history=node('div','');history.style.cssText='display:flex;gap:7px;flex-wrap:wrap;margin-top:12px';for(const due of dues){const received=paidDates.has(due);const b=button((received?'✓ ':'○ ')+due,async()=>{if(!confirm(st.name+' · '+due+' '+(received?'tahsilat kaydını geri al?':'ödemesini alındı olarak işaretle?')))return;try{await paymentRPC(received?'undo_paid':'mark_paid',{studentId:st.id,dueDate:due});showSection('admin-payments')}catch(e){alert(e.message)}},'btn small');b.title=received?'Ödendi, tıklayınca geri alınır':'Bekliyor, tıklayınca ödendi yapılır';history.append(b)}content.append(history)}
 list.append(card)}};search.oninput=renderList;renderList();
 }catch(e){status.textContent='Ödemeler yüklenemedi: '+e.message}
}


async function studentRPC(action,payload={}){
 if(!authClient||!realUser||realProfile?.role!=='admin')throw Error('Yönetici oturumu gerekli');
 const {data,error}=await authClient.rpc('academy_admin_student_action',{p_action:action,p_payload:payload});
 if(error)throw error;
 return data;
}

async function clubClassPanel(view,adminStudents){
 const panel=node('section','card');
 panel.append(node('h3','','Antrenör ve sınıf düzenle'));
 view.append(panel);
 try{
  await loadTeacherStudents();
  if(!panel.isConnected)return;
  const roster=realRoster;
  const teachers=realProfile.role==='admin'
   ?(await adminTeacherAction({action:'list'})).teachers||[]
   :[{id:realUser.id,display_name:currentName()}];
  if(!panel.isConnected)return;
  const form=node('form','ca-teacher-form'),student=node('select'),coach=node('select');
  const group=node('select'),newGroup=node('input'),feedback=node('p','muted');
  feedback.setAttribute('role','status');
  const field=(title,input)=>{const label=node('label','',title);label.append(input);return label};
  const option=(value,label)=>Object.assign(node('option','',label),{value});
  const newClassValue='__new_class__';
  newGroup.maxLength=40;
  const newGroupField=field('Yeni sınıf adı',newGroup);
  const assignments=new Map(roster.map(st=>[st.id,new Map((st.classes||[]).map(c=>[c.teacher_id,c.class_name]))]));
  const coachIds=new Set(teachers.map(t=>t.id));
  for(const st of roster)student.append(option(st.id,st.name||st.user));
  for(const t of teachers)coach.append(option(t.id,t.display_name||t.username));
  const directory=adminStudents?node('section','card'):null;
  const classList=node('div','barida-class-roster-list');
  if(directory){
   directory.append(node('h3','','Sınıflar ve sporcular'),classList);
   panel.after(directory);
  }
  const coachNames=new Map(teachers.map(t=>[t.id,t.display_name||t.username]));

  function refreshClassDirectory(){
   if(!directory?.isConnected)return;
   const opened=new Set([...classList.querySelectorAll('details[open]')].map(card=>card.dataset.classKey));
   const classes=new Map();
   for(const st of adminStudents){
    for(const [coachId,name] of assignments.get(st.id)||[]){
     const key=JSON.stringify([coachId,name]);
     if(!classes.has(key))classes.set(key,{key,name,coach:coachNames.get(coachId)||'Antrenör bilgisi yok',students:[]});
     classes.get(key).students.push(st);
    }
   }
   classList.replaceChildren();
   if(!classes.size)classList.append(node('p','muted','Henüz sporcu atanmış bir sınıf yok.'));
   const sorted=[...classes.values()].sort((a,b)=>a.name.localeCompare(b.name,'tr')||a.coach.localeCompare(b.coach,'tr'));
   for(const group of sorted){
    const card=node('details','panel barida-admin-student-card');
    card.dataset.classKey=group.key;
    card.open=opened.has(group.key);
    const title=node('summary','barida-admin-student-summary');
    const identity=node('span','barida-admin-student-person');
    identity.append(node('strong','',group.name),node('small','',group.coach));
    title.append(identity,node('span','',group.students.length+' sporcu'),node('span','','⌄'));
    const members=node('ul','barida-admin-student-body');
    for(const st of group.students.sort((a,b)=>(a.name||a.username||'').localeCompare(b.name||b.username||'','tr'))){
     members.append(node('li','',(st.name||st.username)+(st.active===false?' · Pasif':'')));
    }
    card.append(title,members);
    classList.append(card);
   }
  }

  const save=button('Sınıfa kaydet',null,'btn');
  save.type='submit';

  function syncFields(){
   const creating=group.value===newClassValue;
   newGroupField.hidden=!creating;
   newGroup.disabled=!creating;
   newGroup.required=creating;
   save.disabled=!student.value||!coach.value||!group.value;
  }
  function showClasses(){
   const names=new Set();
   for(const links of assignments.values()){
    const name=links.get(coach.value);
    if(name)names.add(name);
   }
   group.replaceChildren(option('','Sınıf seçin'));
   for(const name of [...names].sort((a,b)=>a.localeCompare(b,'tr'))){
    group.append(option('class:'+name,name));
   }
   group.append(option(newClassValue,'Yeni sınıf oluştur'));
   const current=assignments.get(student.value)?.get(coach.value);
   group.value=names.has(current)?'class:'+current:'';
   group.disabled=!coach.value;
   newGroup.value='';
   syncFields();
  }
  function selectStudent(){
   const links=assignments.get(student.value);
   if(!links?.has(coach.value)){
    const assignedCoach=[...(links?.keys()||[])].find(id=>coachIds.has(id));
    if(assignedCoach)coach.value=assignedCoach;
   }
   feedback.textContent='';
   showClasses();
  }
  form.append(field('Sporcu',student),field('Antrenör',coach),field('Sınıf',group),newGroupField,save);
  student.onchange=selectStudent;
  coach.onchange=()=>{feedback.textContent='';showClasses()};
  group.onchange=()=>{feedback.textContent='';syncFields()};
  form.onsubmit=async e=>{
   e.preventDefault();
   if(save.disabled)return;
   const p_student=student.value,p_teacher=coach.value;
   const p_class=group.value===newClassValue?newGroup.value.trim():group.value.slice('class:'.length);
   if(!p_class){feedback.textContent='Sınıf adını girin.';return}
   for(const control of [student,coach,group,newGroup,save])control.disabled=true;
   try{
    const {error}=await authClient.rpc('barida_class_assign',{p_student,p_teacher,p_class});
    if(error)throw error;
    if(!panel.isConnected)return;
    assignments.get(p_student).set(p_teacher,p_class);
    showClasses();
    refreshClassDirectory();
    feedback.textContent='✓ '+p_class+' sınıfına kaydedildi.';
   }catch(e){
    if(panel.isConnected)feedback.textContent=e.message;
   }finally{
    student.disabled=false;
    coach.disabled=false;
    group.disabled=!coach.value;
    syncFields();
   }
  };
  panel.append(form,feedback);
  selectStudent();
  refreshClassDirectory();
  return refreshClassDirectory;
 }catch(e){panel.append(node('p','auth-error',e.message))}
}

const studentDeletions=new Set();
async function deleteStudentAccount(st){
 if(!realUser||!['teacher','admin'].includes(realProfile?.role))throw Error('Antrenör veya yönetici oturumu gerekli');
 if(studentDeletions.has(st.id))return false;
 if(!confirm(st.name+' adlı sporcunun hesabını ve kayıtlarını kalıcı olarak silmek istiyor musunuz? Bu işlem geri alınamaz.'))return false;
 if(prompt('Silme işlemini onaylamak için SİL yazın:')!=='SİL')return false;
 const owner=realUser.id,generation=sessionGeneration;studentDeletions.add(st.id);
 try{
  let {data:{session}}=await authClient.auth.getSession();if(!session||session.user.id!==owner)throw Error('Oturum bulunamadı');
  for(let attempt=0;attempt<2;attempt++){
   const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-delete-student',{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG','authorization':'Bearer '+session.access_token},body:JSON.stringify({student_id:st.id})});
   const result=await response.json();
   if(response.status===401&&attempt===0){if(realUser?.id!==owner||sessionGeneration!==generation)return false;session=await refreshClubSession();continue}
   if(!response.ok||!result.ok)throw Error(result.error||result.message||'Sporcu silinemedi');
   if(realUser?.id!==owner||sessionGeneration!==generation)return false;
   realRoster=realRoster.filter(x=>x.id!==st.id);if(store.students)delete store.students[st.id];paymentBadgeCache.at=0;return true;
  }
  throw Error('Oturumunuz sona erdi. Lütfen yeniden giriş yapın.');
 }finally{studentDeletions.delete(st.id)}
}

async function adminStudents(){
 const view=$('view');view.replaceChildren(node('h2','','👥 Sporcu Yönetimi'),
  node('p','muted','Hesap Aktif/Pasif durumu, ödeme planı durumundan bağımsızdır. Pasif sporcular antrenör listelerinden ve ödev ekranından kaldırılır; ödev ve ödeme geçmişi korunur. Pasif sporcu giriş yaptığında yalnızca durum bilgilendirmesini görür.'));
 if(!realUser||realProfile?.role!=='admin'){view.append(node('p','auth-error','Yalnızca yöneticiler görüntüleyebilir.'));return}
 const status=node('p','muted','Sporcu hesapları yükleniyor…');view.append(status);
 try{
  const students=await studentRPC('list');
  if(section!=='admin-students'||!status.isConnected)return;
  let refreshClassDirectory;
  clubClassPanel(view,students).then(refresh=>{refreshClassDirectory=refresh});
  const controls=node('div','barida-admin-student-controls');
  const search=node('input');search.type='search';search.placeholder='🔎 Sporcu adı veya kullanıcı adı';
  search.setAttribute('aria-label','Sporcu ara');
  const filter=node('select');filter.setAttribute('aria-label','Sporcu hesap durumu');
  for(const [value,label] of [['all','Tüm sporcular'],['active','Aktif sporcular'],['passive','Pasif sporcular']]){
    const opt=node('option','',label);opt.value=value;filter.append(opt)
  }
  controls.append(search,filter);view.append(controls);
  const list=node('div','barida-admin-student-list');view.append(list);
  const draw=()=>{
    refreshClassDirectory?.();
    const activeCount=students.filter(st=>st.active!==false).length;
    const needle=search.value.trim().toLocaleLowerCase('tr');
    const shown=students.filter(st=>{
      if(filter.value==='active'&&st.active===false)return false;
      if(filter.value==='passive'&&st.active!==false)return false;
      return (String(st.name||'')+' '+String(st.username||'')).toLocaleLowerCase('tr').includes(needle);
    });
    status.textContent='👥 '+students.length+' sporcu · ✓ '+activeCount+' aktif · ⏸ '+(students.length-activeCount)+' pasif · '+shown.length+' görüntüleniyor';
    list.replaceChildren();
    if(!shown.length){list.append(node('p','muted','Seçilen filtreye uygun sporcu bulunamadı.'));return}
    for(const st of shown){
      const card=node('details','panel barida-admin-student-card');
      const summary=node('summary','barida-admin-student-summary');
      const info=node('span','barida-admin-student-person');
      info.append(node('strong','',st.name||st.username),node('small','', '@'+(st.username||'')+' · '+(st.createdAt?new Date(st.createdAt).toLocaleDateString('tr-TR'):'Kayıt tarihi yok')));
      const flag=node('span','barida-admin-student-flag '+(st.active!==false?'is-active':'is-passive'),st.active!==false?'● Aktif':'● Pasif');
      summary.append(info,flag,node('span','','⌄'));card.append(summary);
      const body=node('div','barida-admin-student-body');
      body.append(node('p','','📞 '+(st.phone||'Telefon belirtilmemiş')),
       node('p','muted','♛ Antrenör: '+((st.teachers||[]).map(t=>t.name).join(', ')||'Atanmamış')),
       node('p','muted','💳 Ödeme planı: '+(st.paymentPlanActive===null||st.paymentPlanActive===undefined?'Tanımlanmamış':st.paymentPlanActive?'Aktif plan':'Pasif plan')));
      const toggle=button(st.active!==false?'⏸ Sporcuyu pasife al':'✓ Sporcuyu aktife al',async()=>{
        const newState=st.active===false;
        if(!confirm(st.name+' sporcusunun hesabı '+(newState?'aktif':'pasif')+' yapılsın mı?'))return;
        toggle.disabled=true;
        try{
          await studentRPC('set_status',{studentId:st.id,active:newState});
          st.active=newState;
          draw()
        }catch(e){toggle.disabled=false;alert('Hesap durumu değiştirilemedi: '+e.message)}
      },'btn small '+(st.active!==false?'':'gold'));
      const remove=button('🗑 Sporcu kaydını sil',async()=>{remove.disabled=true;try{if(await deleteStudentAccount(st)){const index=students.findIndex(x=>x.id===st.id);if(index>=0)students.splice(index,1);if(card.isConnected)draw()}}catch(e){alert('Sporcu silinemedi: '+e.message)}finally{remove.disabled=false}},'btn small danger');
      body.append(toggle,remove);
      const editButton=button('✎ Bilgileri düzenle',()=>{
        const existing=body.querySelector('.barida-admin-student-edit');
        if(existing){existing.remove();return}
        const form=node('form','barida-admin-student-edit');
        const addInput=(label,value,type='text')=>{
          const wrap=node('label','',label),input=node('input');input.type=type;input.value=value||'';
          wrap.append(input);form.append(wrap);return input;
        };
        const name=addInput('Ad soyad',st.name);name.required=true;
        const username=addInput('Kullanıcı adı',st.username);username.required=true;
        const phone=addInput('Telefon (+90...)',st.phone,'tel');
        const submit=button('💾 Kaydet',()=>{},'btn gold');submit.type='submit';
        form.append(submit,button('Vazgeç',()=>form.remove(),'btn small'));
        form.onsubmit=async event=>{
          event.preventDefault();submit.disabled=true;
          try{
            await studentRPC('update_profile',{studentId:st.id,name:name.value.trim(),username:username.value.trim(),phone:phone.value.trim()});
            st.name=name.value.trim();st.username=username.value.trim();st.phone=phone.value.trim();
            draw()
          }catch(e){submit.disabled=false;alert('Sporcu bilgileri kaydedilemedi: '+e.message)}
        };
        body.append(form)
      },'btn small');body.append(editButton);
      const schedule=node('section','barida-admin-student-schedule');
      schedule.append(node('h4','','📅 Haftalık antrenman günleri'));
      const days=schedulePicker(Array.isArray(st.weekdays)?st.weekdays:[]);
      schedule.append(days);
      const saveDays=button('💾 Günleri kaydet',async()=>{
        saveDays.disabled=true;
        try{
          const picked=pickedSchedule(days);
          await studentRPC('schedule',{studentId:st.id,weekdays:picked});
          st.weekdays=picked;saveDays.textContent='✓ Kaydedildi';
        }catch(e){alert('Haftalık antrenman günleri kaydedilemedi: '+e.message)}
        finally{saveDays.disabled=false}
      },'btn small');schedule.append(saveDays);body.append(schedule);
      body.append(button('💳 Ödemeler bölümünde görüntüle',()=>showSection('admin-payments'),'btn small'));
      card.append(body);list.append(card)
    }
  };
  search.oninput=draw;filter.onchange=draw;draw()
 }catch(e){status.textContent='Sporcu listesi alınamadı: '+e.message}
}

function registrationStatus(el,message,state='pending'){
 el.classList.add('registration-status');el.dataset.state=state;el.textContent=message;el.setAttribute('role',state==='error'?'alert':'status');el.setAttribute('aria-live',state==='error'?'assertive':'polite');
 if(state==='error'){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({behavior:'smooth',block:'center'})}
}
// A revoked session can still have an unexpired JWT; validate restored sessions with Auth.
let clubSessionRefresh=null;
// A network failure is not a revoked session. Keep the refresh token for a later retry.
function clubSessionRevoked(error){return ['session_not_found','session_expired','refresh_token_not_found','refresh_token_already_used','user_not_found','user_banned'].includes(error?.code)||error?.name==='AuthSessionMissingError'}
function clubSessionUnavailable(){return Error('Oturum doğrulama servisine şu anda ulaşılamıyor. Bağlantı sağlandığında yeniden denenecek.');}
async function refreshClubSession(){
 if(!clubSessionRefresh)clubSessionRefresh=authClient.auth.refreshSession().finally(()=>{clubSessionRefresh=null});
 const {data,error}=await clubSessionRefresh;
 if(error||!data?.session){if(error&&!clubSessionRevoked(error))throw clubSessionUnavailable();await expireClubSession();throw Error('Oturumunuz sona erdi. Lütfen yeniden giriş yapın.')}
 return data.session;
}
async function expireClubSession(){
 sessionGeneration++;progressSaveQueue=Promise.resolve();
 window.BaridaNotificationFiles?.reset();
 window.BaridaResultSync?.disconnect();
 window.BaridaSiteTime?.disconnect();
 await authClient.auth.signOut({scope:'local'});
 realUser=null;realProfile=null;role='';studentAccountActive=true;
 $('caAdminBellWrap')?.remove();$('caAdminBellPanel')?.remove();notificationCache=[];notificationTimer=0;notificationAccount='';
 $('createStudentOpen').hidden=true;$('app').hidden=true;$('entry').hidden=false;renderEntry();
 authStatus('Oturumunuz sona erdi. Devam etmek için yeniden giriş yapın.',true);
}
async function adminTeacherAction(payload){
 let {data:{session},error:sessionError}=await authClient.auth.getSession();if(sessionError&&!clubSessionRevoked(sessionError))throw clubSessionUnavailable();if(!session){await expireClubSession();throw Error('Yönetici oturumu gerekli')}
 for(let attempt=0;attempt<2;attempt++){
  const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-admin-teachers',{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG','authorization':'Bearer '+session.access_token},body:JSON.stringify(payload)});
  const data=await response.json();
  if(response.status===401){if(attempt===0){session=await refreshClubSession();continue}await expireClubSession();throw Error('Oturumunuz sona erdi. Lütfen yeniden giriş yapın.')}
  if(!response.ok)throw Error(data.error||'İşlem başarısız');return data;
 }
}
async function adminAccountAction(payload){
 const owner=realUser?.id,generation=sessionGeneration;
 if(!owner||realProfile?.role!=='admin')throw Error('Yönetici oturumu gerekli.');
 const current=()=>realUser?.id===owner&&sessionGeneration===generation&&realProfile?.role==='admin';
 let {data:{session}}=await authClient.auth.getSession();
 if(!current()||!session||session.user.id!==owner)throw Error('Oturum değişti. Yeniden giriş yapın.');
 for(let attempt=0;attempt<2;attempt++){
  const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-admin-accounts',{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG','authorization':'Bearer '+session.access_token},body:JSON.stringify(payload)});
  const result=await response.json();if(!current())throw Error('Oturum değişti.');
  if(response.status===401){if(!attempt){session=await refreshClubSession();if(!current()||session.user.id!==owner)throw Error('Oturum değişti.');continue}await expireClubSession();throw Error('Oturum sona erdi. Yeniden giriş yapın.')}
  if(!response.ok)throw Error(result.error||'İşlem tamamlanamadı.');
  if(payload.action==='reset'&&payload.id===owner&&result.sign_out){
   const username=realProfile.username;
   void window.BaridaLoginMemory?.clear().catch(()=>{});
   await expireClubSession();
   $('authAdminTab')?.click();
   $('authEmail').value=username;
   $('authPassword').value='';
   $('authRemember').checked=false;
   authStatus('Şifreniz güncellendi. Yeni şifrenizle giriş yapın.');
   $('authPassword').focus({preventScroll:true});
  }
  return result;
 }
}
function clubChoiceButtons(select,container,label){
 container.replaceChildren();container.classList.add('club-choice-buttons');container.setAttribute('role','group');container.setAttribute('aria-label',label);
 for(const option of select.options){const btn=button(option.textContent,()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync()},'btn club-choice');btn.type='button';btn.dataset.value=option.value;btn.disabled=option.disabled;container.append(btn)}
 function sync(){for(const btn of container.querySelectorAll('button')){const selected=btn.dataset.value===select.value;btn.setAttribute('aria-pressed',String(selected));btn.classList.toggle('selected',selected)}}
 select.addEventListener('change',sync);select.form?.addEventListener('reset',()=>setTimeout(sync,0));sync();
}
function teacherForm(teacher=null){
 const form=document.createElement('form');form.className='ca-teacher-form';
 const editing=!!teacher;
 form.innerHTML='<div class="ca-teacher-head"><div>♟ BARIDA SATRANÇ KULÜBÜ · YÖNETİM</div><h3>♛ '+(editing?'Antrenör bilgilerini düzenle':'Yeni antrenör kaydı')+'</h3><p>Antrenör hesabı, iletişim ve mesleki bilgileri</p></div><div class="ca-teacher-body"><div class="ca-teacher-step">01 · Kimlik ve iletişim</div><label>Adı soyadı<input name="display_name" required autocomplete="name"></label><label>Telefon numarası<input name="phone" type="tel" placeholder="+905551234567"></label><label>E-posta (iletişim)<input name="email_contact" type="email" placeholder="ogretmen@ornek.com"></label><label>İşe başlama tarihi<input name="start_date" type="date"></label><label class="ca-teacher-wide">Adres<textarea name="home_address" maxlength="500" placeholder="İl, ilçe, mahalle, açık adres"></textarea></label><div class="ca-teacher-step">02 · Mesleki bilgiler</div><label>Uzmanlık alanı<input name="specialization" maxlength="160" placeholder="Satranç antrenörlüğü, başlangıç, ileri seviye"></label><label>Deneyim (yıl)<input name="experience_years" type="number" min="0" max="70" placeholder="0"></label><label>FIDE kimlik numarası (varsa)<input name="fide_id" maxlength="60"></label><label>Çalışma biçimi<select name="employment_type"><option value="">Belirtilmedi</option><option value="full_time">Tam zamanlı</option><option value="part_time">Yarı zamanlı</option><option value="contract">Sözleşmeli</option><option value="freelance">Serbest</option></select></label><label class="ca-teacher-wide">Yönetici notları<textarea name="notes" maxlength="1000" placeholder="Antrenman belgeleri, görevler, çalışma günleri veya görüşme notları"></textarea></label><div class="ca-teacher-step">03 · Hesap ve giriş güvenliği</div><label>Kullanıcı adı<input name="username" '+(editing?'required':'')+' autocomplete="off"></label><label>'+(editing?'Yeni şifre (değişmeyecekse boş bırakın)':'İlk giriş şifresi')+'<input name="password" type="password" autocomplete="new-password"></label></div><div class="ca-teacher-foot"><button type="submit" class="btn gold">'+(editing?'Değişiklikleri kaydet':'Antrenör hesabı oluştur')+'</button></div>';
 if(teacher){for(const input of form.querySelectorAll('[name]')){if(input.name==='password')continue;input.value=teacher[input.name]??''}}
 return form;
}
async function adminTeachers(){
 const view=$('view');view.replaceChildren();
 if(realProfile?.role!=='admin'){view.append(node('p','','Yalnızca yönetici erişebilir.'));return}
 view.append(node('h2','','♛ Antrenör Kaydı'),node('p','muted','Yalnızca antrenörün adını girmeniz yeterli. Kullanıcı adı ve şifreyi boş bırakırsanız sistem oluşturur. Şifreyi daha sonra Antrenörler listesinden belirleyebilirsiniz.'));
 const status=node('p','registration-status','');status.id='teacherCreateMessage';view.append(status);
 const form=teacherForm();
 form.onsubmit=async event=>{event.preventDefault();const submit=form.querySelector('[type="submit"]');submit.disabled=true;registrationStatus(status,'Antrenör hesabı oluşturuluyor…');try{await adminTeacherAction({action:'create',...Object.fromEntries(new FormData(form))});showSection('admin-teacher-list')}catch(e){registrationStatus(status,e.message||'Antrenör kaydı tamamlanamadı.','error');submit.disabled=false}};
 view.append(form);
}
async function adminTeacherList(){
 const view=$('view');view.replaceChildren();
 if(realProfile?.role!=='admin'){view.append(node('p','','Yalnızca yönetici erişebilir.'));return}
 view.append(node('h2','','♛ Antrenörler'),node('p','muted','Kayıtlı antrenörlerin bilgilerini açıp kapatabilir, güncelleyebilir, şifrelerini değiştirebilir veya hesaplarını silebilirsiniz. Mevcut şifreler görüntülenmez.'));
 const requestsPanel=node('section','card barida-teacher-reset-requests');requestsPanel.append(node('h3','','🔐 Şifre yenileme talepleri'),node('p','muted','Antrenörün kaydını açarak yeni şifresini belirleyin. Talep, şifre başarıyla değiştirildiğinde otomatik kapanır.'));view.append(requestsPanel);
 let pendingResets=[];
 try{
  const {data:requests,error:reqError}=await authClient.rpc('academy_admin_teacher_password_requests');
  if(reqError)throw reqError;
  pendingResets=requests||[];
  if(!pendingResets.length)requestsPanel.append(node('p','muted','Bekleyen şifre sıfırlama talebi yok.'));
  for(const request of pendingResets){
   const line=node('div','barida-reset-request-line');
   line.append(node('strong','',request.teacher_name||'Antrenör'),node('span','',new Date(request.created_at).toLocaleString('tr-TR')));
   const open=button('🔑 Şifreyi değiştir',()=>{
    const record=view.querySelector('[data-teacher-id="'+request.teacher_id+'"]');
    if(!record){alert('Antrenör kaydı bulunamadı.');return}
    record.open=true;
    record.scrollIntoView({behavior:'smooth',block:'center'});
    record.querySelector('input[name="password"]')?.focus();
   },'btn small');
   line.append(open);requestsPanel.append(line);
  }
 }catch(err){requestsPanel.append(node('p','auth-error','Talepler yüklenemedi: '+err.message))}
 const status=node('p','muted','Antrenörler yükleniyor...');view.append(status);
 try{
 const {teachers}=await adminTeacherAction({action:'list'});if(section!=='admin-teacher-list')return;
 status.textContent=teachers.length?teachers.length+' antrenör kayıtlı.':'Henüz antrenör hesabı bulunmuyor.';
 for(const teacher of teachers){
  const details=document.createElement('details');details.className='card ca-teacher-record';
  details.dataset.teacherId=teacher.id;const summary=document.createElement('summary');summary.textContent='♛ '+(teacher.display_name||teacher.username)+' · @'+teacher.username;details.append(summary);
  const edit=teacherForm(teacher);edit.classList.add('ca-teacher-edit');
  edit.onsubmit=async event=>{event.preventDefault();const submit=edit.querySelector('[type="submit"]');submit.disabled=true;status.textContent='Değişiklikler kaydediliyor...';try{const values=Object.fromEntries(new FormData(edit));await adminTeacherAction({action:'update',id:teacher.id,...values});if(values.password?.trim()){for(const req of pendingResets.filter(r=>r.teacher_id===teacher.id)){const {error}=await authClient.rpc('academy_admin_resolve_teacher_password_request',{p_request:req.id});if(error)console.warn('Şifre yenileme talebi kapatılamadı:',error.message)}}adminTeacherList()}catch(e){status.textContent=e.message;submit.disabled=false}};
  const del=button('Antrenör hesabını sil',async()=>{if(!confirm((teacher.display_name||teacher.username)+' antrenör hesabını kalıcı olarak silmek istiyor musunuz? Bu işlem geri alınamaz.'))return;del.disabled=true;status.textContent='Hesap siliniyor...';try{await adminTeacherAction({action:'delete',id:teacher.id});adminTeacherList()}catch(e){status.textContent=e.message;del.disabled=false}},'btn danger');
  details.append(edit,del);view.append(details);
 }
 }catch(e){status.textContent=e.message}
}
const BARIDA_RATING_DEFAULTS=[['#fffff0',0],['#faff00',1000],['#39ff14',2000],['#38b6ff',3000],['#bc66ff',4000],['#ff4fd8',5000],['#ff921f',6000],['#ff4141',7000],['#ffffff',8000]].map(([color,min],i)=>({min,color,animated:i===8}));
let baridaRatingTiers=BARIDA_RATING_DEFAULTS.map(t=>({...t}));
function validRatingTiers(value){return Array.isArray(value)&&value.length===9&&value.every((t,i)=>Number.isSafeInteger(t.min)&&t.min>=0&&t.min<=1000000&&(!i?t.min===0:t.min>value[i-1].min)&&/^#[0-9a-f]{6}$/i.test(t.color)&&typeof t.animated==='boolean')}
function baridaRatingTier(points){let result=1;baridaRatingTiers.forEach((t,i)=>{if(Number(points)>=t.min)result=i+1});return result}
function baridaRatingName(row){return row.student_name||'Sporcu'}
function baridaRatingVisual(el,tier){const conf=baridaRatingTiers[tier-1]||baridaRatingTiers[0];el.classList.add('br-tier-'+tier,'br-tier-current',tier===1?'br-tier-plain':'br-neon');el.style.setProperty('--rating-neon',conf.color);if(tier!==1&&(tier===9||conf.animated))el.classList.add('br-rainbow')}
function baridaTierLegend(view){const note=node('p','barida-tier-note');note.setAttribute('aria-label','Rating kademeleri');note.append(node('strong','','Kademeler: '));baridaRatingTiers.forEach((t,i)=>{if(i)note.append(document.createTextNode(' · '));const text=node('span','',(i+1)+'. Kademe '+t.min.toLocaleString('tr-TR')+(i<8?'–'+(baridaRatingTiers[i+1].min-1).toLocaleString('tr-TR'):'+'));note.append(text)});view.append(note)}
function baridaTierEditor(view){const panel=node('section','card barida-tier-editor');panel.append(node('h3','','Kademe Ayarları'),node('p','muted','Alt puan sınırlarını, renkleri ve neon animasyonunu kulübün tamamı için düzenleyin. Sporcuların mevcut puanları korunur.'));const form=node('form'),rows=node('div','barida-tier-edit-grid'),inputs=[];baridaRatingTiers.forEach((t,i)=>{const row=node('div','barida-tier-edit-row');const name=node('strong','',(i+1)+'. Kademe');const minimum=node('input');minimum.type='number';minimum.min='0';minimum.max='1000000';minimum.step='1';minimum.required=true;minimum.value=String(t.min);minimum.readOnly=i===0;minimum.setAttribute('aria-label',(i+1)+'. Kademe alt puan sınırı');const color=node('input');color.type='color';color.value=t.color;color.setAttribute('aria-label',(i+1)+'. Kademe rengi');const label=node('label','barida-animation-choice');const animated=node('input');animated.type='checkbox';animated.checked=i===0?false:i===8?true:t.animated;animated.disabled=i===0||i===8;label.append(animated,node('span','','Rengarenk animasyon'));row.append(name,minimum,color,label);rows.append(row);inputs.push({minimum,color,animated})});const save=button('Kademe ayarlarını kaydet',()=>{},'btn gold');save.type='submit';const status=node('p','muted');status.setAttribute('role','status');form.append(rows,save,status);form.onsubmit=async e=>{e.preventDefault();const value=inputs.map(t=>({min:Number(t.minimum.value),color:t.color.value,animated:t.animated.checked}));if(!validRatingTiers(value)){status.textContent='Puan eşikleri 0’dan başlamalı ve her kademede artmalıdır.';return}save.disabled=true;try{const {error}=await authClient.rpc('barida_rating_save_tiers',{p_tiers:value});if(error)throw error;await baridaRatingPage(true);const notice=node('p','barida-reset-success','✓ Kademe ayarları kulübün tamamı için kaydedildi.');$('view').prepend(notice)}catch(err){status.textContent=err.message;save.disabled=false}};panel.append(form);view.append(panel)}
function clubQuestionHistory(view,roster){
 const wrap=node('details','card'),title=node('summary','','Sporcu soru geçmişi'),pick=node('select'),list=node('div');pick.setAttribute('aria-label','Soru geçmişi sporcusu');for(const st of roster){const o=node('option','',st.name);o.value=st.id;pick.append(o)}const load=async()=>{list.replaceChildren(node('p','muted','Yükleniyor…'));const {data:rows,error}=await authClient.rpc('barida_question_history',{p_student:pick.value});if(!wrap.isConnected)return;list.replaceChildren();if(error){list.append(node('p','auth-error',error.message));return}for(const row of rows||[])list.append(node('p','',new Date(row.at).toLocaleString('tr-TR')+' · '+(row.success?'✓ Doğru':'✕ Yanlış')+' · '+(row.source==='assignment'?'Ödev':'Bulmaca')+' · '+row.item));if(!rows?.length)list.append(node('p','muted','Henüz soru sonucu yok.'))};pick.onchange=load;wrap.ontoggle=()=>{if(wrap.open&&pick.value)load()};wrap.append(title,pick,list);view.append(wrap);
}
function baridaRatingBoard(view,rows){const board=node('section','card barida-rating-board');board.append(node('h3','','🏆 Barida Satranç Kulübü Rating Sıralaması'));const sorted=[...rows].sort((a,b)=>Number(b.points||0)-Number(a.points||0)||baridaRatingName(a).localeCompare(baridaRatingName(b),'tr'));sorted.forEach((r,i)=>{const pts=Math.max(0,Number(r.points||0)),tier=baridaRatingTier(pts);const line=node('div','barida-rating-line');const place=node('strong','',String(i+1)+'.');const name=node('span','barida-rating-name',baridaRatingName(r));baridaRatingVisual(name,tier);const score=node('strong','barida-rating-score',pts.toLocaleString('tr-TR'));baridaRatingVisual(score,tier);line.append(place,name,score);board.append(line)});if(!rows.length)board.append(node('p','muted','Henüz sporcu bulunmuyor.'));view.append(board)}
function baridaChampions(view,champions){const wrap=node('section','barida-champions');wrap.append(node('h2','','🏆 Ayın Şampiyonları'));const podium=node('div','barida-podium');for(const position of [2,1,3]){const champion=(champions||[]).find(x=>Number(x.position)===position);const card=node('div','barida-podium-place barida-podium-'+position);const medal=node('div','barida-podium-medal');medal.setAttribute('aria-label',position+'. sıra madalyası');const ribbon=node('div','barida-medal-ribbon');const medallion=node('div','barida-medallion',String(position));medal.append(ribbon,medallion);const student=node('strong','barida-champion-name barida-champion-name-'+position,champion?.student_name||'Henüz belirlenmedi');card.append(medal,student,node('span','',champion?Number(champion.points).toLocaleString('tr-TR')+' puan':''));podium.append(card)}wrap.append(podium);view.append(wrap)}
async function baridaRatingPage(adminMode=false){const owner=realUser?.id,generation=sessionGeneration;const view=$('view');view.replaceChildren();if(!realUser||!authClient){view.append(node('p','muted','Rating bilgileri için giriş yapın.'));return}if(adminMode&&realProfile?.role!=='admin'){view.append(node('p','auth-error','Yönetici yetkisi gerekli.'));return}const status=node('p','muted','Rating bilgileri yükleniyor...');view.append(status);try{const [dashResult,rankResult,tierResult]=await Promise.all([authClient.rpc('barida_rating_dashboard'),authClient.rpc('barida_rating_leaderboard'),authClient.rpc('barida_rating_tiers')]);if(tierResult.error)throw tierResult.error;if(validRatingTiers(tierResult.data))baridaRatingTiers=tierResult.data;if(dashResult.error)throw dashResult.error;if(rankResult.error)throw rankResult.error;const dashboard=dashResult.data,rows=rankResult.data;if(realUser?.id!==owner||sessionGeneration!==generation||section!==(adminMode?'admin-rating':'progress'))return;status.remove();const all=rows||[];const mine=all.find(r=>r.student_id===realUser.id);const champions=dashboard?.champions?.length?dashboard.champions:all.slice(0,3).map((r,i)=>({...r,position:i+1,provisional:true}));if(!adminMode){baridaChampions(view,champions);progress({points:Number(mine?.points||0),rank:mine?.rank||all.findIndex(r=>r.student_id===realUser.id)+1,solved:Number(dashboard?.solved||0),correct:Number(dashboard?.correct||0),assignments:Number(dashboard?.assignments_total||0),done:Number(dashboard?.assignments_done||0)});}else{view.append(node('h2','','🏆 Rating Yönetimi'));baridaChampions(view,champions);}baridaRatingBoard(view,all);if(adminMode){baridaTierLegend(view);baridaTierEditor(view);}if(adminMode){const panel=node('section','card');panel.append(node('h3','','⚙️ Sporcu Rating Düzenleme'));const form=node('form','ca-teacher-form');const pick=node('select');pick.required=true;for(const r of all){const option=node('option','',baridaRatingName(r)+' · '+r.points+' puan');option.value=r.student_id;pick.append(option)}const amount=node('input');amount.type='number';amount.min='1';amount.max='1000000';amount.required=true;amount.placeholder='Puan miktarı';const reason=node('input');reason.type='text';reason.minLength=3;reason.required=true;reason.placeholder='İşlem gerekçesi';const mode=node('select');for(const [value,label] of [['add','Puan ekle'],['subtract','Puan düşür'],['set','Puanı belirle']]){const opt=node('option','',label);opt.value=value;mode.append(opt)}const submit=button('💾 Ratingi güncelle',()=>{},'btn gold');submit.type='submit';form.append(pick,mode,amount,reason,submit);form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{const selected=all.find(r=>r.student_id===pick.value);const value=Number(amount.value);if(!Number.isSafeInteger(value)||value<1||value>1000000)throw Error('Geçersiz puan');const delta=mode.value==='add'?value:mode.value==='subtract'?-value:value-Number(selected?.points||0);if(delta===0)throw Error('Puan zaten bu değerde');const {error}=await authClient.rpc('barida_rating_adjust',{p_student:pick.value,p_delta:delta,p_reason:reason.value.trim()});if(error)throw error;baridaRatingPage(true)}catch(err){alert(err.message);submit.disabled=false}};panel.append(form);view.append(panel);const reset=button('🔄 Kulüp sıralamasını sıfırla',()=>{const overlay=node('div','barida-reset-overlay');overlay.setAttribute('role','presentation');const dialog=node('section','barida-reset-dialog');dialog.setAttribute('role','alertdialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','baridaResetTitle');dialog.append(node('div','barida-reset-icon','🏆'));const heading=node('h2','','Kulüp sıralaması sıfırlansın mı?');heading.id='baridaResetTitle';dialog.append(heading,node('p','','Tüm sporcuların mevcut rating puanları 0 olacak. İlk üç sporcu Ayın Şampiyonları bölümüne kaydedilecek. Çözülen sorular ve ödev geçmişi silinmeyecek.'));const feedback=node('p','barida-reset-feedback','');const actions=node('div','barida-reset-actions');const cancel=button('Vazgeç',()=>overlay.remove(),'btn');const approve=button('Evet, puanları sıfırla',async()=>{approve.disabled=true;cancel.disabled=true;feedback.textContent='Puanlar sıfırlanıyor, lütfen bekleyin...';try{const {data:result,error}=await authClient.rpc('barida_rating_admin_reset');if(error)throw error;if(Number(result?.after)!==0)throw Error('Sıfırlama doğrulanamadı.');overlay.remove();await baridaRatingPage(true);const notice=node('p','barida-reset-success','✓ Kulüp rating puanları sıfırlandı. Şampiyonlar kaydedildi.');$('view')?.prepend(notice)}catch(err){feedback.textContent='İşlem tamamlanamadı: '+(err?.message||'Bilinmeyen hata');approve.disabled=false;cancel.disabled=false}},'btn danger');actions.append(cancel,approve);dialog.append(feedback,actions);overlay.append(dialog);document.body.append(overlay);cancel.focus();overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove()});overlay.addEventListener('keydown',e=>{if(e.key==='Escape'&&!approve.disabled)overlay.remove();if(e.key==='Tab'){const target=document.activeElement;if(e.shiftKey&&target===cancel){e.preventDefault();approve.focus()}else if(!e.shiftKey&&target===approve){e.preventDefault();cancel.focus()}}})},'btn danger');view.append(reset);const champions=node('section','card');champions.append(node('h3','','🥇 Ayın İlk Üçünü Düzenle'));const edit=node('form','ca-teacher-form');const position=node('select');for(const i of [1,2,3]){const opt=node('option','',i+'. sıra');opt.value=String(i);position.append(opt)}const student=node('select');const emptyChampion=node('option','','Bu sırayı temizle');emptyChampion.value='';student.append(emptyChampion);for(const r of all){const opt=node('option','',baridaRatingName(r));opt.value=r.student_id;student.append(opt)}const save=button('Şampiyonu kaydet',()=>{},'btn');save.type='submit';edit.append(position,student,save);edit.onsubmit=async e=>{e.preventDefault();save.disabled=true;try{const {error}=await authClient.rpc('barida_rating_set_champion',{p_position:Number(position.value),p_student:student.value||null});if(error)throw error;alert('Şampiyon güncellendi.');baridaRatingPage(true)}catch(err){alert(err.message);save.disabled=false}};champions.append(edit,node('p','muted','Bu ayın şampiyonlarını düzenleyebilir veya seçili sırayı temizleyebilirsin. Ay geçişinde sıralama otomatik kaydedilir.'));view.append(champions)}}catch(e){status.textContent='Rating bilgileri yüklenemedi: '+e.message}}

window.addEventListener('message',async e=>{
 const m=e.data,frame=[...document.querySelectorAll('#view iframe')].find(f=>f.contentWindow===e.source);
 if(e.origin!==location.origin||!frame||!realUser||!authClient)return;
 if(m?.type==='barida-puzzle-context'){
 if(realProfile?.role!=='student'){e.source.postMessage({type:'barida-puzzle-rating',history:[],account:realUser.id,guest:true,difficulty:1100},location.origin);return}
 const [score,history]=await Promise.all([authClient.rpc('barida_puzzle_result'),authClient.rpc('barida_puzzle_history')]);if(frame.isConnected)e.source.postMessage({type:'barida-puzzle-rating',...score.data,user:realUser.id,history:history.data,error:score.error?.message||history.error?.message},location.origin);
 }
 if(m?.type==='barida-puzzle-claim'&&typeof m.request==='string'&&typeof m.item==='string'){
 const result=realProfile?.role==='student'?await authClient.rpc('barida_puzzle_claim',{p_puzzle:m.item}):{data:true};if(frame.isConnected)e.source.postMessage({type:'barida-puzzle-claim-ack',request:m.request,item:m.item,ok:result.data===true,error:result.error?.message,user:realUser.id},location.origin);
 }
 if(m?.type==='barida-coordinate-request'&&typeof m.request==='string'&&['start','finish','board'].includes(m.action)){
 const {data:value,error}=await authClient.rpc('barida_coordinates',{p_action:m.action,p_duration:m.duration||60,p_run:m.run||null,p_score:m.score??null});if(frame.isConnected)e.source.postMessage({type:'barida-coordinate-response',request:m.request,data:value,error:error?.message},location.origin);
 }
});

function logActivity(type,lesson){if(role!=='student')return;const d=studentData(activeStudent);d.activity.unshift({type,lesson,at:new Date().toISOString()});d.activity=d.activity.slice(0,1000)}
function downloadCSV(filename,rows){const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function teacherStudentsOverview(){
 const view=$('view');view.replaceChildren(node('h2','','🏆 Sporcu Başarı Sıralaması'),node('p','muted','Çalışma tamamlama, soru ve doğruluk sonuçlarına göre sporcularınız.'));
 try{
  await loadTeacherStudents();if(section!=='teacher-students')return;clubClassPanel(view);
  const sorted=[...realRoster].sort((a,b)=>(b.progress?.completed_lessons?.length||0)-(a.progress?.completed_lessons?.length||0)||(b.progress?.correct_answers||0)-(a.progress?.correct_answers||0));
  const table=node('div','report-table'),head=node('div','report-row report-head');
  ['Sıra','Sporcu','Çalışma','Soru','Doğru','Başarı'].forEach(x=>head.append(node('span','',x)));table.append(head);
  sorted.forEach((st,i)=>{const d=st.progress||{},row=node('div','report-row');[i+1,st.name,(d.completed_lessons?.length||0)+'/48',d.questions_answered||0,d.correct_answers||0,d.questions_answered?Math.round(100*(d.correct_answers||0)/d.questions_answered)+'%':'—'].forEach(v=>row.append(node('span','',String(v))));row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label',st.name+' için ödev oluştur');row.onclick=()=>{assignmentSelectedStudent=st.id;showSection('assignments')};row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();row.click()}};table.append(row)});
  view.append(table);clubQuestionHistory(view,sorted);if(!sorted.length)view.append(node('p','muted','Henüz atanmış sporcu bulunmuyor.'));
 }catch(e){view.append(node('p','auth-error','Sıralama yüklenemedi: '+e.message))}
}
async function renderRealClassReport(){
 const view=$('view');view.replaceChildren(node('h2','','📊 Sınıf Raporları'),node('p','muted','Gerçek sporcu hesaplarının kayıtlı antrenman ilerlemeleri.'));
 try{
  await loadTeacherStudents();if(section!=='teacher-overview')return;
  const students=realRoster,total=students.reduce((n,x)=>n+(x.progress?.completed_lessons?.length||0),0),questions=students.reduce((n,x)=>n+(x.progress?.questions_answered||0),0),correct=students.reduce((n,x)=>n+(x.progress?.correct_answers||0),0);
  const stats=node('div','stat-grid');[[students.length,'Sporcu'],[total,'Tamamlanan çalışma'],[questions,'Çözülen soru'],[correct,'Doğru cevap'],[questions?Math.round(100*correct/questions)+'%':'—','Sınıf başarı oranı']].forEach(([v,label])=>{const c=node('div','stat');c.append(node('strong','',String(v)),node('span','',label));stats.append(c)});view.append(stats);
  const table=node('div','report-table'),head=node('div','report-row report-head');['Sporcu','Çalışma','Soru','Doğru','Başarı','Kayıt'].forEach(x=>head.append(node('span','',x)));table.append(head);
  students.forEach(st=>{const d=st.progress||{},row=node('div','report-row');[st.name,(d.completed_lessons?.length||0)+'/48',d.questions_answered||0,d.correct_answers||0,d.questions_answered?Math.round(100*(d.correct_answers||0)/d.questions_answered)+'%':'—',st.createdAt?new Date(st.createdAt).toLocaleDateString('tr-TR'):'—'].forEach(v=>row.append(node('span','',String(v))));table.append(row)});view.append(table);
  view.append(button('⬇ CSV raporu indir',()=>downloadCSV('barida-sinif-raporu.csv',[['Sporcu','Çalışma','Soru','Doğru','Kayıt'],...students.map(st=>[st.name,st.progress?.completed_lessons?.length||0,st.progress?.questions_answered||0,st.progress?.correct_answers||0,st.createdAt||''])]),'btn gold'));
  view.append(node('p','muted','Ödevler ve soru sonuçları merkezi kayıtlardan gösterilir.'));
 }catch(e){view.append(node('p','auth-error','Sınıf raporu yüklenemedi: '+e.message))}
}
function teacherOverview(){if(realUser){renderRealClassReport();return}const view=$('view');view.append(node('h2','','📊 Sınıf analitiği'),node('p','muted','Üç örnek sporcuya ait aynı tarayıcıdaki verilerin özeti. Çevrim içi senkronizasyon yoktur.'));const records=roster.map(st=>({st,d:studentData(st.id)}));const cards=node('div','stat-grid');const sum=(fn)=>records.reduce((n,x)=>n+fn(x.d),0);[[records.length,'Sporcu'],[sum(d=>d.completed.length),'Tamamlanan çalışma'],[sum(d=>d.questions),'Soru denemesi'],[duration(sum(d=>d.seconds)),'Toplam çalışma'],[sum(d=>d.assignments.length),'Atanan ödev'],[sum(d=>d.assignments.filter(a=>d.completed.includes(a.lesson)).length),'Tamamlanan ödev']].forEach(([v,l])=>{const c=node('div','stat');c.append(node('strong','',String(v)),node('span','',l));cards.append(c)});view.append(cards);const table=node('div','report-table');const head=node('div','report-row report-head');['Sporcu','Çalışma','Soru','Başarı','Çalışma','Ödev'].forEach(x=>head.append(node('span','',x)));table.append(head);records.forEach(({st,d})=>{const row=node('div','report-row');[st.name,d.completed.length+'/48',d.questions,d.questions?Math.round(100*d.correct/d.questions)+'%':'—',duration(d.seconds),d.assignments.filter(a=>d.completed.includes(a.lesson)).length+'/'+d.assignments.length].forEach(v=>row.append(node('span','',String(v))));row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label',st.name+' dosyasını aç');row.onclick=()=>{teacherStudent=st.id;showSection('student-detail')};row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();row.click()}};table.append(row)});view.append(table);view.append(button('⬇ CSV raporu indir',()=>downloadCSV('chess-academy-class-report.csv',[['Sporcu','Kullanıcı','Çalışma','Soru','Doğru','Saniye','Ödev','Tamamlanan'],...records.map(({st,d})=>[st.name,st.user,d.completed.length,d.questions,d.correct,d.seconds,d.assignments.length,d.assignments.filter(a=>d.completed.includes(a.lesson)).length])]),'btn gold'));view.append(node('h3','','Antrenör için takip önerileri'));records.forEach(({st,d})=>{const completion=d.assignments.filter(a=>d.completed.includes(a.lesson)).length;const pending=d.assignments.length-completion;const advice=d.questions>=10&&d.correct/d.questions<.65?'Yanlış cevapları gözden geçirip temel taktik tekrarına yönlendirin.':pending>0?'Bekleyen '+pending+' ödevi birlikte gözden geçirin.':d.completed.length===0?'İlk çalışmayı ve başlangıç seviye çalışmasını atayın.':'Düzenli çalışma hedefi belirleyin.';view.append(node('p','muted',st.name+': '+advice))})}

const BARIDA_PETS=[['lion','🦁','Aslan'],['rabbit','🐰','Tavşan'],['squirrel','🐿️','Sincap'],['tiger','🐯','Kaplan'],['turtle','🐢','Kaplumbağa'],['panda','🐼','Panda'],['fox','🦊','Tilki'],['wolf','🐺','Kurt'],['deer','🦌','Geyik'],['dragon','🐉','Ejderha']];
async function petRpc(name,args={}){if(!realUser||!authClient)throw Error('Karakterler için gerçek sporcu hesabıyla giriş yapın.');const {data,error}=await authClient.rpc('academy_pet_'+name,args);if(error)throw error;return data}

if(!document.getElementById('barida-hero-pieces-style')){const css=document.createElement('style');css.id='barida-hero-pieces-style';css.textContent="\n/* Shared animated, dimensional chess pieces for all three role headers. */\n.barida-student-dashboard .bd-hero,.barida-staff-dashboard .sd-hero{position:relative;isolation:isolate;overflow:hidden;padding-right:clamp(145px,23vw,275px)!important;min-height:190px}\n.barida-hero-piece{position:absolute;right:clamp(18px,5vw,82px);top:50%;width:135px;height:175px;transform:translateY(-50%);perspective:650px;pointer-events:none;z-index:1;filter:drop-shadow(0 14px 11px #0d153b70)}\n.barida-piece-scene{position:absolute;inset:0;transform-style:preserve-3d;animation:barida-piece-turn 9s ease-in-out infinite,barida-piece-float 3.7s ease-in-out infinite alternate}\n.barida-piece-scene>div{position:absolute;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#5d658b 0%,#d4d9f0 17%,#fff 39%,#e2e9ff 57%,#737fa9 85%,#434d76 100%);box-shadow:inset -9px -3px 12px #29355a66,inset 6px 0 8px #fff8,0 2px 3px #202a4660}\n.barida-piece-base{bottom:3px;width:111px;height:23px;border-radius:50% 50% 34% 34%}\n.barida-piece-body{bottom:22px;width:80px;height:88px;clip-path:polygon(34% 0,66% 0,100% 100%,0 100%);border-radius:20px 20px 8px 8px}\n.barida-piece-neck{bottom:104px;width:65px;height:16px;border-radius:50%}\n.barida-piece-head{bottom:117px;width:66px;height:57px;border-radius:50%}\n.barida-piece-crown{display:none}\n.barida-piece-queen .barida-piece-head,.barida-piece-king .barida-piece-head{bottom:110px;height:38px;border-radius:16px 16px 8px 8px}\n.barida-piece-queen .barida-piece-crown,.barida-piece-king .barida-piece-crown{display:block;bottom:145px;width:84px;height:37px;clip-path:polygon(0 15%,22% 62%,34% 0,50% 62%,67% 0,78% 62%,100% 15%,91% 100%,9% 100%);border-radius:5px}\n.barida-piece-king .barida-piece-crown{bottom:145px;width:70px;height:38px;clip-path:polygon(35% 0,65% 0,65% 28%,95% 28%,95% 57%,65% 57%,65% 100%,35% 100%,35% 57%,5% 57%,5% 28%,35% 28%)}\n.barida-piece-king>div{background:linear-gradient(90deg,#6e4824,#e2b45d 20%,#fff4b9 42%,#c89037 70%,#6e4824)}\n.barida-piece-queen>div{background:linear-gradient(90deg,#62528a,#d4c4f5 22%,#fff 42%,#a99cdd 76%,#514578)}\n@keyframes barida-piece-turn{0%,100%{transform:rotateY(-18deg) rotateZ(-2deg)}50%{transform:rotateY(25deg) rotateZ(2deg)}}\n@keyframes barida-piece-float{from{translate:0 4px}to{translate:0 -8px}}\n@media(max-width:540px){.barida-student-dashboard .bd-hero,.barida-staff-dashboard .sd-hero{padding-right:105px!important}.barida-hero-piece{right:-10px;scale:.65;opacity:.78}.barida-student-dashboard .bd-hero h2,.barida-staff-dashboard .sd-hero h2{font-size:24px!important}}\n@media(prefers-reduced-motion:reduce){.barida-piece-scene{animation:none}}\n";document.head.append(css)}
if(!document.getElementById('barida-mascot-style')){const style=document.createElement('style');style.id='barida-mascot-style';style.textContent="\n.barida-student-dashboard .bd-hero{background:linear-gradient(115deg,#0752b3 0%,#398bdf 62%,#89c9f9 100%)!important}\n.barida-staff-dashboard .sd-hero{background:linear-gradient(115deg,#7140a7 0%,#a264c9 65%,#e5a2ca 100%)!important}\n.barida-staff-dashboard .sd-hero:has(.barida-mascot img[src*=\"king\"]){background:linear-gradient(115deg,#654021 0%,#bb843a 65%,#efc777 100%)!important}\n.barida-mascot{position:absolute;right:clamp(10px,6vw,100px);top:50%;transform:translateY(-50%);width:clamp(115px,19vw,225px);pointer-events:none;filter:drop-shadow(0 12px 12px #20204c55);z-index:2;animation:none}\n.barida-mascot img{display:block;width:100%;height:auto}\n@keyframes barida-mascot-float{0%,100%{transform:translateY(-49%) rotate(-2deg)}50%{transform:translateY(-54%) rotate(2deg)}}\n@media(max-width:540px){.barida-mascot{right:-22px;width:145px;opacity:.86}}\n@media(prefers-reduced-motion:reduce){.barida-mascot{animation:none}}\n";document.head.append(style)}
if(!document.getElementById('barida-static-banner-style')){const style=document.createElement('style');style.id='barida-static-banner-style';style.textContent="\n/* Static illustrated role banners, no movement or mascot overlays */\n#view.barida-staff-dashboard .sd-hero,#view.barida-student-dashboard .bd-hero{background-color:#3756a4!important;background-position:center!important;background-size:cover!important;animation:none!important}\n#view.barida-staff-dashboard .sd-hero h2,#view.barida-student-dashboard .bd-hero h2{position:relative;z-index:2;text-shadow:0 2px 7px #16234a66}\n#view.barida-staff-dashboard .sd-hero p,#view.barida-student-dashboard .bd-hero p{position:relative;z-index:2;text-shadow:0 1px 4px #14214366}\n#view.barida-staff-dashboard .sd-hero:after,#view.barida-student-dashboard .bd-hero:after{display:none!important}\n@media(max-width:560px){#view.barida-staff-dashboard .sd-hero,#view.barida-student-dashboard .bd-hero{padding:22px 105px 22px 17px!important;min-height:160px;background-position:58% center!important}}\n";document.head.append(style)}
function baridaBanner(el,variant){
 el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important');el.style.setProperty('animation','none','important');el.style.setProperty('position','relative','important');el.style.setProperty('overflow','visible','important');el.style.setProperty('isolation','isolate','important');
 el.querySelectorAll('.barida-mascot,.barida-hero-piece,.bd-hero-art,.barida-banner-image').forEach(x=>x.remove());
 const files={admin:'barida-admin-banner.jpg',teacher:'barida-teacher-banner.jpg','student-boy':'barida-student-banner-2.jpg','student-girl':'barida-student-banner-2.jpg',student:'barida-student-banner-2.jpg'};
 const img=document.createElement('img');img.className='barida-banner-image';img.src='assets/banners/'+(files[variant]||files.student);img.alt='Barida Satranç Kulübü panel görseli';img.decoding='async';img.loading='eager';img.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:0;pointer-events:none;display:block;max-width:none;border:0;border-radius:inherit;';el.prepend(img);
 
 for(const child of el.children){if(child!==img){child.style.position='relative';child.style.zIndex='1'}}

}

function baridaMascot(kind){const wrap=node('div','barida-mascot');const img=document.createElement('img');img.src='assets/mascots/'+kind+'.svg';img.alt=kind==='king'?'Gülümseyen şah maskotu':kind==='queen'?'Gülümseyen vezir maskotu':'Gülümseyen piyon maskotu';img.loading='eager';wrap.append(img);return wrap}

function baridaHeroPiece(kind){
 const stage=node('div','barida-hero-piece');stage.setAttribute('aria-label',kind==='king'?'Üç boyutlu şah taşı':kind==='queen'?'Üç boyutlu vezir taşı':'Üç boyutlu piyon taşı');stage.setAttribute('role','img');
 const scene=node('div','barida-piece-scene'),base=node('div','barida-piece-base'),body=node('div','barida-piece-body'),neck=node('div','barida-piece-neck'),head=node('div','barida-piece-head'),crown=node('div','barida-piece-crown');scene.classList.add('barida-piece-'+kind);scene.append(base,body,neck,head,crown);stage.append(scene);return stage;
}
function teacherHome(){
 const view=$('view');view.replaceChildren();view.className='barida-teacher-landing';
 const hero=node('section','teacher-landing-hero');view.append(hero);baridaBanner(hero,'teacher');
 const heading=node('h2','','♛ Antrenör Çalışma Alanı');view.append(heading);
 const intro=node('p','teacher-landing-intro','Sporcularını takip et, çalışma ve ödevlerini yönet, yoklamaları ve sınıf başarısını incele.');view.append(intro);
 const grid=node('div','teacher-landing-grid');view.append(grid);
 const items=[['👥','Sporcularım','Sporcuların gelişim ve başarı durumları','teacher-students'],['📝','Ödev Yönetimi','Ödevleri oluştur, ata ve kontrol et','assignments'],['📚','Hazırladığım Sorular','Kaydettiğin soruları aç ve sporcularına gönder','assignments'],['📅','Yoklama','Çalışma katılımını ve devam durumunu takip et','attendance'],['📊','Sınıf Raporları','Sınıfının ilerlemesini incele','teacher-overview'],['♟','Maç Takibi','Sporcuların satranç maçlarını incele','lichess-student-games'],['♟','Hamle Atölyesi','Çalışma kaydet, sporcuna gönder ve birlikte incele','courses']];
 for(const [icon,title,desc,key] of items){const card=node('button','teacher-landing-card');card.type='button';card.append(node('span','teacher-card-icon',icon),node('strong','',title),node('small','',desc));card.addEventListener('click',()=>showSection(key));grid.append(card)}
}
async function staffDashboard(){
 const view=$('view'),admin=realProfile?.role==='admin';view.replaceChildren();view.classList.remove('barida-student-dashboard');view.classList.add('barida-staff-dashboard');view.classList.toggle('barida-teacher-home',!admin);view.classList.toggle('barida-admin-home',admin);
 if(!document.getElementById('barida-staff-dashboard-css')){const style=document.createElement('style');style.id='barida-staff-dashboard-css';style.textContent=`
 #view.barida-staff-dashboard{max-width:1240px;margin:auto;padding:16px 12px 45px}
 .barida-staff-dashboard .sd-hero{background:linear-gradient(125deg,#203c68,#4953a3 65%,#8274cf);padding:32px;border-radius:24px;color:white;margin-bottom:19px}
 .barida-staff-dashboard .sd-hero h2{color:white!important;margin:8px 0;font-size:clamp(26px,4vw,36px)}
 .barida-staff-dashboard .sd-hero p{color:#e8eaff!important;margin:0}
 .barida-staff-dashboard .sd-kicker{font-size:12px;letter-spacing:2px;font-weight:800;color:#d8d9ff}
 .barida-staff-dashboard .sd-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:18px 0}
 .barida-staff-dashboard .sd-stat,.barida-staff-dashboard .sd-panel{background:#fff;color:#28344c;border:1px solid #e2e6f2;border-radius:20px;padding:21px;box-shadow:0 10px 26px #1a24510d}
 .barida-staff-dashboard .sd-stat strong{display:block;font-size:32px;color:#353b7b;margin:10px 0}
 .barida-staff-dashboard .sd-stat span{font-size:13px;font-weight:700;color:#59657d}
 .barida-staff-dashboard .sd-panels{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}
 .barida-staff-dashboard .sd-panel h3{margin:0 0 14px;color:#303b67!important}
 .barida-staff-dashboard .sd-line{display:flex;justify-content:space-between;gap:14px;padding:13px 0;border-bottom:1px solid #e9ebf3;align-items:center}
 .barida-staff-dashboard .sd-line:last-child{border-bottom:0}
 .barida-staff-dashboard .sd-line strong{color:#313b68}
 .barida-staff-dashboard .sd-line small{color:#65718b;display:block;margin-top:4px}
 .barida-staff-dashboard .sd-pill{border-radius:18px;padding:6px 11px;background:#e9f7f1;color:#16684e;font-size:12px;font-weight:800;white-space:nowrap}
 .barida-staff-dashboard .sd-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .barida-staff-dashboard .sd-actions button{background:#eff0ff;border:1px solid #d9def5;border-radius:12px;padding:14px;color:#323a72;font-weight:800;cursor:pointer}
 .barida-staff-dashboard .sd-note{color:#66728a;line-height:1.6}
 @media(max-width:820px){.barida-staff-dashboard .sd-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.barida-staff-dashboard .sd-panels{grid-template-columns:1fr}}
 @media(max-width:480px){.barida-staff-dashboard .sd-stats{grid-template-columns:1fr 1fr}.barida-staff-dashboard .sd-stat{padding:13px}.barida-staff-dashboard .sd-actions{grid-template-columns:1fr}}
 html[data-academy-theme=dark] #view.barida-staff-dashboard .sd-stat,html[data-academy-theme=dark] #view.barida-staff-dashboard .sd-panel{background:#222d45;border-color:#3d4a65;color:#e9eeff}
 html[data-academy-theme=dark] #view.barida-staff-dashboard .sd-panel h3,html[data-academy-theme=dark] #view.barida-staff-dashboard .sd-line strong,html[data-academy-theme=dark] #view.barida-staff-dashboard .sd-stat strong{color:#f2efff!important}
 `;document.head.append(style)}
 if(!document.getElementById('barida-teacher-home-style')){const st=document.createElement('style');st.id='barida-teacher-home-style';st.textContent='#view.barida-teacher-home .sd-hero{background:linear-gradient(115deg,#311747,#683b8f 62%,#b46fae)!important;border:1px solid #ba7bd3!important}#view.barida-teacher-home .sd-kicker{color:#ffd2ff!important}#view.barida-teacher-home .sd-actions button{background:#efe1fb;border-color:#c7a4e5;color:#4d256d}#view.barida-admin-home .sd-hero{background:linear-gradient(115deg,#49300e,#956115 60%,#d6a646)!important;border:1px solid #d4a444!important}';document.head.append(st)}
 view.append(node('h1','club-personal-title',admin?'Kulüp Yönetim Merkezi':'Antrenör Çalışma Alanı'));
 const hero=node('section','sd-hero');hero.append(node('div','sd-kicker','♟ BARIDA SATRANÇ KULÜBÜ · '+(admin?'YÖNETİM':'ANTRENÖR')+' PANELİ'),node('h2','',admin?'👑 Kulüp Yönetim Merkezi':'📚 Antrenör Çalışma Alanı'),node('p','',admin?'Antrenörlerini ve akademinin antrenman sonuçlarını tek yerden takip et.':'Sporcularını, çalışmalarını ve sınıfının gelişimini buradan takip et.'));view.append(hero);baridaBanner(hero,admin?'admin':'teacher');
 if(!admin){hero.classList.add('sd-teacher-hero');const teacherBadge=node('div','sd-teacher-badge','♛ ANTRENÖRÜ ÇALIŞMA ALANI');hero.prepend(teacherBadge)}else{hero.classList.add('sd-admin-hero')}
 if(admin)trainingReminderControl(view);
 const status=node('p','sd-note','Güncel kayıtlar yükleniyor…');view.append(status);
 const stats=node('div','sd-stats'),panels=node('div','sd-panels'),detail=node('section','sd-panel'),quick=node('section','sd-panel');view.append(stats,panels);panels.append(detail,quick);
 function stat(emoji,value,label){const card=node('article','sd-stat');card.append(node('div','',emoji),node('strong','',String(value)),node('span','',label));stats.append(card)}
 function action(label,key){quick.querySelector('.sd-actions').append(button(label,()=>showSection(key)))}
 function line(label,sub,value){const row=node('div','sd-line'),txt=node('div');txt.append(node('strong','',label),node('small','',sub));row.append(txt,node('span','sd-pill',value));detail.append(row)}
 try{
 if(!realUser||!authClient){status.textContent='Gerçek hesapla giriş yapıldığında akademi kayıtları gösterilir.';return}
 if(admin){
 let teachers=[];let teacherLoadError=null;try{const result=await adminTeacherAction({action:'list'});teachers=Array.isArray(result.teachers)?result.teachers:[]}catch(err){teacherLoadError=err;console.warn('Admin teacher stats unavailable',err)}if(section!=='staff-home')return;
 await loadTeacherStudents();
 const links=realRoster.flatMap(st=>(st.classes||[]).map(c=>({...c,student_id:st.id})));
 const studentIds=realRoster.map(st=>st.id),progress=realRoster.map(st=>({...st.progress,user_id:st.id}));
 const linkError=null,progressError=null;
 const accessible=!teacherLoadError&&!linkError&&!progressError;
 const questions=(progress||[]).reduce((n,p)=>n+(Number(p.questions_answered)||0),0),correct=(progress||[]).reduce((n,p)=>n+(Number(p.correct_answers)||0),0);
 stats.replaceChildren();stat('♛',teachers.length,'Toplam antrenör');stat('👥',accessible?studentIds.length:'—','Bağlı sporcu');stat('🧩',accessible?questions:'—','Çözülen soru');stat('🎯',accessible&&questions?Math.round(100*correct/questions)+'%':'—','Soru başarı oranı');
 clubQuestionHistory(detail,realRoster);stat('📝',realRoster.reduce((n,x)=>n+x.assignments_total,0),'Toplam ödev');stat('✓',realRoster.reduce((n,x)=>n+x.assignments_done,0),'Tamamlanan ödev');detail.append(node('h3','','♛ Antrenör bazında performans'));
 if(teacherLoadError)detail.append(node('p','sd-note','Antrenör istatistikleri alınamadı: '+teacherLoadError.message));else if(!teachers.length)detail.append(node('p','sd-note','Henüz kayıtlı antrenör bulunmuyor.'));
 teachers.forEach(t=>{const owned=(links||[]).filter(l=>l.teacher_id===t.id).map(l=>l.student_id),rows=(progress||[]).filter(p=>owned.includes(p.user_id)),q=rows.reduce((n,p)=>n+(Number(p.questions_answered)||0),0),c=rows.reduce((n,p)=>n+(Number(p.correct_answers)||0),0);line(t.display_name||t.username,accessible?owned.length+' sporcu · '+q+' soru':'Sporcu verisine erişilemiyor',accessible&&q?Math.round(c/q*100)+'%':'—')});
 quick.append(node('h3','','⚡ Yönetim kısayolları'),node('div','sd-actions'));action('♛ Antrenörler','admin-teacher-list');action('👑 Antrenör ekle','admin-teachers');action('💳 Ödemeler','admin-payments');action('👥 Sporcu Yönetimi','admin-students');action('📅 Sınıf Yoklaması','attendance');action('✉️ Bildirim gönder','admin-messages');
 status.textContent=teacherLoadError?'Yönetici istatistik servisine erişilemiyor. Antrenör ve ödeme yönetimi kısayolları kullanılabilir.':accessible?'Tüm sporcuların güncel soru ve ödev kayıtları yüklendi.':'Antrenörler yüklendi. Sporcu ilerleme verilerinin bir kısmına erişilemiyor; eksik rakamlar sıfır gösterilmedi.';
 }else{
 await loadTeacherStudents();if(section!=='staff-home')return;
 const rows=realRoster.map(st=>st.progress||{}),q=rows.reduce((n,p)=>n+(Number(p.questions_answered)||0),0),c=rows.reduce((n,p)=>n+(Number(p.correct_answers)||0),0);
 stats.replaceChildren();stat('👥',realRoster.length,'Sporcularım');stat('📚',rows.reduce((n,p)=>n+(p.completed_lessons?.length||0),0),'Tamamlanan çalışma');stat('🧩',q,'Çözülen soru');stat('🎯',q?Math.round(c/q*100)+'%':'—','Soru başarı oranı');
 detail.append(node('h3','','🌟 Sporcularımın gelişimi'));if(!realRoster.length)detail.append(node('p','sd-note','Henüz sporcu kaydı bulunmuyor.'));
 realRoster.slice(0,12).forEach(st=>{const p=st.progress||{},questions=Number(p.questions_answered)||0,correct=Number(p.correct_answers)||0;line(st.name||'Sporcu',(p.completed_lessons?.length||0)+' çalışma · '+questions+' soru',questions?Math.round(correct/questions*100)+'%':'—')});
 quick.append(node('h3','','⚡ Antrenör kısayolları'),node('div','sd-actions'));action('👥 Sporcularım','teacher-students');action('📝 Ödevler','assignments');action('📊 Sınıf raporları','teacher-overview');action('📅 Yoklama','attendance');
 status.textContent='Sporcu ve soru istatistikleri yüklendi. Ödev atama/tamamlama toplamları merkezi kayıttan doğrulanamadığından burada gösterilmiyor.';
 }
 }catch(e){status.textContent='Verilere şu anda bağlanılamadı. Bağlantını kontrol edip yeniden deneyebilirsin.';console.error('Dashboard load',e);stats.replaceChildren();detail.replaceChildren();quick.replaceChildren();detail.append(node('h3','',admin?'Yönetim merkezi':'Antrenör çalışma alanı'),node('p','sd-note','Canlı istatistikler şu anda alınamıyor. Diğer işlemlere devam edebilirsin.'));quick.append(node('h3','',admin?'Yönetim işlemleri':'Antrenör işlemleri'),node('div','sd-actions'));if(admin){action('♛ Antrenör yönetimi','admin-teacher-list');action('💳 Ödemeler','admin-payments');action('✉️ Bildirimler','admin-messages');action('👑 Antrenör ekle','admin-teachers')}else{action('👥 Sporcularım','teacher-students');action('📝 Ödevler','assignments');action('📊 Sınıf raporları','teacher-overview');action('📅 Yoklama','attendance')}const retry=button('↻ Verileri yeniden dene',()=>staffDashboard());retry.style.marginTop='12px';status.after(retry)}
}

function studentPasswordHelp(view){view.prepend(button('🔑 Şifre değişikliği iste',async()=>{try{await academyPasswordAction({action:'request'});alert('İsteğiniz antrenörünüze iletildi.')}catch(e){alert(e.message)}},'btn'));}
async function petAcademy(){
 developmentCleanup?.();developmentCleanup=null;
 const view=$('view');view.classList.remove('ca-pet-view');view.classList.add('barida-student-dashboard');view.replaceChildren();
 if(!document.getElementById('barida-student-dashboard-style')){
  const css=document.createElement('style');css.id='barida-student-dashboard-style';css.textContent=`
 #view.barida-student-dashboard{max-width:1220px;margin:0 auto;padding:16px 12px 45px;color:#23334e}
 .barida-student-dashboard .bd-hero{position:relative;overflow:hidden;background:linear-gradient(125deg,#5949bb,#7664e6 60%,#aa8cf1);color:white;border-radius:26px;padding:clamp(22px,4vw,44px);display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:20px;box-shadow:0 14px 35px #37286c32}
 .barida-student-dashboard .bd-hero:after{content:'✦ ✧ ✦';position:absolute;right:17%;top:8%;font-size:42px;color:#ffffff44;pointer-events:none}
 .barida-student-dashboard .bd-eyebrow{font-weight:800;letter-spacing:1.6px;font-size:12px;color:#e9dcff}
 .barida-student-dashboard .bd-hero h2{font-size:clamp(25px,4vw,40px);color:#fff!important;margin:9px 0}
 .barida-student-dashboard .bd-hero p{color:#f3edff!important;margin:0;line-height:1.6}
 .barida-student-dashboard .bd-hero-art{font-size:clamp(62px,9vw,112px);filter:drop-shadow(0 12px 8px #30216655)}
 .barida-student-dashboard .bd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin:20px 0}
 .barida-student-dashboard .bd-card,.barida-student-dashboard .bd-panel{background:#fff;border:1px solid #e4e4f2;border-radius:22px;box-shadow:0 9px 22px #3137670d;padding:21px;color:#26324a}
 .barida-student-dashboard .bd-card{display:flex;flex-direction:column;gap:9px}
 .barida-student-dashboard .bd-icon{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:#f0ebff;font-size:27px}
 .barida-student-dashboard .bd-number{font-size:clamp(26px,3vw,35px);font-weight:900;color:#302b65}
 .barida-student-dashboard .bd-label{font-size:13px;color:#5b6481;font-weight:700}
 .barida-student-dashboard .bd-main{display:grid;grid-template-columns:1.3fr 1fr;gap:18px}
 .barida-student-dashboard .bd-panel h3{font-size:20px;color:#273253!important;margin:0 0 14px}
 .barida-student-dashboard .bd-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .barida-student-dashboard .bd-action{display:flex;align-items:center;gap:11px;border:1px solid #e4e2f4;background:#f7f6ff;color:#342e63;padding:17px 13px;border-radius:16px;cursor:pointer;text-align:left;font:700 14px inherit;font-family:inherit;font-weight:800;transition:transform .15s,background .15s}
 .barida-student-dashboard .bd-action:hover{background:#ebe6ff;transform:translateY(-2px)}
 .barida-student-dashboard .bd-action .bd-action-icon{font-size:27px}
 .barida-student-dashboard .bd-progress-track{height:12px;background:#ebe8f6;border-radius:30px;overflow:hidden;margin:13px 0}
 .barida-student-dashboard .bd-progress-fill{height:100%;background:linear-gradient(90deg,#8b77eb,#57c7bd);border-radius:30px}
 .barida-student-dashboard .bd-assignment{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 0;border-bottom:1px solid #ecebf4}
 .barida-student-dashboard .bd-assignment:last-child{border-bottom:0}
 .barida-student-dashboard .bd-assignment strong{color:#273253}
 .barida-student-dashboard .bd-assignment small{display:block;color:#65718b;margin-top:4px}
 .barida-student-dashboard .bd-pill{border-radius:30px;padding:6px 11px;font-size:12px;font-weight:800;background:#fff0d4;color:#855d1e;white-space:nowrap}
 .barida-student-dashboard .bd-pill.done{background:#dff8ed;color:#146f4d}
 .barida-student-dashboard .bd-muted{color:#65718b;line-height:1.6}
 .barida-student-dashboard .bd-profile-row{display:flex;justify-content:space-between;gap:15px;padding:11px 0;border-bottom:1px solid #efedf6;color:#46516c}
 .barida-student-dashboard .bd-profile-row strong{color:#30365a;text-align:right;overflow-wrap:anywhere}
 @media(max-width:850px){.barida-student-dashboard .bd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.barida-student-dashboard .bd-main{grid-template-columns:1fr}}
 @media(max-width:480px){.barida-student-dashboard .bd-hero{grid-template-columns:1fr}.barida-student-dashboard .bd-hero-art{position:absolute;right:14px;bottom:10px;opacity:.25}.barida-student-dashboard .bd-actions{grid-template-columns:1fr}.barida-student-dashboard .bd-card{padding:15px}}
 html[data-academy-theme=dark] #view.barida-student-dashboard .bd-card,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-panel{background:#202a40;color:#eaf0ff;border-color:#3b4966}
 html[data-academy-theme=dark] #view.barida-student-dashboard .bd-panel h3,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-number,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-profile-row strong,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-assignment strong{color:#f5f1ff!important}
 html[data-academy-theme=dark] #view.barida-student-dashboard .bd-action{background:#2c3552;color:#f4eeff;border-color:#4b5678}
 html[data-academy-theme=dark] #view.barida-student-dashboard .bd-label,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-muted,html[data-academy-theme=dark] #view.barida-student-dashboard .bd-profile-row{color:#d0d8ec}
 `;document.head.append(css);
 }

 const revision=++developmentRevision,staff=realUser&&realProfile?.role!=='student';
 view.append(node('h1','club-personal-title','Gelişim Merkezim'));
 let target=realUser?.id;
 if(staff){
  try{await loadTeacherStudents()}catch(e){view.append(node('p','auth-error',e.message));return}
  if(section!=='pet-home'||revision!==developmentRevision)return;
  if(!realRoster.length){view.append(node('p','muted','Gelişim bilgilerini görmek için önce sporcu kaydedin.'));return}
  if(!realRoster.some(x=>x.id===developmentStudent))developmentStudent=realRoster[0].id;target=developmentStudent;
  const label=node('label','','Gelişimini görüntüleyeceğiniz sporcu'),pick=node('select');pick.id='developmentStudent';pick.setAttribute('aria-label','Gelişim Merkezi sporcusu');for(const st of realRoster){const opt=node('option','',st.name);opt.value=st.id;pick.append(opt)}pick.value=target;label.append(pick);view.append(label);pick.onchange=()=>{developmentStudent=pick.value;petAcademy()};
 }
 const hero=node('section','bd-hero'),intro=node('div');intro.append(node('div','bd-eyebrow','BARIDA SATRANÇ KULÜBÜ'),node('h2','',staff?'Sporcu gelişimi':'Merhaba, '+currentName()+'!'),node('p','','Her hamlede daha ileri.'));hero.append(intro);view.append(hero);baridaBanner(hero,'student-boy');
 const cards=node('div','bd-grid'),values=[];
 for(const [symbol,label] of [['📝','Toplam ödev'],['🏅','Tamamlanan ödev'],['🎯','Bekleyen ödev'],['🧩','Doğru cevap']]){const card=node('article','bd-card'),v=node('strong','bd-number','—');card.append(node('span','bd-icon',symbol),v,node('span','bd-label',label));cards.append(card);values.push(v)}view.append(cards);
 const main=node('div','bd-main'),left=node('div'),right=node('div'),actions=node('section','bd-panel');actions.append(node('h3','','Bugün ne yapmak istersin?'));
 const buttons=node('div','bd-actions');for(const [symbol,label,key] of [['📝',staff?'Ödevler':'Ödevlerim','assignments'],['🧩','Bulmaca çöz','tactics'],['♟','Analiz tahtası','home'],['🎯','Koordinat Avı','coordinates'],['📈','İlerleme','progress']]){const b=button('',()=>showSection(key),'bd-action');b.append(node('span','bd-action-icon',symbol),node('span','',label));buttons.append(b)}actions.append(buttons);left.append(actions);
 const list=node('section','bd-panel');list.style.marginTop='18px';left.append(list);
 const profile=node('section','bd-panel');profile.append(node('h3','',staff?'Sporcu kartı':'Sporcu kartım'));const profileValues={};for(const label of ['Ad Soyad','Rating','Tamamlanan ödev','Kulüpteki aktif sürem']){const row=node('div','bd-profile-row'),strong=node('strong','','—');strong.dataset.stat=label;profileValues[label]=strong;row.append(node('span','',label),strong);profile.append(row)}right.append(profile);
 const progress=node('section','bd-panel');progress.style.marginTop='18px';progress.append(node('h3','','Ödev yolculuğum'));const text=node('p','bd-muted'),track=node('div','bd-progress-track'),fill=node('div','bd-progress-fill');track.append(fill);progress.append(text,track);right.append(progress);main.append(left,right);view.append(main);
 const status=node('p','muted','Güncel kayıtlar yükleniyor…');view.append(status);let snapshot=null,busy=false,closed=false;
 function updateTime(){if(!snapshot)return;const clock=window.BaridaSiteTime?.snapshot();const extra=target===clock?.user?Math.max(0,clock.total-Number(snapshot.session_seconds||0)):0;profileValues['Kulüpteki aktif sürem'].textContent=activeTimeLabel(Number(snapshot.site_seconds||0)+extra)}
 function display(d){snapshot=d;const total=Number(d.assignments_total)||0,done=Number(d.assignments_done)||0;[total,done,Math.max(0,total-done),Number(d.correct)||0].forEach((v,i)=>values[i].textContent=String(v));profileValues['Ad Soyad'].textContent=d.student_name||'—';profileValues['Rating'].textContent=String(d.rating??d.club_rating??0);profileValues['Tamamlanan ödev'].textContent=String(done);updateTime();text.textContent=done+' / '+total+' ödev tamamlandı';fill.style.width=(total?Math.min(100,100*done/total):0)+'%';list.replaceChildren(node('h3','',staff?'Sporcunun ödevleri':'Ödevlerim'));for(const a of d.assignments||[]){const row=node('div','bd-assignment'),body=node('div');body.append(node('strong','',a.title),node('small','',a.due_at?'Son tarih: '+new Date(a.due_at).toLocaleDateString('tr-TR'):'Süresiz'));const done=a.status==='completed';row.append(body,node('span','bd-pill'+(done?' done':''),done?'✓ Tamamlandı':'Devam ediyor'));list.append(row)}if(!total)list.append(node('p','bd-muted','Henüz atanmış ödev yok.'));}
 async function refresh(){if(busy||closed||section!=='pet-home'||revision!==developmentRevision)return;busy=true;try{if(!realUser){display({student_name:currentName(),assignments_total:0,assignments_done:0,assignments:[],correct:data.correct,rating:0,site_seconds:data.seconds});return}const {data:d,error}=await authClient.rpc('barida_student_summary',{p_student:target,p_session:window.BaridaSiteTime?.snapshot()?.session||null});if(error)throw error;if(closed||section!=='pet-home'||revision!==developmentRevision)return;display(d);status.textContent='';}catch(e){status.textContent='Güncel kayıtlar alınamadı: '+e.message}finally{busy=false}}
 await refresh();if(section!=='pet-home'||revision!==developmentRevision)return;
 const poll=setInterval(()=>{if(!document.hidden)refresh()},3000),clock=setInterval(updateTime,1000);
 const dispose=()=>{closed=true;clearInterval(poll);clearInterval(clock);window.removeEventListener('barida-section',leave);window.removeEventListener('barida-results-changed',refresh);window.removeEventListener('focus',refresh)};const leave=()=>{if(section!=='pet-home'||revision!==developmentRevision)dispose()};developmentCleanup=dispose;
 window.addEventListener('barida-section',leave);window.addEventListener('barida-results-changed',refresh);window.addEventListener('focus',refresh);
}
let developmentRevision=0,developmentStudent=null,developmentCleanup=null;
function activeTimeLabel(seconds){const n=Math.max(0,Math.floor(seconds));return(n>=3600?Math.floor(n/3600)+' sa ':'')+Math.floor(n%3600/60)+' dk '+n%60+' sn'}

function home(){
 const view=$('view');view.classList.add('home-view');view.append(node('h2','','♟ Satranç Tahtası'));
 const shell=node('section','home-board-card');shell.style.cssText='width:100%;margin:0 auto;padding:0;background:transparent;border:0;box-shadow:none';
 const wrapper=node('div','board-studio-resizer');wrapper.style.cssText='position:relative;width:1060px;max-width:100%;margin:0 auto;background:transparent';
 const frame=node('iframe','home-board-frame');frame.src='board.html?embed=studio&v=20261025-responsive-analysis2';frame.title='Chess Academy ayarlanabilir satranç tahtası';frame.loading='eager';frame.style.cssText='display:block;width:100%;height:900px;border:0;background:transparent;overflow:hidden';
 wrapper.append(frame);
 window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.type!=='barida-studio-height')return;const height=Math.max(420,Math.min(9000,Number(e.data.height)||900));frame.style.height=height+'px'});


 shell.append(wrapper);view.append(shell);
 const mobileBoard=()=>!!window.Capacitor?.isNativePlatform?.()||matchMedia('(max-width:640px)').matches;const apply=n=>{if(mobileBoard()){wrapper.style.width='100%';return}const available=Math.max(240,view.clientWidth-16),width=Math.min(available,Math.max(360,Math.min(1400,Math.round(n))));wrapper.style.width=width+'px';try{localStorage.setItem('barida-studio-layout-width-v2',String(width))}catch{}};
 let stored=1060;try{stored=Number(localStorage.getItem('barida-studio-layout-width-v2'))||1060}catch{}apply(stored);new ResizeObserver(()=>{if(mobileBoard()){wrapper.style.width='100%';return}const available=Math.max(240,view.clientWidth-16);if(wrapper.getBoundingClientRect().width>available)apply(available)}).observe(view);
 // Corner hit targets live inside the iframe so they follow the actual board, not the iframe edges.
 window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin||!e.data||e.data.type!=='barida-board-resize'||mobileBoard())return;apply(Number(e.data.startWidth||wrapper.getBoundingClientRect().width)+Number(e.data.delta||0))});

}
function rivalSearch(){const view=$('view');view.classList.add('home-view');const hero=node('div','arena-hero');hero.append(node('div','arena-eyebrow','CHESS ACADEMY  /  PLAY • LEARN • IMPROVE'),node('h2','','♟ Satranç Arenası'),node('p','muted','Oyuna hazırlan, tahtada serbestçe çalış veya antrenmanına devam et.'));view.append(hero);const layout=node('div','home-arena');const boardCard=node('section','home-board-card');const boardTop=node('div','arena-board-top');boardTop.append(node('strong','','♟ SERBEST SATRANÇ TAHTASI'),node('span','arena-live-label','● ÇALIŞMA MODU'));boardCard.append(boardTop);const frame=node('iframe','home-board-frame');frame.scrolling='no';frame.setAttribute('scrolling','no');frame.src='/lichess';frame.title='İnteraktif satranç tahtası';frame.loading='eager';boardCard.append(frame);
const sizeControls=node('div','home-board-size-controls');
sizeControls.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 4px;color:#f2d093';
const sizeLabel=node('span','','↔ Tahta boyutu');
const sizeSlider=document.createElement('input');sizeSlider.type='range';sizeSlider.min='50';sizeSlider.max='100';sizeSlider.step='1';sizeSlider.setAttribute('aria-label','Satranç tahtası boyutunu ayarla');sizeSlider.style.cssText='flex:1;min-width:110px;max-width:270px;accent-color:#e5bb70';
const sizeValue=node('span','','100%');
const boardShell=node('div','home-board-resize-shell');boardShell.style.cssText='position:relative;width:100%;max-width:100%;margin:0 auto;box-sizing:border-box';
frame.parentNode.insertBefore(boardShell,frame);boardShell.append(frame);
const resizeBoard=(pct,save=true)=>{
 const p=Math.max(50,Math.min(100,Number(pct)||100));
 const available=boardCard.clientWidth-36;
 const px=Math.max(160,Math.round(available*p/100));
 boardShell.style.width=px+'px';
 frame.style.setProperty('width','100%','important');
 frame.style.setProperty('height',px+'px','important');
 frame.style.setProperty('min-height','0','important');
 frame.style.setProperty('max-width','100%','important');
 frame.style.setProperty('aspect-ratio','auto','important');
 sizeSlider.value=String(p);sizeValue.textContent=p+'%';
 if(save){try{localStorage.setItem('ca-home-board-size-v2',String(p))}catch{}}
};
const sizeReset=button('⟲ Orijinal',()=>resizeBoard(100),'btn');
sizeReset.style.cssText='padding:6px 10px;font-size:12px';
sizeSlider.addEventListener('input',()=>resizeBoard(sizeSlider.value));
sizeControls.append(sizeLabel,sizeSlider,sizeValue,sizeReset);boardCard.append(sizeControls);
for(const corner of ['tl','tr','bl','br']){
 const grip=node('button','home-board-resize-grip','');grip.type='button';
 grip.setAttribute('aria-label','Tahtayı köşeden boyutlandır');
 grip.style.cssText='position:absolute;z-index:8;width:27px;height:27px;display:grid;place-items:center;border:0;border-radius:7px;background:transparent;color:transparent;opacity:0;cursor:'+(corner==='tl'||corner==='br'?'nwse-resize':'nesw-resize')+';touch-action:none;transition:opacity .12s,background .12s,color .12s;'+(corner.includes('t')?'top:-9px;':'bottom:-9px;')+(corner.includes('l')?'left:-9px;':'right:-9px;');
 grip.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  e.preventDefault();const x=e.clientX,y=e.clientY,startPct=Number(sizeSlider.value),startWidth=boardShell.getBoundingClientRect().width;
  const signX=corner.includes('r')?1:-1,signY=corner.includes('b')?1:-1;
  const move=ev=>{if(ev.pointerId!==e.pointerId)return;const dx=(ev.clientX-x)*signX,dy=(ev.clientY-y)*signY;resizeBoard(startPct+100*(Math.abs(dx)>Math.abs(dy)?dx:dy)/Math.max(1,startWidth))};
  const stop=ev=>{if(ev.pointerId!==e.pointerId)return;window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',stop);window.removeEventListener('pointercancel',stop)};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',stop);window.addEventListener('pointercancel',stop);
 });
 boardShell.append(grip);
}
let storedPct=100;try{storedPct=Number(localStorage.getItem('ca-home-board-size-v2'))||100}catch{}
resizeBoard(storedPct,false);
if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(()=>resizeBoard(Number(sizeSlider.value),false));observer.observe(boardCard);frame.addEventListener('load',()=>resizeBoard(Number(sizeSlider.value),false));}
const colorPicker=node('div','home-color-picker');colorPicker.setAttribute('role','group');colorPicker.setAttribute('aria-label','Oynayacağın taş rengini seç');colorPicker.innerHTML='<span class="home-color-label">TAŞ RENGİ</span><div class="home-color-options"><button type="button" class="home-color-btn selected" data-side="w" aria-pressed="true"><span class="color-disc white-disc">♔</span> Beyaz</button><button type="button" class="home-color-btn" data-side="b" aria-pressed="false"><span class="color-disc black-disc">♚</span> Siyah</button></div>';boardCard.append(colorPicker);let chosenSide='w';const sendSide=()=>frame.contentWindow?.postMessage({type:'chess-academy-select-side',side:chosenSide},location.origin);frame.addEventListener('load',sendSide);colorPicker.querySelectorAll('[data-side]').forEach(btn=>btn.addEventListener('click',()=>{chosenSide=btn.dataset.side;colorPicker.querySelectorAll('[data-side]').forEach(b=>{const on=b===btn;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});sendSide()}));const historyPanel=node('div','home-history-panel');historyPanel.innerHTML='<div class="home-history-head"><strong>♟ Hamle Geçmişi</strong><div><button type="button" class="btn" id="homeCopyMoves">📋 Kopyala</button><a class="btn" id="homeAnalyseMoves" href="#" target="_blank" rel="noopener noreferrer">🔍 Analiz Et ↗</a></div></div><textarea id="homeMovesText" readonly placeholder="Hamleler burada görünecek..."></textarea>';boardCard.append(historyPanel);historyPanel.style.display='block';historyPanel.style.visibility='visible';historyPanel.style.position='relative';const homeMoves=historyPanel.querySelector('#homeMovesText'),homeCopy=historyPanel.querySelector('#homeCopyMoves'),homeAnalyse=historyPanel.querySelector('#homeAnalyseMoves');homeCopy.disabled=true;homeAnalyse.style.pointerEvents='none';homeAnalyse.style.opacity='.5';homeCopy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(homeMoves.value);homeCopy.textContent='✓ Kopyalandı';setTimeout(()=>homeCopy.textContent='📋 Kopyala',1400)}catch{homeMoves.select();document.execCommand('copy')}});const historyListener=e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='chess-academy-history')return;homeMoves.value=e.data.text||'';homeCopy.disabled=!homeMoves.value;homeAnalyse.href=e.data.url||'#';homeAnalyse.style.pointerEvents=e.data.url?'auto':'none';homeAnalyse.style.opacity=e.data.url?'1':'.5'};window.addEventListener('message',historyListener);const actions=node('div','home-board-actions');const full=node('a','btn gold','↗ Tahtayı büyüt');full.href='board.html';full.target='_blank';full.rel='noopener';actions.append(full);boardCard.append(actions);const panel=node('section','home-match-panel');panel.append(node('div','arena-eyebrow','OYUN MERKEZİ'),node('h3','','⚡ Hızlı Eşleşme'),node('p','muted','Süre kontrolünü seç. Online eşleştirme sunucusu kurulduğunda bu bölümden rakip arayabileceksin.'));const groups=[['BULLET',['1+0','2+1']],['BLITZ',['3+0','3+2','5+0','5+3']],['RAPID',['10+0','10+5','15+10']]];const clocks=node('div','home-time-groups');let selectedClock='3+0';const status=node('p','arena-match-status','3+0 Blitz seçili. Online eşleştirme henüz etkin değil.');status.id='home-match-status';for(const [group,values] of groups){const section=node('div','home-time-group');section.append(node('div','home-time-label',group));const grid=node('div','home-time-controls');for(const clock of values){const b=button(clock,()=>{selectedClock=clock;panel.querySelectorAll('.home-time-btn').forEach(x=>x.classList.toggle('selected',x.textContent===clock));status.textContent=clock+' seçili. Gerçek zamanlı eşleştirme sunucusu henüz etkin değil.';resetClockForPreset()},'home-time-btn'+(clock===selectedClock?' selected':''));grid.append(b)}section.append(grid);clocks.append(section)}panel.append(clocks,status);const clockPanel=node('div','arena-chess-clock');const black=node('div','arena-clock-side black-clock');const white=node('div','arena-clock-side white-clock');const clockTime=ms=>{const sec=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')};let remaining=[180000,180000],active=-1,lastTick=0,increment=0,clockStarted=false,clockPaused=false,matchFinished=false,pausedSide=0;function drawClock(){black.textContent='♚  '+clockTime(remaining[1]);white.textContent='♔  '+clockTime(remaining[0]);black.classList.toggle('running',active===1);white.classList.toggle('running',active===0)}function resetClockForPreset(){const [m,inc]=selectedClock.split('+').map(Number);if(!Number.isFinite(m)||!Number.isFinite(inc))return;remaining=[m*60000,m*60000];increment=inc*1000;clockStarted=true;clockPaused=false;matchFinished=false;pausedSide=0;active=0;lastTick=performance.now();drawClock()}function tickClock(){if(active<0||matchFinished)return;const now=performance.now();remaining[active]=Math.max(0,remaining[active]-(now-lastTick));lastTick=now;if(remaining[active]===0){active=-1;clockPaused=true;matchFinished=true;status.textContent='Süre doldu. Yeni oyun için süre seç.'}drawClock()}const clockMoveListener=e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow)return;if(e.data?.type==='chess-academy-board-reset'){resetClockForPreset();return;}if(e.data?.type!=='chess-academy-board-move')return;if(clockPaused||matchFinished)return;if(!clockStarted){const [m,inc]=selectedClock.split('+').map(Number);remaining=[m*60000,m*60000];increment=inc*1000;clockStarted=true;active=0;lastTick=performance.now()}else if(active>=0){tickClock();if(active<0)return;remaining[active]+=increment}if(e.data.gameOver){active=-1;clockPaused=true;matchFinished=true;status.textContent='Parti bitti: '+(e.data.result||'Oyun sona erdi')+'. Saat durduruldu.';drawClock();return;}active=e.data.turn==='w'?0:1;lastTick=performance.now();drawClock()};window.addEventListener('message',clockMoveListener);const interval=setInterval(()=>{if(!clockPanel.isConnected){clearInterval(interval);window.removeEventListener('message',clockMoveListener);return}tickClock()},100);const clockButtons=node('div','arena-clock-actions');const startClock=button('↻ Sıfırla / Başlat',()=>{resetClockForPreset()},'btn');const switchClock=button('⇄ Hamle / Saat',()=>{if(active<0)return;tickClock();if(active<0)return;remaining[active]+=increment;active=1-active;lastTick=performance.now();drawClock()},'btn');const pauseClock=button('Ⅱ Duraklat / Devam',()=>{if(!clockStarted||matchFinished)return;if(clockPaused){clockPaused=false;active=pausedSide;lastTick=performance.now()}else{tickClock();clockPaused=true;pausedSide=active;active=-1}drawClock()},'btn');clockButtons.append(startClock,pauseClock);clockPanel.append(node('div','home-time-label','♟ SATRANÇ SAATİ'),black,white,clockButtons);panel.prepend(clockPanel);drawClock();const play=button('♞ Online rakip ara',()=>{status.textContent=selectedClock+' için henüz canlı eşleştirme servisi bağlı değil. Oyuncu araması başlatılmadı.'},'arena-play-btn');panel.append(play);const lichessLink=node('a','arena-secondary-btn','🌍 Lichess oyuncularına karşı oyna ↗');lichessLink.href='lichess.html';lichessLink.style.cssText='display:block;text-align:center;text-decoration:none;margin:12px 0;';panel.append(lichessLink);const actionsTitle=node('h3','','Antrenmanına devam et');panel.append(actionsTitle);const cards=node('div','home-action-cards');for(const [label,fn] of [['🧩 Bulmaca çöz',()=>showSection('tactics')],['📚 Ödevlerim',()=>showSection('assignments')],['♟ Hamle Atölyesi',()=>showSection('courses')],['📊 Rating',()=>showSection('progress')]])cards.append(button(label,fn,'btn'));panel.append(cards);const engineOptions=node('div','stockfish-options');
engineOptions.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0;';
const makeEngineField=(title,control)=>{const label=node('label','',title);label.style.cssText='display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;';label.append(control);engineOptions.append(label);return control;};
const engineLevel=document.createElement('select');
for(let i=1;i<=20;i++){const o=document.createElement('option');o.value=String(i);o.textContent='Seviye '+i;if(i===10)o.selected=true;engineLevel.append(o)}
makeEngineField('🤖 Stockfish zorluğu',engineLevel);
const engineTime=document.createElement('select');
for(const [ms,label] of [[200,'0,2 sn · Hızlı'],[650,'0,65 sn · Normal'],[1500,'1,5 sn · Güçlü'],[3000,'3 sn · Derin'],[7000,'7 sn · Maksimum']]){const o=document.createElement('option');o.value=String(ms);o.textContent=label;if(ms===650)o.selected=true;engineTime.append(o)}
makeEngineField('⏱️ Düşünme süresi',engineTime);
const analysisToggle=document.createElement('input');analysisToggle.type='checkbox';analysisToggle.checked=true;
const analysisLabel=node('label','','📊 Canlı motor analizi ');analysisLabel.style.cssText='display:flex;align-items:center;gap:8px;grid-column:1/-1;font-size:13px;';analysisLabel.append(analysisToggle);engineOptions.append(analysisLabel);
const analysisOutput=node('div','stockfish-analysis','Değerlendirme: Motor başlatılmadı');analysisOutput.style.cssText='font-size:13px;padding:10px 12px;border:1px solid #b7a07166;border-radius:10px;margin:8px 0 12px;overflow-wrap:anywhere;';
panel.append(engineOptions,analysisOutput);
const sendEngineStart=()=>frame.contentWindow?.postMessage({type:'chess-academy-computer-start',side:chosenSide,level:Number(engineLevel.value),moveMs:Number(engineTime.value),analysis:analysisToggle.checked},location.origin);
const analysisListener=e=>{
 if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='chess-academy-computer-analysis')return;
 const score=e.data.score;
 analysisOutput.textContent='Derinlik: '+(e.data.depth||0)+' · Değerlendirme (beyaz): '+(score===null?'…':typeof score==='number'?(score>0?'+':'')+score.toFixed(2):score)+' · Devam yolu: '+(e.data.pv||'hesaplanıyor');
};
window.addEventListener('message',analysisListener);
let computerOn=false;
const computer=button('🤖 Stockfish ile oyna',()=>{
 computerOn=!computerOn;
 if(computerOn){
  resetClockForPreset();
  sendEngineStart();
  computer.textContent='✕ Stockfish oyununu kapat';
  status.textContent='Stockfish motoru başlatılıyor...';analysisOutput.textContent='Değerlendirme: hesaplanıyor...';
 }else{
  frame.contentWindow?.postMessage({type:'chess-academy-computer-stop'},location.origin);
  computer.textContent='🤖 Stockfish ile oyna';
  status.textContent='Bilgisayar oyunu kapatıldı.';analysisOutput.textContent='Değerlendirme: motor kapalı';
 }
},'arena-secondary-btn');
const computerStatusListener=e=>{
 if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='chess-academy-computer-status')return;
 status.textContent=e.data.message||'Stockfish';
};
window.addEventListener('message',computerStatusListener);
const engineActions=node('div','stockfish-extra-actions');
engineActions.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 16px;';
const hintButton=button('💡 Hamle öner',()=>{
 if(!computerOn){status.textContent='Önce Stockfish ile oyunu başlat.';return;}
 frame.contentWindow?.postMessage({type:'chess-academy-computer-hint'},location.origin);
},'btn');
const rematchButton=button('🔁 Rövanş',()=>{
 computerOn=true;computer.textContent='✕ Stockfish oyununu kapat';
 resetClockForPreset();sendEngineStart();analysisOutput.textContent='Değerlendirme: hesaplanıyor...';
},'btn');
const resignButton=button('🏳️ Pes et',()=>{
 if(!computerOn){status.textContent='Aktif Stockfish maçı yok.';return;}
 frame.contentWindow?.postMessage({type:'chess-academy-computer-resign'},location.origin);
 computerOn=false;computer.textContent='🤖 Stockfish ile oyna';
},'btn');
engineActions.append(hintButton,rematchButton,resignButton);
panel.append(computer,engineActions);const footer=node('p','muted arena-footnote','Çevrim içi maçlar ve genel sıralama, güvenli hesap ve oyun sunucusu bağlantısından sonra etkinleşecek.');panel.append(footer);layout.append(boardCard,panel);view.append(layout)}

function lichessAthleteCard(profile,fallback){
 const card=node('article','lichess-athlete-card'),head=node('div','lichess-athlete-head');
 const avatar=node('div','lichess-athlete-avatar','♞');avatar.setAttribute('aria-hidden','true');
 const identity=node('div','lichess-athlete-identity');identity.append(node('p','lichess-athlete-eyebrow','LICHESS · SPORCU PROFİLİ'));
 const title=node('h3','',profile.username||fallback);if(profile.title)title.prepend(node('span','lichess-athlete-title',String(profile.title)+' '));identity.append(title);
 if(Number.isFinite(profile.count?.all))identity.append(node('p','lichess-athlete-total',profile.count.all.toLocaleString('tr-TR')+' maç · Herkese açık profil'));
 const link=node('a','btn outline','Profili aç ↗');link.href='https://lichess.org/@/'+encodeURIComponent(profile.username||fallback);link.target='_blank';link.rel='noopener noreferrer';
 head.append(avatar,identity,link);card.append(head);const grid=node('div','lichess-athlete-ratings');
 for(const [mode,label,icon] of [['rapid','Hızlı','◷'],['blitz','Blitz','ϟ'],['bullet','Yıldırım','⚡'],['classical','Klasik','♜'],['puzzle','Taktik','♞']]){
  const perf=profile.perfs?.[mode],stat=node('div','lichess-athlete-stat');stat.append(node('span','lichess-athlete-mode',icon+' '+label));
  const rating=node('strong','lichess-athlete-rating',Number.isFinite(perf?.rating)?perf.rating.toLocaleString('tr-TR'):'—');rating.append(node('small','',' Elo'));stat.append(rating,node('span','lichess-athlete-games',Number.isFinite(perf?.games)?perf.games.toLocaleString('tr-TR')+(mode==='puzzle'?' soru':' oyun'):'Henüz puan yok'));grid.append(stat);
 }
 card.append(grid);return card;
}
// Teacher-only view: public Lichess games. Usernames are manually supplied, never inferred from student identity.
async function lichessStudentGames(){
 const view=$('view');view.replaceChildren(node('h2','','♟ Lichess Sporcu Maç Takibi'));
 if(role!=='teacher'&&realProfile?.role!=='admin'){view.append(node('p','muted','Bu bölüm yalnızca antrenör ve yöneticiler içindir.'));return}
 view.append(node('p','muted','Yalnızca herkese açık Lichess profilleri ve maçları görüntülenir. Sporcunun Lichess kullanıcı adını doğrulayın; özel maçlara veya hesap bilgilerine erişim sağlanmaz.'));
 const form=node('form','assignment-form'),user=node('input'),limit=node('select'),go=button('♟ Maçları getir',()=>{},'btn gold');
 user.placeholder='Sporcunun Lichess kullanıcı adı';user.maxLength=30;user.required=true;
 for(const n of [10,20,50]){const o=node('option','',n+' maç');o.value=n;limit.append(o)}
 go.type='submit';form.append(user,limit,go);view.append(form);
 const output=node('div','assignment-list');view.append(output);
 form.onsubmit=async e=>{
  e.preventDefault();const name=user.value.trim();
  if(!/^[a-zA-Z0-9_-]{2,30}$/.test(name)){output.textContent='Geçerli bir Lichess kullanıcı adı girin.';return}
  output.textContent='Herkese açık profil ve maçlar yükleniyor…';go.disabled=true;
  try{
   const response=await fetch('https://lichess.org/api/user/'+encodeURIComponent(name),{headers:{Accept:'application/json'}});
   if(!response.ok)throw Error('Lichess profili alınamadı ('+response.status+').');
   const profile=await response.json();
   if(!output.isConnected||section!=='lichess-student-games')return;
   output.replaceChildren(lichessAthleteCard(profile,name),node('h3','lichess-games-title','Son maçlar'));
   const gamesResponse=await fetch('https://lichess.org/api/games/user/'+encodeURIComponent(name)+'?max='+limit.value+'&pgnInJson=true&clocks=false&evals=false',{headers:{Accept:'application/x-ndjson'}});
   if(!gamesResponse.ok)throw Error('Herkese açık maçlar alınamadı ('+gamesResponse.status+').');
   const body=await gamesResponse.text();let shown=0;
   for(const line of body.split('\n')){
    if(!line.trim())continue;let g;try{g=JSON.parse(line)}catch{continue}
    const white=g.players?.white?.user?.name||'Beyaz',black=g.players?.black?.user?.name||'Siyah';
    const card=node('article','assignment');const label=node('h3','',white+' - '+black);
    const detail=node('p','muted',(g.speed||'')+' · '+(g.status||'')+' · '+(g.winner?g.winner+' kazandı':'Berabere / sonuç belirsiz')+' · '+(g.createdAt?new Date(g.createdAt).toLocaleDateString('tr-TR'):''));
    card.append(label,detail);
    if(typeof g.id==='string'&&/^[a-zA-Z0-9]{8,12}$/.test(g.id)){
     const link=node('a','btn gold','Maçı aç ve analiz et ↗');link.href='https://lichess.org/'+g.id;link.target='_blank';link.rel='noopener noreferrer';card.append(link)
    }
    output.append(card);shown++;
   }
   if(!shown)output.append(node('p','muted','Görüntülenebilir herkese açık maç bulunamadı.'));
  }catch(error){output.append(node('p','muted','Lichess bağlantısı başarısız: '+error.message+'. Lichess erişim politikası veya tarayıcı CORS kısıtlaması nedeniyle istek engellenmiş olabilir.'))}
  finally{go.disabled=false}
 };
}

function lichessPlayerHub(){
 const view=$('view');view.replaceChildren(node('h2','','♟ Lichess Oyun Merkezim'),node('p','muted','Lichess kullanıcı adını girerek herkese açık son maçını, puanlarını ve analiz bağlantılarını gör. Oyun başlatmak için Lichess açılır. BARIDA hesabı ile Lichess hesabı henüz doğrulanmış biçimde eşleştirilmemiştir.'));
 const tools=node('div','assignment-form');tools.style.cssText='display:flex;flex-wrap:wrap;gap:10px;align-items:center';
 const username=node('input');username.placeholder='Lichess kullanıcı adın';username.maxLength=30;username.autocomplete='off';
 try{username.value=localStorage.getItem('barida_lichess_public_username')||''}catch{}
 const find=button('Son maçımı getir',()=>{},'btn gold');const play=node('a','btn gold','♟ Lichess üzerinde oyna ↗');play.href='https://lichess.org/';play.target='_blank';play.rel='noopener noreferrer';
 tools.append(username,find,play);view.append(tools);
 const result=node('div','assignment-list');view.append(result);
 find.onclick=async()=>{
  const name=username.value.trim();if(!/^[a-zA-Z0-9_-]{2,30}$/.test(name)){result.textContent='Geçerli bir Lichess kullanıcı adı yaz.';return}
  try{localStorage.setItem('barida_lichess_public_username',name)}catch{}
  find.disabled=true;result.textContent='Lichess verileri yükleniyor…';
  try{
   const [pr,gr]=await Promise.all([
    fetch('https://lichess.org/api/user/'+encodeURIComponent(name),{headers:{Accept:'application/json'}}),
    fetch('https://lichess.org/api/games/user/'+encodeURIComponent(name)+'?max=1&finished=true',{headers:{Accept:'application/x-ndjson'}})
   ]);
   if(!pr.ok)throw Error('Profil alınamadı ('+pr.status+')');
   const profile=await pr.json();if(!result.isConnected||section!=='lichess-player-hub')return;result.replaceChildren(lichessAthleteCard(profile,name));
   if(!gr.ok)throw Error('Maç geçmişi alınamadı ('+gr.status+')');
   const line=(await gr.text()).split('\n').find(x=>x.trim());if(!line){result.append(node('p','muted','Herkese açık tamamlanmış maç bulunamadı.'));return}
   const game=JSON.parse(line),white=game.players?.white?.user?.name||'Beyaz',black=game.players?.black?.user?.name||'Siyah';
   result.append(node('h3','','🏁 Son maçın'),node('p','muted',white+' - '+black+' · '+(game.speed||'')+' · '+(game.winner?game.winner+' kazandı':'Berabere / sonuç belirtilmedi')+' · '+(game.createdAt?new Date(game.createdAt).toLocaleString('tr-TR'):'')));
   if(/^[a-zA-Z0-9]{8,12}$/.test(game.id||'')){
    const watch=node('a','btn gold','Maçı izle / analiz et ↗');watch.href='https://lichess.org/'+game.id;watch.target='_blank';watch.rel='noopener noreferrer';result.append(watch);
    const analyse=node('a','btn gold','Analiz tahtasında aç ↗');analyse.href='https://lichess.org/'+game.id+'/analysis';analyse.target='_blank';analyse.rel='noopener noreferrer';result.append(analyse)
   }
  }catch(e){result.append(node('p','auth-error','Lichess isteği tamamlanamadı: '+e.message+'. Gerekirse Lichess sitesinde profilini doğrudan aç.'))}finally{find.disabled=false}
 };
 if(username.value)find.click()
}
function baridaFitInlineFrame(frame){
 if(!frame||!frame.isConnected)return;
 try{
  const doc=frame.contentDocument;if(!doc||!doc.body)return;
  doc.documentElement.dataset.academyTheme=document.documentElement.dataset.academyTheme||'dark';doc.documentElement.style.overflow='hidden';doc.body.style.overflow='hidden';
  const measure=()=>{if(!frame.isConnected)return;const main=doc.querySelector('main');const bottom=main?main.getBoundingClientRect().bottom:Math.max(...Array.from(doc.body.children).map(el=>el.getBoundingClientRect().bottom),0);const height=Math.ceil(bottom+2);if(height>100&&Math.abs(frame.getBoundingClientRect().height-height)>3)frame.style.height=Math.min(12000,height)+'px'};
  if(frame._baridaObserver)frame._baridaObserver.disconnect();
  frame._baridaObserver=new ResizeObserver(measure);
  frame._baridaObserver.observe(doc.body);
  const main=doc.querySelector('main');if(main)frame._baridaObserver.observe(main);
  measure();doc.fonts?.ready?.then(measure);
 }catch(e){console.warn('Inline content resize unavailable',e)}
}
function embedded(url,title){if(url==='/lichess'){const view=$('view');view.append(node('p','muted','Ortak Lichess tahtası, taşlar, sesler ve boyut kontrolleri.'));}const view=$('view');view.append(node('h2','',title));const description=node('p','muted',bi('Çalışmanı panelden ayrılmadan yapabilirsin. Tam ekran için aşağıdaki bağlantıyı kullan.','Practice without leaving your dashboard. Use the link below for full screen.'));const frame=node('iframe','academy-embed');frame.style.backgroundColor='#07111b';const puzzleInline=['tactics','coordinates','beginner','school','openings','rush','endgame','daily'].includes(section);if(puzzleInline){url+=(url.includes('?')?'&':'?')+'inline=1';frame.classList.add('academy-puzzle-inline');frame.setAttribute('scrolling','no');frame.style.cssText='display:block;width:100%;height:700px;min-height:0;border:0;border-radius:0;overflow:hidden;background:transparent;margin:0';frame.addEventListener('load',()=>baridaFitInlineFrame(frame));if(!window.baridaPuzzleResizeReady){window.baridaPuzzleResizeReady=true;window.addEventListener('message',e=>{if(e.origin!==location.origin||!['barida-puzzle-height','barida-coordinate-height','barida-inline-height'].includes(e.data?.type))return;document.querySelectorAll('iframe.academy-puzzle-inline').forEach(fr=>{if(fr.contentWindow===e.source)fr.style.height=Math.max(350,Math.min(12000,Number(e.data.height)||1150))+'px'})})}}frame.src=url;frame.title=title;frame.loading='lazy';frame.setAttribute('allowfullscreen','');const a=node('a','btn gold',bi('↗ Tam ekranda aç','↗ Open full screen'));a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(puzzleInline){description.remove();a.remove();view.append(frame)}else view.append(description,frame,a)}
function courseHeader(){const h=node('div','topline');h.append(node('h2','',t(2)),node('p','muted',data.completed.length+' / '+lessons.length+' '+t(22)));return h}
let lessonLevelFilter='all',lessonTopicFilter='all';
function courses(){const view=$('view');view.replaceChildren();view.append(node('h2','','♟ Hamle Atölyesi'),node('p','muted','Açılışlarını, hamle dizilerini ve oyunlarını kaydet. Paylaşılan çalışmaları ilk konumdan son hamleye kadar incele; antrenörünü takip et veya kendi fikirlerini dene.'));const frame=node('iframe','academy-embed academy-puzzle-inline');frame.id='studyFrame';frame.title='Barida Hamle Atölyesi';frame.style.cssText='display:block;width:100%;height:900px;min-height:0;border:0;background:transparent';frame.addEventListener('load',()=>baridaFitInlineFrame(frame));frame.src='study.html?v=20261024-live2&inline=1';view.append(frame);watchWorkshopLive(frame)}
function watchWorkshopLive(frame){if(!realUser||!authClient?.channel)return;const user=realUser.id;const refresh=()=>frame.contentWindow?.postMessage({type:'barida-study-live-refresh'},location.origin);const channel=authClient.channel('workshop-live-'+user+'-'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'academy_workshop_live',filter:'student_id=eq.'+user},refresh).subscribe();const leave=()=>{if(frame.isConnected)return;authClient.removeChannel(channel);if(realProfile?.role!=='student')authClient.rpc('academy_workshop',{p_action:'live_stop'}).catch(()=>{});window.removeEventListener('barida-section',leave)};window.addEventListener('barida-section',leave)}
window.addEventListener('message',async event=>{const frame=$('studyFrame'),msg=event.data;if(event.origin!==location.origin||event.source!==frame?.contentWindow||msg?.type!=='barida-study-request'||typeof msg.request!=='string'||msg.request.length>80)return;const reply=value=>{if(frame.isConnected)frame.contentWindow.postMessage({type:'barida-study-response',request:msg.request,...value},location.origin)};try{if(!realUser||!authClient)throw Error('Hesabına giriş yapmalısın. Yerel kayıtlarını kullanmaya devam edebilirsin.');if(!['context','list','get','save','share','unshare','delete','live_start','live_stop','live_status'].includes(msg.action))throw Error('Geçersiz işlem');const {data,error}=await authClient.rpc('academy_workshop',{p_action:msg.action,p_id:msg.id||null,p_payload:msg.payload||null,p_student:msg.student||null,p_cursor:Number(msg.cursor)||0,p_version:msg.version??null});if(error)throw error;reply({data})}catch(error){reply({error:error.message||'İşlem tamamlanamadı'})}});

function practice(){const view=$('view');view.append(node('h2','',t(3)),node('p','muted',bi('Gerçek satranç tahtasında 28 mat sorusu ve hamle denemeleri için ana çalışma alanını aç.','Open the main board for 28 mate exercises and legal move practice.')));const a=button(bi('♟ Tahtayı panelde aç','♟ Open board in dashboard'),()=>showSection('board'),'btn gold');view.append(a);view.append(button(bi('🧩 Taktik merkezine geç','🧩 Open tactics'),()=>showSection('tactics'),'btn gold'));const topics=node('div','tile-grid');[28,18,20,30,16,41].forEach((lessonIdx,i)=>{const v=name(lessonIdx);const tile=node('article','tile');tile.append(node('span','tile-icon',['♛','♚','♞','♙','♜','♝'][i]),node('h3','',v),node('p','muted',bi('İlgili çalışmaları çalış ve öğrendiklerini tahtada uygula.','Study the lessons, then practice on the board.')));tile.append(button(bi('Çalışmaya git','Open lesson'),()=>{selected=[28,18,20,30,16,41][i];showSection('courses')}));topics.append(tile)});view.append(topics)}
const PUZZLE_THEMES=[['mateIn1','👑 Tek hamlede mat'],['mateIn2','👑 İki hamlede mat'],['mateIn3','👑 Üç hamlede mat'],['mateIn4','👑 Dört hamlede mat'],['mateIn5','👑 Beş hamlede mat'],['backRankMate','♜ Arka yatay matı'],['smotheredMate','♞ Boğmaca matı'],['anastasiaMate','♚ Anastasia matı'],['hookMate','♖ Kanca matı'],['mate','♚ Karışık matlar'],['pin','📌 Açmaz'],['skewer','⚔ Şiş'],['fork','🍴 Çatal'],['discoveredAttack','⚡ Açarak saldırı'],['advantage','📈 Üstünlük'],['sacrifice','🔥 Feda']];
function assignmentProgress(a){if(!a.results||typeof a.results!=='object')a.results={};return Object.values(a.results).filter(Boolean).length}

function clubToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function assignmentDueValue(){const value=$('quickDueDate')?.value;return value?new Date(value+'T23:59:59+03:00').toISOString():null}
function editAssignmentDeadline(a){
 const dialog=node('dialog','assignment-delete-dialog');dialog.setAttribute('aria-label','Ödev süresi');dialog.append(node('h2','','Ödevin son tarihi'),node('p','',a.title));
 const label=node('label','','Son tarih (boş bırakırsanız süresiz)'),input=node('input');input.type='date';input.id='editAssignmentDueDate';input.value=a.due_at?new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(a.due_at)):'';label.append(input);const status=node('p','muted');status.setAttribute('role','status');
 const actions=node('div','assignment-delete-actions'),cancel=button('Vazgeç',()=>dialog.close(),'btn'),save=button('Kaydet',async()=>{save.disabled=true;try{const due=input.value?new Date(input.value+'T23:59:59+03:00').toISOString():null;const {error}=await authClient.rpc('barida_assignment_deadline',{p_assignment:a.id,p_due:due});if(error)throw error;dialog.close();await loadAssignmentCards($('view'))}catch(e){status.textContent=e.message;save.disabled=false}},'btn gold');actions.append(cancel,save);dialog.append(label,status,actions);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();input.focus();
}


let assignmentBulkChoices=[];
function assignmentTarget(value){if(value==='all')return{p_scope:'all',p_student:null,p_teacher:null,p_class:null};if(value?.startsWith('class:')){const parts=value.split(':');return{p_scope:'class',p_student:null,p_teacher:parts[1],p_class:decodeURIComponent(parts.slice(2).join(':'))}}return{p_scope:'single',p_student:value||null,p_teacher:null,p_class:null}}
async function assignmentChoices(){const {data:context,error}=await authClient.rpc('barida_assignment_targets');if(error)throw error;const groups=Array.isArray(context?.groups)?context.groups:[];assignmentBulkChoices=groups.map(g=>({id:'class:'+g.teacher_id+':'+encodeURIComponent(g.class_name),name:(realProfile?.role==='admin'?g.teacher_name+' · ':'')+g.class_name+' sınıfı · '+g.recipient_count+' sporcu',count:Number(g.recipient_count)}));assignmentBulkChoices.push({id:'all',name:realProfile?.role==='admin'?'Tüm aktif sporcular · Kulübün tamamı':'Tüm sporcularım',count:Number(context?.total??realRoster.length)});return assignmentBulkChoices}
async function sendClubAssignment(value,payload,request=crypto.randomUUID()){
 const target=assignmentTarget(value);if(target.p_scope==='single'&&realProfile?.role!=='admin'){if(!realRoster.some(s=>s.id===value))throw Error('Sporcu seç.');const {error}=await authClient.from('academy_assignments').insert({teacher_id:realUser.id,student_id:value,...payload});if(error)throw error;return{count:1}}
 if(payload.kind==='puzzle'&&!payload.puzzle_items?.length){const {data:used,error}=await authClient.rpc('barida_assignment_used',target);if(error)throw error;const items=await window.BaridaAssignmentBank.select({theme:payload.theme,min:payload.min_rating,max:payload.max_rating,count:payload.puzzle_count,exclude:used||[]});payload={...payload,puzzle_items:items,puzzle_count:items.length}}
 const {data:result,error}=await authClient.rpc('barida_assignment_batch',{p_request:request,...target,p_payload:payload});if(error)throw error;return result;
}

let assignmentSelectedStudent=null;
let assignmentTab='open';
async function realAssignments(){
 const view=$('view');view.replaceChildren(node('h2','','📝 Ödevler'));
 try{if(role==='teacher'){
  await loadTeacherStudents();if(section!=='assignments')return;
  const form=node('form','simple-assignment-form');form.id='quickAssignmentForm';
  const select=(id,label,options)=>{const wrap=node('label','',label),el=node('select');el.id=id;el.setAttribute('aria-label',label);for(const [value,text] of options){const opt=node('option','',text);opt.value=value;el.append(opt)}wrap.append(el);form.append(wrap);return el};
  const student=select('quickStudent','Sporcu / Sınıf',realRoster.map(s=>[s.id,s.name]));
  const choices=await assignmentChoices();if(section!=='assignments')return;const classes=node('optgroup');classes.label='Sınıfa toplu gönder';const everyone=node('optgroup');everyone.label='Genel gönderim';for(const choice of choices){const option=node('option','',choice.name);option.value=choice.id;option.dataset.count=String(choice.count);(choice.id==='all'?everyone:classes).append(option)}if(classes.children.length)student.append(classes);student.append(everyone);if(assignmentSelectedStudent&&[...student.options].some(o=>o.value===assignmentSelectedStudent))student.value=assignmentSelectedStudent;
  const recipientCount=node('small');recipientCount.id='quickRecipientCount';recipientCount.setAttribute('aria-live','polite');recipientCount.style.cssText='grid-row:3;font-size:12px';student.parentElement.append(recipientCount);const recipientPreview=()=>{const count=Number(student.selectedOptions[0]?.dataset.count??1);recipientCount.textContent=count+' sporcuya gönderilecek';};recipientPreview();student.addEventListener('change',recipientPreview);

  const theme=select('quickTheme','Konu',[['all','Karışık'],...PUZZLE_THEMES]);
  const level=select('quickLevel','Seviye',[['400-999','Çok kolay'],['400-1400','Kolay'],['1200-1900','Orta'],['1800-3000','Zor'],['2200-2599','Çok zor'],['2600-3000','Expert']]);
  const count=select('quickCount','Adet',[[1,'1'],[5,'5'],[10,'10'],[20,'20'],[50,'50']]);count.value='10';
  const due=node('input');due.type='date';due.id='quickDueDate';due.min=clubToday();due.value='';const dueLabel=node('label','','Son tarih (isteğe bağlı)');dueLabel.append(due);dueLabel.style.cssText='grid-column:1/-1;grid-row:3;max-width:240px';form.append(dueLabel);
  const send=button('⚡ Seç ve gönder',()=>{},'btn gold');send.id='quickSend';send.type='submit';send.disabled=!realRoster.length;form.append(send);const status=node('p','quick-assignment-status','');status.id='quickAssignmentStatus';status.setAttribute('role','status');
  let pendingSend=null;
  form.onsubmit=async e=>{e.preventDefault();send.disabled=true;const destination=student.value,controls=[...form.querySelectorAll('select,input')];controls.forEach(el=>el.disabled=true);status.textContent='Sorular seçiliyor…';try{if(!destination)throw Error('Sporcu veya sınıf seç.');const [min,max]=level.value.split('-').map(Number),target=assignmentTarget(destination);const signature=JSON.stringify([destination,theme.value,min,max,count.value,due.value,topicPicker.state()]);
   if(!pendingSend||pendingSend.signature!==signature){const usedResult=target.p_scope==='single'&&realProfile?.role!=='admin'?await authClient.rpc('academy_workshop',{p_action:'used_puzzles',p_student:destination}):await authClient.rpc('barida_assignment_used',target);if(usedResult.error)throw usedResult.error;
    const items=await window.BaridaAssignmentBank.select({theme:theme.value,min,max,count:Number(count.value),exclude:usedResult.data||[],...topicPicker.state()});
    const title=topicPicker.name().slice(0,105)+' · '+items.length+' soru';pendingSend={signature,request:crypto.randomUUID(),target:destination,payload:{title,kind:'puzzle',theme:theme.value,puzzle_count:items.length,min_rating:min,max_rating:max,instructions:'',puzzle_items:items,due_at:assignmentDueValue()}};
   }
   const result=await sendClubAssignment(pendingSend.target,pendingSend.payload,pendingSend.request);assignmentSelectedStudent=pendingSend.target;pendingSend=null;status.textContent='✓ Gönderildi · '+result.count+' sporcu';assignmentTab='open';await loadAssignmentCards(view);
  }catch(error){status.textContent=error.message||'Gönderilemedi.'}finally{controls.forEach(el=>el.disabled=false);topicPicker.refresh()}};
  view.append(form,status);send.disabled=true;const topicPicker=await window.BaridaPuzzleTopics.mount({theme,level,count,form,send,canSend:()=>!!student.value&&student.selectedOptions[0]?.dataset.count!=='0'});student.addEventListener('change',topicPicker.refresh);
  const custom=node('details','assignment-custom-tools');custom.id='assignmentCustomTools';custom.append(node('summary','','♟ Kendi sorum'));const body=node('div');body.id='assignmentCustomBody';custom.append(body);view.append(custom);custom.addEventListener('toggle',()=>{if(custom.open&&!body.dataset.loaded){body.dataset.loaded='true';customAssignmentEditor()}});
 }
 await loadAssignmentCards(view);watchAssignmentUpdates(view);
 }catch(e){view.append(node('p','auth-error',e.message||'Ödevler yüklenemedi.'))}
}
function watchAssignmentUpdates(view){let busy=false;const refresh=async()=>{if(!realUser||section!=='assignments'||!view.isConnected){leave();return}if(busy||document.hidden||window.BaridaAppActive===false||!navigator.onLine)return;busy=true;try{await loadAssignmentCards(view)}catch(e){console.warn('Ödev güncellemesi:',e.message)}finally{busy=false}};
 const timer=setInterval(refresh,4000);let channel;if(authClient?.channel){const filter=(role==='teacher'?'teacher_id':'student_id')+'=eq.'+realUser.id;channel=authClient.channel('assignments-'+realUser.id+'-'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'academy_assignments',filter},refresh).subscribe()}
 const resume=()=>{if(!document.hidden)refresh()};document.addEventListener('visibilitychange',resume);window.addEventListener('barida-app-state',resume);window.addEventListener('online',refresh);
 const leave=()=>{if(section==='assignments'&&realUser&&view.isConnected)return;clearInterval(timer);if(channel)authClient.removeChannel(channel);document.removeEventListener('visibilitychange',resume);window.removeEventListener('barida-app-state',resume);window.removeEventListener('online',refresh);window.removeEventListener('barida-section',leave)};window.addEventListener('barida-section',leave);
}
async function customAssignmentEditor(){
 const view=$('assignmentCustomBody');view.replaceChildren();
 try{
  if(role==='teacher'){
   await loadTeacherStudents();if(section!=='assignments')return;
   await renderPreparedQuestions(view);const form=node('form','assignment-form');form.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;padding:22px;border:1px solid #9573a0;border-radius:18px;background:#192338';
   const label=(name,control)=>{const wrap=node('label','',name);wrap.style.cssText='display:grid;gap:7px;color:#fff';wrap.append(control);return wrap};
   const student=node('select');student.required=true;[...realRoster.map(st=>({id:st.id,name:st.name})),...await assignmentChoices()].forEach(st=>{const o=node('option','',st.name);o.value=st.id;student.append(o)});if(assignmentSelectedStudent&&realRoster.some(st=>st.id===assignmentSelectedStudent))student.value=assignmentSelectedStudent;
   const groups=[
    ['mat','👑 Mat Akademisi',['mateIn1','mateIn2','mateIn3','mateIn4','mateIn5','mate','backRankMate','smotheredMate','anastasiaMate','hookMate']],
    ['tactic','⚔ Taktik ve Kombinasyon',['fork','pin','skewer','discoveredAttack','sacrifice','deflection','attraction','interference','clearance','xRayAttack','doubleCheck','trappedPiece','hangingPiece','capturingDefender']],
    ['endgame','♙ Oyun Sonu',['endgame','pawnEndgame','rookEndgame','bishopEndgame','knightEndgame','queenEndgame','queenRookEndgame','promotion','underPromotion']],
    ['advantage','📈 Üstünlük ve Strateji',['advantage','crushing','equality','defensiveMove','quietMove','zugzwang','intermezzo','exposedKing','kingsideAttack','queensideAttack','attackingF2F7','advancedPawn']],
    ['opening','♟ Açılış ve Gelişim',['opening','middlegame','development','center','castling','openingTrap']],
    ['mixed','🎲 Karışık Uygulama',['fork','pin','skewer','mateIn1','mateIn2','endgame','advantage','sacrifice']]
   ];
   const category=node('select');groups.forEach(([id,name])=>{const o=node('option','',name);o.value=id;category.append(o)});
   const theme=node('select');
   const themeNames=new Map([...PUZZLE_THEMES,['deflection','Saptırma'],['attraction','Çekme'],['interference','Araya girme'],['clearance','Hat açma'],['xRayAttack','X ışını saldırısı'],['doubleCheck','Çifte şah'],['trappedPiece','Hapsolmuş taş'],['hangingPiece','Boştaki taş'],['capturingDefender','Savunucuyu yok etme'],['pawnEndgame','Piyon oyun sonu'],['rookEndgame','Kale oyun sonu'],['bishopEndgame','Fil oyun sonu'],['knightEndgame','At oyun sonu'],['queenEndgame','Vezir oyun sonu'],['queenRookEndgame','Vezir-kale oyun sonu'],['promotion','Terfi'],['underPromotion','Eksik terfi'],['crushing','Büyük üstünlük'],['equality','Eşitliği koruma'],['defensiveMove','Savunma hamlesi'],['quietMove','Sessiz hamle'],['zugzwang','Zugzwang'],['intermezzo','Ara hamle'],['exposedKing','Açıkta şah'],['kingsideAttack','Şah kanadı saldırısı'],['queensideAttack','Vezir kanadı saldırısı'],['attackingF2F7','f2/f7 saldırısı'],['advancedPawn','İlerlemiş piyon'],['opening','Açılış'],['middlegame','Oyun ortası'],['development','Gelişim'],['center','Merkez'],['castling','Rok'],['openingTrap','Açılış tuzağı']]);
   const populateThemes=()=>{theme.replaceChildren();const group=groups.find(x=>x[0]===category.value)||groups[0];for(const key of group[2]){const o=node('option','',themeNames.get(key)||key);o.value=key;theme.append(o)}};
   category.onchange=populateThemes;populateThemes();
   const count=node('select');[10,20,50,100,200,500,1000].forEach(n=>{const o=node('option','',n+' farklı konum');o.value=n;count.append(o)});
   const difficulty=node('select');[['400-1000','🌱 Başlangıç'],['800-1400','🟢 Kolay'],['1200-1800','🟡 Orta'],['1600-2300','🟠 Zor'],['2000-3000','🔴 Uzman'],['2300-3000','👑 Usta']].forEach(([v,n])=>{const o=node('option','',n+' ('+v+' Elo)');o.value=v;difficulty.append(o)});
   const instructions=node('textarea');instructions.placeholder='Sporcuya yönergeler (isteğe bağlı)';instructions.maxLength=1000;
   const title=node('input');title.placeholder='Ödev başlığı (boş bırakılırsa otomatik oluşturulur)';title.maxLength=120;
   const assignmentKind=node('select');assignmentKind.id='assignmentKind';[['puzzle','🎲 Otomatik rastgele konumlar'],['position','♟ Serbest tahtada kendi sorumu hazırla']].forEach(([value,label])=>{const o=node('option','',label);o.value=value;assignmentKind.append(o)});
   const manualWrap=node('div','');manualWrap.style.cssText='grid-column:1/-1;display:grid;gap:10px';manualWrap.hidden=true;
   const manualInfo=node('p','muted','');
   const manualFrame=node('iframe','academy-embed');manualFrame.id='customQuestionFrame';manualFrame.title='Antrenörün serbest satranç tahtası';manualFrame.loading='lazy';manualFrame.style.cssText='width:100%;min-height:820px;border:1px solid #c59b61;border-radius:14px';
   const manualStatus=node('p','muted','Henüz soru aktarılmadı.');
   let manualPosition=null;
   manualWrap.append(manualInfo,manualFrame,manualStatus);
   const onCustomBoard=e=>{if(e.origin!==location.origin||e.source!==manualFrame.contentWindow||e.data?.type!=='barida-custom-board-created')return;if(typeof e.data.fen!=='string'||typeof e.data.solution!=='string')return;manualPosition={fen:e.data.fen,solution:e.data.solution};manualStatus.textContent='✓ Soru hazır: '+manualPosition.solution};
   window.addEventListener('message',onCustomBoard);
   const switchKind=()=>{const custom=assignmentKind.value==='position';submit.textContent=custom?'＋ Soruyu sporcuya gönder':'＋ Otomatik konumlu ödev oluştur';manualWrap.hidden=!custom;for(const el of [category,theme,count,difficulty])el.parentElement.hidden=custom;preview.hidden=custom;previewButton.hidden=custom;if(custom&&!manualFrame.src)manualFrame.src='custom-homework-board.html?v=20261025-clean3'};
   assignmentKind.value='position';assignmentKind.hidden=true;assignmentKind.onchange=switchKind;
   const preview=node('div','');preview.style.cssText='grid-column:1/-1;display:grid;gap:12px';
   const previewText=node('p','muted','');preview.append(previewText);
   const previewButton=button('♟ Örnek konumları tahtada önizle',()=>{},'btn small');
   const frame=node('iframe','academy-embed');frame.title='Ödev soruları önizleme tahtası';frame.loading='lazy';frame.hidden=true;frame.style.cssText='width:100%;min-height:760px;border:1px solid #c59b61;border-radius:14px';
   previewButton.onclick=()=>{frame.src='puzzles.html?'+new URLSearchParams({theme:theme.value,level:'all'});frame.hidden=false;preview.append(frame)};
   const updateSummary=()=>{previewText.textContent='Seçim: '+(themeNames.get(theme.value)||theme.value)+' · '+count.value+' rastgele konum · '+difficulty.options[difficulty.selectedIndex].text+'. Sorular mevcut doğrulanmış bulmaca havuzundan seçilir.'};
   [category,theme,count,difficulty].forEach(el=>el.addEventListener('change',updateSummary));updateSummary();
   form.append(label('Sporcu',student),assignmentKind,label('Çalışma kategorisi',category),label('Uygulamalı konu',theme),label('Soru sayısı',count),label('Zorluk derecesi',difficulty),label('Ödev başlığı',title),label('Sporcuya açıklama',instructions),previewButton,preview,manualWrap);
   const submit=button('＋ Otomatik konumlu ödev oluştur',()=>{},'btn gold');submit.type='submit';form.append(submit);switchKind();
   const msg=node('p','muted','');view.append(form,msg);
   form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;msg.textContent='Ödev hazırlanıyor…';try{
    if(!realRoster.length)throw Error('Önce sınıfa sporcu ekleyin.');
    const [min_rating,max_rating]=difficulty.value.split('-').map(Number);
    const selectedTheme=theme.value;
    const generatedTitle=title.value.trim()||(themeNames.get(selectedTheme)||selectedTheme)+' · '+count.value+' konum';
    if(assignmentKind.value==='position')manualPosition=manualFrame.contentWindow.BaridaCustomQuestion.read();const custom=assignmentKind.value==='position';await sendClubAssignment(student.value,{title:custom?(title.value.trim()||'Antrenörün özel satranç sorusu'):generatedTitle,kind:custom?'position':'puzzle',theme:custom?'custom':selectedTheme,puzzle_count:custom?1:Number(count.value),min_rating,max_rating,fen:custom?manualPosition.fen:null,solution_uci:custom?manualPosition.solution:null,instructions:instructions.value.trim(),due_at:assignmentDueValue()});
    msg.textContent=custom?'✓ Serbest tahta sorusu sporcuya atandı.':'✓ '+count.value+' konumluk ödev sporcu hesabına atandı. Sorular çözüm sırasında seçilen tema ve seviyeden rastgele yüklenir.';assignmentSelectedStudent=student.value;await loadAssignmentCards($('view'))
   }catch(err){msg.textContent='Ödev oluşturulamadı: '+err.message}finally{submit.disabled=false}};
  }
  await loadAssignmentCards($('view'));
 }catch(e){view.append(node('p','auth-error','Ödevler yüklenemedi: '+e.message))}
}
async function renderPreparedQuestions(view){view=$('assignmentCustomBody')||view;
 if(!realUser||!['teacher','admin'].includes(realProfile?.role))return;
 view.querySelector('#preparedQuestions')?.remove();const box=node('section','assignment-list');box.id='preparedQuestions';box.append(node('h3','','📚 Hazırladığım Sorular'));view.append(box);
 try{const {data,error}=await authClient.from('academy_workshop_studies').select('id,payload,version,updated_at').eq('owner_id',realUser.id).order('updated_at',{ascending:false}).limit(100);if(error)throw error;
 const rows=(data||[]).filter(r=>r.payload?.kind==='custom-question');if(!rows.length)box.append(node('p','muted','Henüz kaydedilmiş soru yok. Serbest tahtada hazırlayıp antrenör paneline aktarabilirsin.'));
 for(const row of rows){const card=node('article','assignment-card');card.append(node('strong','',row.payload.title),node('p','muted',new Date(row.updated_at).toLocaleString('tr-TR')));card.append(button('♟ Soruyu aç / sporcuya gönder',()=>{const select=$('assignmentKind');if(!select)return;select.value='position';select.dispatchEvent(new Event('change'));const frame=$('customQuestionFrame');const send=()=>frame.contentWindow.postMessage({type:'barida-edit-custom-question',question:row},location.origin);if(frame.contentDocument?.readyState==='complete'&&frame.contentWindow?.BaridaCustomQuestion)send();else frame.addEventListener('load',send,{once:true});frame.scrollIntoView({behavior:'smooth',block:'start'})},'btn gold'));box.append(card)}
 }catch(e){box.append(node('p','auth-error','Sorular yüklenemedi: '+e.message))}
}
window.addEventListener('message',async e=>{
 const frame=$('customQuestionFrame'),m=e.data;if(e.origin!==location.origin||e.source!==frame?.contentWindow||m?.type!=='barida-question-request'||typeof m.request!=='string')return;
 const reply=value=>{if(frame.isConnected)frame.contentWindow.postMessage({type:'barida-question-response',request:m.request,...value},location.origin)};
 try{if(!realUser||!authClient||!['teacher','admin'].includes(realProfile?.role))throw Error('Antrenör oturumu gerekli.');
 if(m.action==='context'){await loadTeacherStudents();reply({data:[...realRoster.map(s=>({id:s.id,name:s.name})),...await assignmentChoices()]});return}
 if(!['save','send'].includes(m.action))throw Error('Geçersiz işlem');const q=m.question;
 if(!q||typeof q.fen!=='string'||!/^([a-h][1-8]){2}[qrbn]?$/.test(q.solution||''))throw Error('Önce konumu ve doğru hamleyi belirle.');
 const g=new frame.contentWindow.ChessAcademyEngine.ChessEngine(q.fen);if(!g.move({from:q.solution.slice(0,2),to:q.solution.slice(2,4),promotion:q.solution[4]}))throw Error('Çözüm hamlesi bu konumda geçerli değil.');
 const title=String(q.title||'Serbest tahta sorusu').trim().slice(0,100);const payload={title,fen:q.fen,moves:[],notes:'',kind:'custom-question',solution:q.solution};
 if(m.action==='save'){const {data,error}=await authClient.rpc('academy_workshop',{p_action:'save',p_id:q.id||null,p_payload:payload,p_cursor:0,p_version:q.version??null});if(error)throw error;reply({data});await renderPreparedQuestions($('view'));return}
 if(!realRoster.some(s=>s.id===m.student)&&!assignmentBulkChoices.some(s=>s.id===m.student))throw Error('Listeden bir sporcu veya sınıf seç.');
 const result=await sendClubAssignment(m.student,{title,kind:'position',theme:'custom',puzzle_count:1,min_rating:400,max_rating:3000,fen:q.fen,solution_uci:q.solution,instructions:'',due_at:assignmentDueValue()});reply({data:result});await loadAssignmentCards($('view'));
 }catch(error){reply({error:error.message||'Soru kaydedilemedi'})}
});
function confirmAssignmentDelete(){
 if(document.querySelector('.assignment-delete-dialog[open]'))return Promise.resolve(false);
 return new Promise(resolve=>{
  const dialog=node('dialog','assignment-delete-dialog');dialog.setAttribute('aria-labelledby','assignment-delete-title');
  const title=node('h2','','Ödev silinsin mi?');title.id='assignment-delete-title';
  const actions=node('div','assignment-delete-actions');
  const cancel=button('Vazgeç',()=>dialog.close('cancel'),'btn');cancel.autofocus=true;
  const remove=button('Sil',()=>dialog.close('delete'),'btn danger');
  actions.append(cancel,remove);dialog.append(title,actions);document.body.append(dialog);
  dialog.addEventListener('close',()=>{const confirmed=dialog.returnValue==='delete';dialog.remove();resolve(confirmed)},{once:true});
  dialog.showModal();cancel.focus();
 });
}
let assignmentLoadGeneration=0;
async function loadAssignmentCards(view){
 const owner=realUser?.id,generation=++assignmentLoadGeneration;if(!owner)return;
 const {data,error}=await authClient.from('academy_assignments').select('id,title,kind,theme,puzzle_count,min_rating,max_rating,fen,solution_uci,instructions,status,created_at,student_id,due_at').order('created_at',{ascending:false}).limit(100);
 if(realUser?.id!==owner||generation!==assignmentLoadGeneration||section!=='assignments'||!view.isConnected)return;
 if(error)throw error;const snapshot=JSON.stringify(data||[]),old=view.querySelector('#realAssignmentList');if(old?._snapshot===snapshot&&old.dataset.tab===assignmentTab)return;old?.remove();
 const assignments=data||[],list=node('section','assignment-list');list.id='realAssignmentList';list._snapshot=snapshot;list.dataset.tab=assignmentTab;
 const tabs=node('div','assignment-tabs');for(const [key,label] of [['open','Bekleyen'],['completed','Tamamlanan']]){const n=assignments.filter(a=>(a.status==='completed')===(key==='completed')).length;const tab=button(label+' ('+n+')',()=>{assignmentTab=key;loadAssignmentCards(view)},'btn'+(assignmentTab===key?' gold':''));tab.dataset.tab=key;tabs.append(tab)}list.append(tabs);
 const cards=node('div','assignment-list');list.append(cards);const empty=node('p','muted','');list.append(empty);
 const applyFilters=()=>{let n=0;for(const card of cards.children){card.hidden=(card.dataset.done==='true')!==(assignmentTab==='completed');if(!card.hidden)n++}empty.textContent=n?'':'Ödev yok.'};
 for(const a of assignments){const card=node('article',role==='teacher'?'assignment teacher-assignment':'assignment');card.dataset.assignmentId=String(a.id);card.dataset.done=String(a.status==='completed');if(a.due_at)card.title='Son tarih: '+new Date(a.due_at).toLocaleDateString('tr-TR');const st=realRoster.find(x=>x.id===a.student_id);card.append(node('h3','',a.title),node('p','muted',st?st.name:''));if(a.due_at&&role!=='teacher')card.append(node('p','muted','Son tarih: '+new Date(a.due_at).toLocaleDateString('tr-TR')));
  if(role==='teacher'){const deadline=button((a.due_at?'Son tarih: '+new Date(a.due_at).toLocaleDateString('tr-TR'):'Süresiz')+' · Düzenle',()=>editAssignmentDeadline(a),'assignment-deadline');deadline.style.cssText='display:block;border:0;background:transparent;color:inherit;font-family:inherit;font-size:12px;font-weight:500;text-decoration:underline;padding:5px 0;cursor:pointer;text-align:left';card.querySelector('h3').append(deadline)}
  if(role==='teacher'&&a.kind==='puzzle'){
   card.append(button('İncele',async()=>{
    const previous=view.querySelector('#academy-teacher-review');previous?.remove();
    const review=node('section','panel');review.id='academy-teacher-review';review.style.cssText='width:100%;max-width:1160px;box-sizing:border-box;margin:24px auto;padding:20px;border:2px solid #a98a55;border-radius:18px;background:#102331';
    review.append(node('h2','','📊 '+a.title+' · Sporcu incelemesi'));
    const close=button('✕ İncelemeyi kapat',()=>review.remove(),'btn small');review.append(close);
    const summary=node('p','muted','Sonuçlar yükleniyor…');review.append(summary);
    const layout=node('div','');layout.style.cssText='display:grid;grid-template-columns:minmax(240px,340px) minmax(380px,1fr);gap:18px;align-items:start';
    const answers=node('div','');answers.style.cssText='display:grid;gap:8px;max-height:680px;overflow:auto;padding:10px;background:#172d3c;border-radius:12px';
    const boardPanel=node('div','');boardPanel.style.cssText='min-width:0;width:100%;';
    boardPanel.append(node('p','muted','Soldan bir soru seçerek tahtasını ve çözüm hamlelerini görüntüleyin.'));
    layout.append(answers,boardPanel);review.append(layout);
    const list=view.querySelector('#realAssignmentList');if(list)list.after(review);else view.append(review);
    const mq=window.matchMedia('(max-width:850px)');const adapt=()=>layout.style.gridTemplateColumns=mq.matches?'minmax(0,1fr)':'minmax(240px,340px) minmax(0,1fr)';adapt();mq.addEventListener?.('change',adapt);
    review.scrollIntoView({behavior:'smooth',block:'start'});
    try{
     const {data,error}=await authClient.rpc('get_academy_assignment_progress',{p_assignment_id:a.id});if(error)throw error;
     const items=data.items||[],completed=items.filter(x=>x.finished!==false),solved=completed.filter(x=>x.success).length,skipped=completed.length-solved;
     summary.textContent=completed.length+'/'+a.puzzle_count+' tamamlanan · '+solved+' doğru · '+skipped+' boş · '+items.reduce((n,x)=>n+(Number(x.wrongMoves)||0),0)+' yanlış hamle';
     if(!items.length)answers.append(node('p','muted','Sporcu henüz bu ödeve başlamadı.'));
     for(const [i,item] of items.entries()){
      const n=Number(item.wrongMoves)||0,done=item.finished!==false;
      const label=(i+1)+'. Soru #'+item.id+' · '+(item.success?'✓ Doğru':done?'⏭ Boş bırakıldı':'⏳ Devam ediyor')+' · '+n+' yanlış';
      const pick=button(label,()=>{boardPanel.replaceChildren();const heading=node('h3','','♟ Soru #'+item.id);const meta=node('p','muted',(item.success?'Doğru çözüldü':done?'Boş bırakıldı':'Henüz tamamlanmadı')+' · '+n+' yanlış hamle');const f=node('iframe','');f.src='puzzles.html?reviewPuzzle='+encodeURIComponent(item.id);f.title='Soru #'+item.id+' inceleme tahtası';f.style.cssText='display:block;width:100%;height:770px;max-width:760px;border:0;border-radius:12px;background:#0c1c27';boardPanel.append(heading,meta);const toolsRow=node('div','');toolsRow.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:10px 0';toolsRow.append(button('✓ Doğru çözüm',()=>{f.src='puzzles.html?reviewPuzzle='+encodeURIComponent(item.id)},'btn small'));boardPanel.append(toolsRow,f);if(n)authClient.rpc('get_academy_assignment_wrong_moves',{p_assignment_id:a.id,p_puzzle_id:item.id}).then(({data,error})=>{if(!boardPanel.contains(toolsRow))return;if(error){toolsRow.append(node('span','muted','Hamleler yüklenemedi'));return}for(const mistake of data||[]){const b=button(String(mistake.attempt),()=>{const params=new URLSearchParams({reviewPuzzle:item.id,reviewFen:mistake.fen,reviewMove:mistake.move});f.src='puzzles.html?'+params.toString()},'btn small');b.title=mistake.attempt+'. yanlış: '+mistake.move;toolsRow.append(b)}if(!data?.length)toolsRow.append(node('span','muted','Eski yanlış hamlelerin konum kaydı yok.'))});if(mq.matches)boardPanel.scrollIntoView({behavior:'smooth',block:'start'})},'btn small');pick.style.cssText='text-align:left;white-space:normal;padding:12px';answers.append(pick);
     }
    }catch(err){summary.textContent='İnceleme yüklenemedi: '+err.message}
   },'btn small'));
  }
    if(role==='teacher')card.append(button('×',async()=>{if(!await confirmAssignmentDelete())return;const {error}=await authClient.from('academy_assignments').delete().eq('id',a.id);if(error)alert(error.message);else loadAssignmentCards(view)},'btn small'));
  else if(a.kind==='puzzle')card.append(button(a.status==='completed'?'✓ Tamamlandı':'▶ Çöz',()=>{view.querySelector('#assignment-puzzle-frame')?.remove();const p=new URLSearchParams({assignment:String(a.id),theme:a.theme,target:String(a.puzzle_count),minRating:String(a.min_rating),maxRating:String(a.max_rating)});const frame=node('iframe','academy-embed');frame.id='assignment-puzzle-frame';frame.src='puzzles.html?v=20261025-integration&'+p;const payload=Promise.all([authClient.rpc('get_academy_assignment_progress',{p_assignment_id:a.id}),Array.isArray(a.puzzle_items)?Promise.resolve({data:{puzzle_items:a.puzzle_items}}):authClient.from('academy_assignments').select('puzzle_items').eq('id',a.id).single()]).then(async([pr,qr])=>{if(pr.error)throw pr.error;if(qr.error)throw qr.error;const puzzles=qr.data?.puzzle_items||[];const other=puzzles.length?{data:[]}:await authClient.rpc('get_academy_other_assignment_puzzles',{p_assignment_id:a.id});if(other.error)throw other.error;return{items:pr.data?.items||[],puzzles,otherIds:other.data||[]}});payload.catch(()=>{});const initialize=async()=>{try{const data=await payload;if(!frame.isConnected)return;frame.contentWindow?.postMessage({type:'chess-academy-assignment-progress-init',assignmentId:a.id,...data},location.origin);progress.textContent=data.items.filter(x=>x.finished!==false).length+'/'+a.puzzle_count}catch(err){progress.textContent='İlerleme yüklenemedi: '+err.message}};const ready=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==='barida-assignment-ready')initialize()};window.addEventListener('message',ready);frame.addEventListener('load',()=>{initialize();window.removeEventListener('message',ready)},{once:true});frame.style.cssText='width:100%;min-height:800px;border:1px solid #b28b65;border-radius:14px';frame.title=a.title;view.append(frame);const progress=node('p','muted','');progress.id='assignment-progress-live';view.append(progress);frame.scrollIntoView({behavior:'smooth'})},'btn gold'));
  else card.append(button('▶ Çöz',()=>{view.querySelector('#assignment-puzzle-frame')?.remove();const frame=node('iframe','academy-embed');frame.id='assignment-puzzle-frame';frame.src='custom-homework-board.html?v=20261025-clean3&mode=student';frame.title='Antrenör sorusu';frame.style.cssText='width:100%;min-height:800px;border:1px solid #b28b65;border-radius:14px';view.append(frame);frame.addEventListener('load',()=>frame.contentWindow.postMessage({type:'barida-load-custom-board',fen:a.fen},location.origin));const message=node('p','muted','Tahtada doğru hamleyi yap.');view.append(message);const handler=async e=>{if(!frame.isConnected){window.removeEventListener('message',handler);return}if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='barida-custom-board-answer')return;try{const {data,error}=await authClient.rpc('submit_academy_custom_board_answer',{p_assignment_id:a.id,p_move:e.data.move});if(error)throw error;message.textContent=data?'✓ Tamamlandı':'Tekrar dene';if(data)loadAssignmentCards(view)}catch(err){message.textContent='Yanıt kaydedilemedi: '+err.message}};window.addEventListener('message',handler);frame.scrollIntoView({behavior:'smooth'})},'btn gold'));
  cards.append(card);
 }applyFilters();view.append(list)
}

window.addEventListener('message',async e=>{
 if(e.origin!==location.origin||!realUser||role!=='student'||e.data?.type!=='chess-academy-assignment-claim')return;
 const m=e.data,f=$('assignment-puzzle-frame');if(!f||e.source!==f.contentWindow||!/^[-a-zA-Z0-9]{1,32}$/.test(m.puzzleId||'')||!/^[0-9a-f-]{36}$/i.test(m.assignmentId||'')||typeof m.requestId!=='string')return;
 const {data,error}=await authClient.rpc('claim_academy_assignment_puzzle',{p_assignment_id:m.assignmentId,p_puzzle_id:m.puzzleId});
 f.contentWindow?.postMessage({type:'chess-academy-assignment-claim-ack',assignmentId:m.assignmentId,puzzleId:m.puzzleId,requestId:m.requestId,ok:!error&&data===true},location.origin);
});
const academyMistakeQueues=new Map();
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!realUser||role!=='student'||e.data?.type!=='chess-academy-assignment-mistake')return;
 const msg=e.data,frame=$('assignment-puzzle-frame');
 if(!frame||e.source!==frame.contentWindow||typeof msg.assignmentId!=='string'||!/^[0-9a-f-]{36}$/i.test(msg.assignmentId)||typeof msg.puzzleId!=='string'||!/^[-a-zA-Z0-9]{1,32}$/.test(msg.puzzleId))return;
 const prev=academyMistakeQueues.get(msg.assignmentId)||Promise.resolve();
 const pending=prev.catch(()=>{}).then(async()=>{const {error}=await authClient.rpc('record_academy_assignment_mistake',{p_assignment_id:msg.assignmentId,p_puzzle_id:msg.puzzleId,p_fen:typeof msg.fen==='string'?msg.fen:'',p_move:typeof msg.move==='string'?msg.move:''});if(error)throw error});
 academyMistakeQueues.set(msg.assignmentId,pending);
 pending.catch(err=>{const progress=$('assignment-progress-live');if(progress)progress.textContent='Yanlış hamle kaydedilemedi: '+err.message});
});
window.addEventListener('message',async e=>{
 if(e.origin!==location.origin||!realUser||role!=='student'||e.data?.type!=='chess-academy-assignment-result')return;
 const msg=e.data;const frame=$('assignment-puzzle-frame');if(!frame||e.source!==frame.contentWindow||typeof msg.assignmentId!=='string'||!/^[0-9a-f-]{36}$/i.test(msg.assignmentId)||typeof msg.puzzleId!=='string'||!/^[-a-zA-Z0-9]{1,32}$/.test(msg.puzzleId)||typeof msg.success!=='boolean')return;
 try{
  await (academyMistakeQueues.get(msg.assignmentId)||Promise.resolve()).catch(()=>{});
  const {data,error}=await authClient.rpc('record_academy_assignment_attempt',{p_assignment_id:msg.assignmentId,p_puzzle_id:msg.puzzleId,p_success:msg.success});
  if(error)throw error;
  refreshResultCounters().catch(()=>{});
  frame.contentWindow?.postMessage({type:'chess-academy-assignment-progress-ack',assignmentId:msg.assignmentId,puzzleId:msg.puzzleId,success:msg.success,total:data,ok:true},location.origin);
  const progress=$('assignment-progress-live');if(progress)progress.textContent='Kaydedilen soru: '+data;
  if(section==='assignments'){loadAssignmentCards($('view')).catch(()=>{})}
 }catch(error){frame.contentWindow?.postMessage({type:'chess-academy-assignment-progress-ack',assignmentId:msg.assignmentId,puzzleId:msg.puzzleId,ok:false},location.origin);const progress=$('assignment-progress-live');if(progress)progress.textContent='Ödev ilerlemesi kaydedilemedi: '+error.message}
});
window.addEventListener('message',e=>{if(e.origin!==location.origin||role!=='student'||e.data?.type!=='chess-academy-assignment-close')return;const frame=$('assignment-puzzle-frame');if(!frame||e.source!==frame.contentWindow)return;frame.remove();$('assignment-progress-live')?.remove();if(section==='assignments'){const view=$('view');loadAssignmentCards(view).catch(err=>console.error('Ödevler yenilenemedi',err))}});
function assignments(){const view=$('view');view.append(node('h2','','📚 Tematik Satranç Ödevleri'));const target=role==='teacher'?studentData(teacherStudent):data;
if(role==='teacher'){view.append(node('p','muted','Sporcu: '+roster.find(x=>x.id===teacherStudent).name+' · Lichess CC0 bulmacalarından temaya ve Elo aralığına göre ödev oluştur.'));const form=node('form','assignment-form');const title=node('input');title.placeholder='Ödev başlığı';title.maxLength=80;title.required=true;const theme=node('select');for(const [id,label] of PUZZLE_THEMES){const o=node('option','',label);o.value=id;theme.append(o)}const count=node('select');for(const n of [3,5,10,15,20,30,50,75,100]){const o=node('option','',n+' bulmaca');o.value=n;count.append(o)}const difficulty=node('select');for(const [v,label] of [['400-1000','Başlangıç (400–1000)'],['800-1400','Kolay (800–1400)'],['1200-1800','Orta (1200–1800)'],['1600-2300','İleri (1600–2300)'],['2000-3000','Uzman (2000–3000)'],['2300-3000','Usta / Çok zor (2300–3000)']]){const o=node('option','',label);o.value=v;difficulty.append(o)}const submit=button('➕ Bulmaca ödevi oluştur',()=>{},'btn gold');submit.type='submit';form.append(title,theme,count,difficulty,submit);form.onsubmit=e=>{e.preventDefault();const [minRating,maxRating]=difficulty.value.split('-').map(Number);target.assignments.unshift({id:Date.now(),kind:'puzzle',title:title.value.trim(),theme:theme.value,target:Number(count.value),minRating,maxRating,results:{},createdAt:new Date().toISOString()});persist();render()};view.append(form,node('p','muted','Lichess CC0 bulmacaları haftalık otomatik veri senkronizasyonuyla güncellenir. İlk veri aktarımı GitHub Actions üzerinden çalıştırılmalıdır. Ödev oluşturulurken güncel içe aktarılmış veri havuzu kullanılır.'))}
else view.append(node('p','muted','Antrenörün seçtiği temadaki bulmacaları tahtada çöz. Her doğru ve ipucusuz çözüm ödev ilerlemene kaydedilir.'));
const list=node('div','assignment-list');if(!target.assignments.length)list.append(node('p','muted','Henüz ödev atanmadı.'));target.assignments.forEach(a=>{const card=node('article','assignment'),left=node('div');left.append(node('h3','',a.title));if(a.kind==='puzzle'){const solved=assignmentProgress(a),goal=Math.max(1,Number(a.target)||5);left.append(node('p','muted',(PUZZLE_THEMES.find(x=>x[0]===a.theme)?.[1]||a.theme)+' · '+a.minRating+'–'+a.maxRating+' Elo · '+solved+'/'+goal+' doğru'));if(solved>=goal)left.append(node('strong','','🏆 Tamamlandı'));card.append(left);if(role==='teacher')card.append(button('✕ Sil',()=>{target.assignments=target.assignments.filter(x=>x.id!==a.id);persist();render()},'btn small'));else{const b=button(solved>=goal?'✓ Tamamlandı':'▶ Ödevi çöz',()=>{const p=new URLSearchParams({assignment:String(a.id),theme:a.theme,target:String(goal-solved),minRating:String(a.minRating),maxRating:String(a.maxRating),maxLevel:String(studentLevel(data))});const old=document.getElementById('assignment-puzzle-frame');if(old)old.remove();const frame=node('iframe','academy-embed');frame.id='assignment-puzzle-frame';frame.src='puzzles.html?'+p;frame.style.cssText='display:block;width:100%;height:820px;min-height:680px;border:1px solid #c59b61;border-radius:14px;background:#0b1822';frame.title='Tematik ödev: '+a.title;frame.loading='eager';frame.setAttribute('allowfullscreen','');view.append(frame);const live=node('p','muted',solved+'/'+goal+' tamamlandı');live.id='assignment-progress-live';view.append(live);frame.scrollIntoView({behavior:'smooth',block:'start'})},'btn gold');b.disabled=solved>=goal;card.append(b)}}else{left.append(node('p','muted',name(a.lesson)));card.append(left);if(role==='teacher')card.append(button('✕',()=>{target.assignments=target.assignments.filter(x=>x.id!==a.id);persist();render()},'btn small'));else{const required=lessonMinLevel(a.lesson),unlocked=studentLevel(data)>=required;const b=button(unlocked?'Çalışmaya git':'🔒 Seviye '+required,()=>{if(unlocked){selected=a.lesson;showSection('courses')}},'btn small');b.disabled=!unlocked;card.append(b)}}list.append(card)});view.append(list);view.append(node('p','muted smallprint','Lichess açık bulmaca verisi (CC0). Bu önizlemede ödevler yalnızca aynı tarayıcıdaki yerel kayıtlara işlenir.'))}
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.data?.type!=='chess-academy-assignment-complete'||role!=='student')return;const id=Number(e.data.assignmentId);const a=data.assignments.find(x=>x.kind==='puzzle'&&x.id===id);if(!a||assignmentProgress(a)<a.target)return;const frame=document.getElementById('assignment-puzzle-frame');if(frame)frame.remove();const label=document.getElementById('assignment-progress-live');if(label)label.remove();showSection('assignments');});
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.data?.type!=='chess-academy-assignment-result'||role!=='student')return;const m=e.data;if(!Number.isSafeInteger(m.assignmentId)||typeof m.puzzleId!=='string'||!/^[-a-zA-Z0-9]{1,32}$/.test(m.puzzleId))return;const a=data.assignments.find(x=>x.kind==='puzzle'&&x.id===m.assignmentId&&x.theme===m.theme);if(!a||!m.success)return;if(assignmentProgress(a)>=a.target)return;a.results[m.puzzleId]=true;data.puzzleRating=Math.min(3000,studentRating(data)+12);persist();const card=$('view');const label=card?.querySelector('#assignment-progress-live');if(label)label.textContent=assignmentProgress(a)+'/'+a.target+' tamamlandı';if(assignmentProgress(a)>=a.target&&label)label.textContent='🏆 Ödev tamamlandı: '+a.target+'/'+a.target;});

let realRoster=[];

function openStudentPasswordDialog(student,afterSave){
 const previous=document.getElementById('baridaPasswordDialog');if(previous)previous.remove();
 const overlay=node('div','barida-password-overlay');overlay.id='baridaPasswordDialog';
 const dialog=node('section','barida-password-modal');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','baridaPasswordTitle');
 const title=node('h2','','🔐 Yeni sporcu şifresi');title.id='baridaPasswordTitle';
 const subtitle=node('p','',student.name+' için yeni bir şifre belirleyin.');
 const form=node('form','barida-password-form'),label=node('label','','Yeni şifre');
 const field=node('input');field.type='password';field.required=true;field.autocomplete='new-password';field.placeholder='Yeni şifre';label.append(field);
 const feedback=node('p','barida-password-feedback');feedback.setAttribute('role','status');
 const actions=node('div','barida-password-actions');
 const save=button('💾 Kaydet',()=>{},'btn gold');save.type='submit';
 const cancel=button('Vazgeç',()=>close(),'btn');cancel.type='button';
 const close=()=>{document.removeEventListener('keydown',keyHandler);overlay.remove()};
 const keyHandler=e=>{if(e.key==='Escape'){e.preventDefault();close()}};
 document.addEventListener('keydown',keyHandler);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 actions.append(cancel,save);form.append(label,feedback,actions);dialog.append(title,subtitle,form);overlay.append(dialog);document.body.append(overlay);
 form.onsubmit=async e=>{
  e.preventDefault();feedback.textContent='';
  if(!field.value){feedback.textContent='Şifre boş bırakılamaz.';return}
  save.disabled=true;cancel.disabled=true;field.disabled=true;save.textContent='Kaydediliyor…';
  try{
   await academyPasswordAction({action:'change',student_id:student.id,password:field.value});
   field.value='';close();alert('Sporcu şifresi başarıyla değiştirildi. Yeni şifreyi sporcuya güvenli şekilde iletin.');
   if(typeof afterSave==='function')afterSave();
  }catch(error){
   feedback.textContent=error.message||'Şifre değiştirilemedi. Lütfen yeniden deneyin.';
   save.disabled=false;cancel.disabled=false;field.disabled=false;save.textContent='💾 Kaydet';field.focus()
  }
 };
 field.focus();
}

async function academyPasswordAction(payload){
 const {data:{session}}=await authClient.auth.getSession();
 if(!session)throw Error('Oturum bulunamadı.');
 const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-student-password',{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG','authorization':'Bearer '+session.access_token},body:JSON.stringify(payload)});
 const result=await response.json();if(!response.ok)throw Error(result.error||'İşlem başarısız');return result;
}
async function loadTeacherStudents(){
 if(!realUser||!['teacher','admin'].includes(realProfile?.role))return;
 const owner=realUser.id,generation=sessionGeneration;const {data:rows,error}=await authClient.rpc('barida_club_roster');if(error)throw error;if(realUser?.id!==owner||sessionGeneration!==generation)return;realRoster=rows||[];
}
async function renderTeacherStudents(){
 const view=$('view');view.replaceChildren();const rosterToolbar=node('div','barida-roster-toolbar');rosterToolbar.append(node('h2','','👥 Sporcularım'),button('＋ Yeni sporcu kaydı',()=>openStudentRegistration(),'btn gold barida-roster-add'));view.append(rosterToolbar,node('p','muted','Yalnızca size atanmış gerçek sporcu hesapları gösterilir.'));
 try{
  await loadTeacherStudents();if(section!=='students')return;
  const {data:requests,error}=await authClient.from('student_password_requests').select('id,student_id,created_at').eq('teacher_id',realUser.id).eq('status','pending').order('created_at',{ascending:false});
  if(error)throw error;
  const pending=new Set((requests||[]).map(x=>x.student_id));
  if(pending.size)view.append(node('p','muted','🔔 '+pending.size+' sporcudan şifre değişikliği isteği var.'));
  if(!realRoster.length){view.append(node('p','muted','Henüz kayıtlı sporcunuz yok.'));return;}
  
/* 300 deterministic illustrated pawn portraits: 10 palettes x 10 outfits x 3 crowns. */
function baridaPawnAvatar(studentId){
 const id=String(studentId||'student');let hash=2166136261;for(let i=0;i<id.length;i++){hash=Math.imul(hash^id.charCodeAt(i),16777619)}const variant=(hash>>>0)%300;
 const palette=['#f6b938','#ffe1a0','#242a37','#f4b1ce','#a8ddf1','#c6a4fc','#d58d54','#f7e9d3','#66cbb4','#eaa76d'][variant%10];
 const outfit=['#d02f4c','#286ba9','#6546ab','#169781','#ed7c31','#37465f','#e6a91c','#a94b91','#507c34','#883c31'][Math.floor(variant/10)%10];
 const accent=['#ffe08a','#b7e9ff','#ffc0ed'][Math.floor(variant/100)];
 const accessory=['♛','✦','◆','★','♟','♞','✧','♜','✿','♕'][Math.floor(variant/10)%10];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="bg"><stop stop-color="${accent}"/><stop offset="1" stop-color="#152a38"/></radialGradient><radialGradient id="body" cx=".35" cy=".2" r=".9"><stop stop-color="#fff4d0"/><stop offset=".45" stop-color="${palette}"/><stop offset="1" stop-color="#65402c"/></radialGradient><linearGradient id="robe" x2="0" y2="1"><stop stop-color="${outfit}"/><stop offset="1" stop-color="#18232e"/></linearGradient></defs><rect width="100" height="100" rx="19" fill="url(#bg)"/><circle cx="79" cy="18" r="17" fill="#ffffff" opacity=".16"/><ellipse cx="50" cy="91" rx="37" ry="7" fill="#000" opacity=".32"/><path d="M18 90Q17 63 33 59H67Q83 63 82 90Z" fill="url(#robe)" stroke="#d4a95d" stroke-width="2.2"/><path d="M25 75L34 65M75 75L66 65" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="42" r="29" fill="url(#body)" stroke="#7c522f" stroke-width="1.7"/><ellipse cx="39" cy="43" rx="4.5" ry="6.8" fill="#15202c"/><ellipse cx="61" cy="43" rx="4.5" ry="6.8" fill="#15202c"/><circle cx="40" cy="41" r="1.8" fill="#fff"/><circle cx="62" cy="41" r="1.8" fill="#fff"/><ellipse cx="28" cy="53" rx="5" ry="3" fill="#ed7b88" opacity=".7"/><ellipse cx="72" cy="53" rx="5" ry="3" fill="#ed7b88" opacity=".7"/><path d="M43 56Q50 64 57 56" fill="none" stroke="#7e3032" stroke-width="2.5" stroke-linecap="round"/><path d="M27 22L22 7L38 14L50 3L62 14L78 7L73 22Z" fill="${accent}" stroke="#9b6b28" stroke-width="2"/><circle cx="50" cy="14" r="4" fill="${outfit}"/><circle cx="23" cy="7" r="3" fill="#fff4b6"/><circle cx="50" cy="3" r="3" fill="#fff4b6"/><circle cx="77" cy="7" r="3" fill="#fff4b6"/><text x="50" y="84" text-anchor="middle" font-size="15" font-weight="bold" fill="${accent}">${accessory}</text></svg>`;
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
}

  const grid=node('div','student-grid');
  for(const st of realRoster){
   const card=node('article','student-card'),d=st.progress||{};const schedule=button('📅 Antrenman günlerini ayarla',()=>{teacherStudent=st.id;showSection('student-detail')},'btn small');card.append(schedule);
   const avatar=node('div','avatar barida-pawn-avatar');const portrait=document.createElement('img');const avatarKey=String(st.id||'student');let avatarHash=2166136261;for(let ai=0;ai<avatarKey.length;ai++)avatarHash=Math.imul(avatarHash^avatarKey.charCodeAt(ai),16777619);const avatarNumber=String((avatarHash>>>0)%36+10).padStart(3,'0');portrait.src='assets/avatars/piyon-'+avatarNumber+'.webp?v=20261021-curated36';portrait.onerror=()=>{portrait.onerror=null;portrait.src=baridaPawnAvatar(st.id)};portrait.alt=st.name+' satranç piyonu avatarı';portrait.loading='lazy';avatar.append(portrait);const identity=node('div','barida-student-identity');identity.append(node('p','muted',(st.classes||[]).map(c=>c.class_name+' sınıfı').join(' · ')),node('h3','',st.name),node('p','muted','✓ '+(d.completed_lessons?.length||0)+' çalışma · '+(d.questions_answered||0)+' soru'));if(pending.has(st.id))identity.append(node('p','barida-password-alert','🔔 Şifre sıfırlama isteği bekliyor'));const head=node('div','barida-student-head');head.append(avatar,identity);card.append(head);
   
   card.append(button('Sporcu bilgilerini görüntüle →',()=>{teacherStudent=st.id;showSection('student-detail')},'btn gold'));card.append(button('🔑 Şifreyi değiştir',()=>openStudentPasswordDialog(st,()=>renderTeacherStudents()),'btn gold'));
   grid.append(card);
  }view.append(grid);
 }catch(error){view.append(node('p','auth-error','Sporcu listesi yüklenemedi: '+error.message))}
}

const attendanceDays=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
function attendanceDate(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function schedulePicker(selected=[]){const box=node('div','ca-schedule-days');attendanceDays.forEach((day,i)=>{const label=node('label','ca-schedule-day');const cb=node('input');cb.type='checkbox';cb.value=String(i);cb.checked=selected.includes(i);label.append(cb,node('span','',day));box.append(label)});return box}
function pickedSchedule(box){return [...box.querySelectorAll('input:checked')].map(x=>Number(x.value))}
async function attendanceRPC(name,params){const {data,error}=await authClient.rpc('academy_attendance_'+name,params);if(error)throw error;return data}
const attendanceMarks = [
 ['present', '✓ Geldi', '✓ Gelenler', 'geldi'],
 ['absent', '✕ Gelmedi', '✕ Gelmeyenler', 'gelmedi'],
 ['excused', '◌ İzinli', '◌ İzinliler', 'izinli']
];
async function renderAttendance(){
 const view=$('view'), admin=realProfile?.role==='admin';
 view.classList.add('ca-attendance-view');
 view.replaceChildren(node('h2','','📅 Sınıf Yoklaması'),
  node('p','muted','Tarihi ve sınıfı seçin. Liste, sporcuların haftalık antrenman günlerine göre hazırlanır.'));
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
 const tools=node('div','ca-attendance-tools'), date=node('input'), classSelect=node('select');
 date.type='date';
 date.value=today;
 date.max=today;
 date.setAttribute('aria-label','Yoklama tarihi');
 classSelect.setAttribute('aria-label','Yoklama sınıfı');
 const moveDate=offset=>{
  const day=new Date((date.value||today)+'T12:00:00');
  day.setDate(day.getDate()+offset);
  const value=attendanceDate(day);
  if(value<=today){date.value=value;load()}
 };
 const prev=button('Önceki gün',()=>moveDate(-1),'btn small');
 const next=button('Sonraki gün',()=>moveDate(1),'btn small');
 const classLabel=node('label','','Sınıf ');
 classLabel.append(classSelect);
 tools.append(prev,date,next,classLabel);
 const status=node('p','muted'), list=node('div','ca-attendance-list');
 status.setAttribute('role','status');
 const finish=button('✓ Yoklamayı Tamamla',null,'btn gold');
 const month=node('input'), history=node('div','ca-attendance-history');
 month.type='month';
 month.value=today.slice(0,7);
 month.setAttribute('aria-label','Yoklama geçmişi ayı');
 view.append(tools,status,list,finish,node('h3','','📚 Geçmiş Yoklamalar'),month,history);

 let groups=new Map(), rosterRequest=0, historyRequest=0;
 const groupKey=row=>JSON.stringify([row.teacher_id,row.class_name]);
 const groupName=row=>{
  const name=row.class_name??'Sınıf bilgisi bulunmayan kayıtlar';
  return admin?(row.teacher_name||'Antrenör bilgisi bulunamadı')+' · '+name:name;
 };
 const counts=rows=>attendanceMarks.map(([key,,,label])=>rows.filter(row=>row.status===key).length+' '+label).join(' · ');

 async function loadHistory(){
  const request=++historyRequest;
  history.replaceChildren();
  if(!month.value)return;
  try{
   const rows=await attendanceRPC('class_history',{p_month:month.value+'-01'});
   if(request!==historyRequest||!history.isConnected)return;
   const byClass=new Map();
   for(const row of rows){
    const key=JSON.stringify([row.class_date,groupKey(row)]);
    if(!byClass.has(key))byClass.set(key,[]);
    byClass.get(key).push(row);
   }
   if(!rows.length)history.append(node('p','muted','Bu ay henüz tamamlanmış yoklama yok.'));
   for(const entries of byClass.values()){
    const first=entries[0];
    const day=new Date(first.class_date+'T12:00:00').toLocaleDateString('tr-TR',
     {weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const card=node('details','ca-attendance-history-card'), heading=node('summary','ca-attendance-history-title');
    heading.append(node('strong','',day+' · '+groupName(first)),node('span','',counts(entries)));
    const body=node('div','ca-attendance-history-body');
    for(const [key,,title] of attendanceMarks){
     const people=entries.filter(row=>row.status===key);
     const group=node('section','ca-attendance-history-group ca-status-'+key);
     group.append(node('h5','',title+' ('+people.length+')'));
     if(people.length){
      const names=node('ul');
      for(const row of people)names.append(node('li','',row.student_name));
      group.append(names);
     }else group.append(node('p','muted','Sporcu yok'));
     body.append(group);
    }
    card.append(heading,body);
    history.append(card);
   }
  }catch(e){
   if(request===historyRequest)history.append(node('p','auth-error',e.message));
  }
 }

 function showClass(){
  const key=classSelect.value, rows=groups.get(key), day=date.value, request=rosterRequest;
  list.replaceChildren();
  status.classList.remove('ca-attendance-success');
  finish.hidden=!rows;
  finish.disabled=true;
  finish.onclick=null;
  if(!rows){
   status.textContent=groups.size?'Yoklama almak için sınıf seçin.':'Bu tarihte programlı sporcu bulunamadı.';
   return;
  }
  status.textContent=groupName(rows[0])+' · '+rows.length+' sporcu';
  const choices=new Map(rows.filter(row=>row.status).map(row=>[row.student_id,row.status]));
  for(const athlete of rows){
   const row=node('article','ca-attendance-row'), marks=node('div','ca-attendance-choices');
   row.append(node('strong','',athlete.student_name),marks);
   for(const [key,label] of attendanceMarks){
    const mark=button(label,()=>{
     choices.set(athlete.student_id,key);
     for(const btn of marks.querySelectorAll('button')){
      const selected=btn===mark;
      btn.classList.toggle('selected',selected);
      btn.setAttribute('aria-pressed',String(selected));
     }
     finish.disabled=choices.size!==rows.length;
    },'btn small');
    mark.classList.toggle('selected',athlete.status===key);
    mark.setAttribute('aria-pressed',String(athlete.status===key));
    marks.append(mark);
   }
   list.append(row);
  }
  finish.disabled=choices.size!==rows.length;
  finish.onclick=async()=>{
   if(finish.disabled||choices.size!==rows.length)return;
   finish.disabled=true;
   for(const control of [prev,date,next,classSelect])control.disabled=true;
   const buttons=list.querySelectorAll('button');
   for(const btn of buttons)btn.disabled=true;
   const entries=rows.map(row=>({student_id:row.student_id,status:choices.get(row.student_id)}));
   const current=()=>request===rosterRequest&&key===classSelect.value&&list.isConnected;
   try{
    await attendanceRPC('class_complete',{p_date:day,p_teacher:rows[0].teacher_id,
     p_class:rows[0].class_name,p_entries:entries});
    for(const row of rows)row.status=choices.get(row.student_id);
    if(current()){
     status.textContent='✓ '+groupName(rows[0])+' yoklaması kaydedildi. '+counts(entries)+'.';
     status.classList.add('ca-attendance-success');
     list.replaceChildren();
     finish.hidden=true;
    }
    if(history.isConnected)loadHistory();
   }catch(e){
    if(current()){
     status.textContent='Yoklama kaydedilemedi. '+e.message;
     for(const btn of buttons)btn.disabled=false;
     finish.disabled=false;
    }
   }finally{
    if(current()){
     for(const control of [prev,date,classSelect])control.disabled=false;
     next.disabled=day>=today;
    }
   }
  };
 }

 async function load(){
  const request=++rosterRequest, day=date.value, previous=classSelect.value;
  next.disabled=!day||day>=today;
  groups=new Map();
  classSelect.disabled=true;
  classSelect.replaceChildren();
  showClass();
  if(!day){status.textContent='Yoklama tarihi seçin.';return}
  status.textContent='Yoklama yükleniyor…';
  try{
   const rows=await attendanceRPC('class_roster',{p_date:day});
   if(request!==rosterRequest||!list.isConnected)return;
   for(const row of rows){
    const key=groupKey(row);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
   }
   const placeholder=node('option','','Sınıf seçin');
   placeholder.value='';
   classSelect.append(placeholder);
   for(const [key,entries] of groups){
    const option=node('option','',groupName(entries[0]));
    option.value=key;
    classSelect.append(option);
   }
   classSelect.disabled=!groups.size;
   classSelect.value=groups.has(previous)?previous:groups.size===1?groups.keys().next().value:'';
   showClass();
  }catch(e){
   if(request===rosterRequest)status.textContent='Yoklama yüklenemedi. '+e.message;
  }
 }
 classSelect.onchange=showClass;
 date.onchange=load;
 month.onchange=loadHistory;
 await Promise.all([load(),loadHistory()]);
}
async function setupRegistrationClass(){
 const teacher=$('studentCreateTeacher'), suggestions=$('studentClassSuggestions');
 const registrationForm=teacher.form, account=realUser.id, generation=sessionGeneration;
 teacher.replaceChildren();suggestions.replaceChildren();$('studentCreateSubmit').disabled=true;
 if(realProfile?.role==='admin'){const result=await adminTeacherAction({action:'list'});for(const t of result.teachers||[]){const opt=node('option','',t.display_name||t.username);opt.value=t.id;teacher.append(opt)}}else{const opt=node('option','',currentName());opt.value=realUser.id;teacher.append(opt)}
 teacher.disabled=realProfile?.role!=='admin';
 clubChoiceButtons(teacher,$('studentTeacherChoices'),'Antrenör seçin');
 if(!teacher.options.length){registrationStatus($('studentCreateMessage'),'Önce bir antrenör hesabı ekleyin.','error')}
 $('studentCreateSubmit').disabled=!teacher.value;

 const classesByCoach=new Map();
 const updateSuggestions=()=>{
  suggestions.replaceChildren();
  const names=classesByCoach.get(teacher.value);
  if(!names)return;
  for(const name of [...names].sort((a,b)=>a.localeCompare(b,'tr'))){
   const option=node('option');
   option.value=name;
   suggestions.append(option);
  }
 };
 teacher.onchange=updateSuggestions;
 registrationForm.onreset=()=>setTimeout(updateSuggestions,0);
 const {data:rows,error}=await authClient.rpc('barida_club_roster');
 if(error||realUser?.id!==account||sessionGeneration!==generation||teacher.onchange!==updateSuggestions)return;
 for(const athlete of rows||[]){
  for(const group of athlete.classes||[]){
   if(!classesByCoach.has(group.teacher_id))classesByCoach.set(group.teacher_id,new Set());
   classesByCoach.get(group.teacher_id).add(group.class_name);
  }
 }
 updateSuggestions();
}
function openStudentRegistration(){if(role!=='teacher'||!realUser)return;$('studentCreateMessage').textContent='';showSection('student-register')}
function renderStudentRegistration(){const view=$('view');view.replaceChildren();view.append(node('h2','','♟ Yeni Sporcu Kaydı'),node('p','muted','Sporcu bilgilerini ve giriş şifresini bu sayfada belirleyin.'));const wrap=node('section','student-registration-page');const form=$('studentCreateForm');wrap.append(form);view.append(wrap);setupRegistrationClass().catch(e=>registrationStatus($('studentCreateMessage'),e.message,'error'));$('studentCreateCancel').textContent='←';$('studentCreateCancel').setAttribute('aria-label','Sporcu bilgilerine dön')}
async function renderRealStudentDetail(){
 const view=$('view'),id=teacherStudent,owner=realUser?.id,generation=sessionGeneration;
 view.replaceChildren(button('← Sporcularım',()=>showSection('students'),'btn'),node('h2','','♟ Sporcu bilgileri'));
 const st=realRoster.find(x=>x.id===id);
 if(!st){view.append(node('p','auth-error','Sporcu bulunamadı.'));return}
 const details=node('article','student-card barida-student-detail-card');
 const editBar=node('div','barida-detail-editbar');
 const editButton=button('✎',()=>{if(details.querySelector('.barida-detail-editform'))return;beginEdit()},'btn small barida-student-edit-icon');
 editButton.title='Sporcu bilgilerini ve antrenman günlerini düzenle';
 editButton.setAttribute('aria-label','Sporcu bilgilerini ve antrenman günlerini düzenle');
 editBar.append(editButton);details.append(editBar);
 const status=node('p','muted','Sporcu bilgileri yükleniyor…');details.append(status);view.append(details);
 let info;
 try{
  const {data,error}=await authClient.rpc('academy_teacher_student_details',{p_student_id:id});
  if(error)throw error;
  if(section!=='student-detail'||teacherStudent!==id||realUser?.id!==owner||sessionGeneration!==generation||!details.isConnected)return;
  info=data||{};
 }catch(e){status.textContent='Sporcu bilgileri yüklenemedi: '+e.message;return}
 status.remove();
 const line=(label,value)=>{const p=node('p','barida-student-detail-line');p.append(node('strong','',label+': '),node('span','',value||'Belirtilmemiş'));details.append(p)};
 const showInfo=()=>{
  details.querySelectorAll('.barida-student-detail-line,.barida-detail-schedule,.barida-detail-editform').forEach(el=>el.remove());
  line('Ad soyad',info.name||st.name);
  line('Satranç lisansı',info.hasLicense===true?'✓ Var':info.hasLicense===false?'✕ Yok':'Belirtilmemiş');
  line('Telefon',info.phone);
  line('Adres',info.address);
  line('Kayıt tarihi',st.createdAt?new Date(st.createdAt).toLocaleDateString('tr-TR'):'Belirtilmemiş');
  const schedule=node('section','barida-detail-schedule');
  schedule.append(node('h3','','📅 Haftalık antrenman günleri'));
  const days=Array.isArray(info.weekdays)?info.weekdays:[];
  schedule.append(node('p','barida-schedule-readonly',days.length?days.map(d=>attendanceDays[d]).filter(Boolean).join(' · '):'Henüz çalışma günü belirlenmedi.'));
  details.insertBefore(schedule,actionArea);
 };
 const beginEdit=()=>{
  details.querySelectorAll('.barida-student-detail-line,.barida-detail-schedule').forEach(el=>el.remove());
  const form=node('form','barida-detail-editform');
  const field=(label,value,type='text')=>{const wrapper=node('label','',label),input=node('input');input.type=type;input.value=value||'';wrapper.append(input);form.append(wrapper);return input};
  const name=field('Ad soyad',info.name||st.name);name.required=true;
  const phone=field('Telefon (+90...)',info.phone,'tel');
  const address=field('Adres (isteğe bağlı)',info.address);address.maxLength=500;
  const licenseLabel=node('label','','Satranç lisansı');const license=node('select');
  for(const [value,text] of [['','Belirtilmedi'],['yes','✓ Var'],['no','✕ Yok']]){const opt=node('option','',text);opt.value=value;license.append(opt)}
  license.value=info.hasLicense===true?'yes':info.hasLicense===false?'no':'';
  licenseLabel.append(license);form.append(licenseLabel);
  const schedule=node('section','barida-detail-schedule');schedule.append(node('h3','','📅 Haftalık antrenman günleri'));
  const picker=schedulePicker(Array.isArray(info.weekdays)?info.weekdays:[]);schedule.append(picker);form.append(schedule);
  const actions=node('div','barida-detail-edit-actions');
  const save=button('💾 Kaydet',()=>{},'btn gold');save.type='submit';
  const cancel=button('Vazgeç',()=>showInfo(),'btn');cancel.type='button';
  actions.append(save,cancel);form.append(actions);
  form.onsubmit=async e=>{
   e.preventDefault();save.disabled=true;cancel.disabled=true;
   try{
    const updates={p_student_id:id,p_name:name.value.trim(),p_phone:phone.value.trim(),
      p_home_address:address.value.trim(),p_has_license:license.value===''?null:license.value==='yes',
      p_weekdays:pickedSchedule(picker)};
    const {error}=await authClient.rpc('academy_teacher_save_student_details',updates);
    if(error)throw error;
    info={...info,name:updates.p_name,phone:updates.p_phone,address:updates.p_home_address,
      hasLicense:updates.p_has_license,weekdays:updates.p_weekdays};
    st.name=updates.p_name;showInfo();
   }catch(err){alert('Bilgiler kaydedilemedi: '+err.message);save.disabled=false;cancel.disabled=false}
  };
  details.insertBefore(form,actionArea);
 };
 const actionArea=node('div','barida-student-detail-bottom');
 actionArea.append(node('p','muted','🔒 Sporcu mevcut şifresi görüntülenemez. Antrenör yeni şifre belirleyebilir.'));
 details.append(button('🔑 Yeni şifre belirle',()=>openStudentPasswordDialog(st),'btn gold'));
 const remove=button('🗑 Sporcu kaydını sil',async()=>{remove.disabled=true;try{if(await deleteStudentAccount(st))showSection('students')}catch(e){alert('Sporcu silinemedi: '+e.message)}finally{remove.disabled=false}},'btn danger');details.append(remove);

 details.append(actionArea);showInfo();
}
function students(){if(realUser){renderTeacherStudents();return}const view=$('view');view.append(node('h2','','Sporcu listesi'),node('p','muted','Bu listedeki adlar örnek sporculardır. Kayıtlar yalnızca aynı tarayıcıdaki deneme ortamında paylaşılır.'));const grid=node('div','student-grid');roster.forEach(st=>{const d=studentData(st.id),c=node('article','student-card');c.append(node('div','avatar',st.name.split(' ').map(x=>x[0]).join('')),node('h3','',st.name),node('p','muted','@'+st.user),node('p','','✓ '+d.completed.length+' çalışma · '+d.questions+' soru · '+duration(d.seconds)));c.append(button('Sporcu dosyasını aç →',()=>{teacherStudent=st.id;showSection('student-detail')},'btn gold'));grid.append(c)});view.append(grid)}
function studentDetail(){const view=$('view'),st=roster.find(x=>x.id===teacherStudent),d=studentData(st.id);view.append(button('← Sporcu listesi',()=>showSection('students'),'btn'),node('h2','',st.name+' · Sporcu dosyası'),node('p','muted','@'+st.user+' • Yerel demo verisi'));const stats=node('div','stat-grid');[[d.completed.length+'/48','Tamamlanan çalışma'],[d.questions,'Çözülen soru'],[d.correct,'Doğru cevap'],[duration(d.seconds),'Çalışma süresi'],[d.videos.length,'İzlendiği doğrulanan video'],[d.assignments.filter(a=>d.completed.includes(a.lesson)).length+'/'+d.assignments.length,'Tamamlanan ödev']].forEach(([n,label])=>{const c=node('div','stat');c.append(node('strong','',String(n)),node('span','',label));stats.append(c)});view.append(stats);const levelPanel=node('div','panel');levelPanel.append(node('h3','','🎓 Seviye ve erişim yönetimi'),node('p','muted','XP: '+studentXP(d)+' · Mevcut seviye: '+studentLevel(d)+' · Seviye 1-20. Bu cihazdaki demo verilerine uygulanır.'));const levelSelect=node('select');levelSelect.setAttribute('aria-label','Sporcu seviyesini belirle');[['auto','Otomatik (XP)'],...Array.from({length:20},(_,i)=>[String(i+1),'Seviye '+(i+1)])].forEach(([v,l])=>{const o=node('option','',l);o.value=v;levelSelect.append(o)});levelSelect.value=d.levelOverride==null?'auto':String(d.levelOverride);levelSelect.onchange=()=>{d.levelOverride=levelSelect.value==='auto'?null:Number(levelSelect.value);persist();render()};levelPanel.append(levelSelect,node('p','muted','Antrenör seçimi XP ile hesaplanan seviyeyi geçersiz kılar. Çalışma ve bulmaca kilitleri sonraki sürümlerde aynı erişim kuralına bağlanacaktır.'));view.append(levelPanel);view.append(node('h3','','Ödevler'));if(!d.assignments.length)view.append(node('p','muted','Bu sporcuya henüz ödev atanmadı.'));d.assignments.forEach(a=>{const card=node('article','assignment');card.append(node('div','',a.title+' · '+name(a.lesson)),node('strong','',d.completed.includes(a.lesson)?'✓ Tamamlandı':'◷ Bekliyor'));view.append(card)});view.append(button('Bu sporcuya ödev ver',()=>showSection('assignments'),'btn gold'));view.append(node('h3','','Tamamlanan çalışmalar'));d.completed.forEach(i=>view.append(node('p','muted','✓ '+name(i))));view.append(node('h3','','Öğrenme etkinlikleri'));const events=d.activity||[];if(!events.length)view.append(node('p','muted','Henüz kaydedilmiş çalışma etkinliği yok.'));events.slice(0,40).forEach(ev=>{const label={quiz_correct:'✓ Doğru yanıt',quiz_wrong:'✕ Yanlış yanıt',lesson_complete:'★ Çalışma tamamlandı'}[ev.type]||ev.type;view.append(node('p','muted',new Date(ev.at).toLocaleString('tr-TR')+' · '+label+' · '+name(ev.lesson)))});view.append(button('⬇ Sporcu raporu CSV',()=>downloadCSV('student-'+st.id+'.csv',[['Zaman','Etkinlik','Çalışma'],...events.map(ev=>[ev.at,ev.type,name(ev.lesson)])]),'btn gold'));view.append(node('h3','','Video izleme geçmişi'),node('p','muted','Henüz doğrulanmış video oynatma kaydı yok. Gerçek video oynatıcı entegrasyonu olmadan izlenmiş gibi gösterilmez.'))}
function progress(ratingInfo){const view=$('view');if(!ratingInfo)view.append(node('h2','',t(5)));if(realUser){if(role==='student')view.append(button('🔑 Antrenörümden şifre değişikliği iste',async()=>{try{await academyPasswordAction({action:'request'});alert('Şifre değişikliği isteği antrenörünüze iletildi.')}catch(e){alert(e.message)}},'btn'))}const n=data.completed.length,p=Math.round(n/lessons.length*100);const pts=ratingInfo?.points??studentRating(data),tier=ratingInfo?baridaRatingTier(pts):studentLevel(data),rank=ratingInfo?.rank||'—';const cards=node('div','stat-grid');const values=ratingInfo?[[pts.toLocaleString('tr-TR')+' Rating','Rating'],['Kademe '+(tier||'Aday'),'Kademe'],[ratingInfo.solved,'Çözülen Sorular'],[ratingInfo.solved?Math.round(100*ratingInfo.correct/ratingInfo.solved)+'%':'0%','Başarı'],[ratingInfo.done+'/'+ratingInfo.assignments,'Ödevler'],[rank+'.','Kulüp Sıralamam']]:[[studentRating(data)+' Rating','Taktik Rating'],['Kademe '+studentLevel(data),'Kademe'],[n+'/'+lessons.length,t(22)],[p+'%',t(23)],[data.assignments.length,t(4)]];values.forEach(([v,label])=>{const c=node('div','stat');const strong=node('strong','',String(v));if(ratingInfo)baridaRatingVisual(strong,tier);c.append(strong,node('span','',label));cards.append(c)});view.append(cards);const bar=node('div','progress-track');const fill=node('div','progress-fill');fill.style.width=p+'%';bar.append(fill);view.append(bar);const completed=node('div','completed-list');data.completed.sort((a,b)=>a-b).forEach(i=>completed.append(node('p','', '✓ '+name(i))));view.append(completed);if(!realUser)view.append(button(bi('Deneme ilerlemesini sıfırla','Reset demo progress'),()=>{if(confirm(bi('Yerel deneme ilerlemesi silinsin mi?','Delete local demo progress?'))){store.students[activeStudent]=emptyStudent();syncStudent();save();render()}},'btn danger'))}
const authClient=window.supabase?.createClient('https://kbqupsfylankcjgtjzld.supabase.co','sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG',{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}})||null;
let authMode='login';let selectedLoginRole='student';
function authStatus(msg,err=false){const el=$('authMessage');el.textContent=msg;el.className=err?'auth-error':'auth-ok'}
function setAuthMode(mode){authMode=mode;const signup=mode==='signup';$('authSignupFields').hidden=!signup;$('authLoginTab').classList.toggle('active',!signup);if($('authSignupTab'))if($('authSignupTab'))$('authSignupTab').classList.toggle('active',signup);$('authSubmit').textContent=signup?'Hesap Oluştur':'Giriş Yap';$('authReset').hidden=signup;$('authPassword').autocomplete=signup?'new-password':'current-password';$('authPhone').required=signup;$('authAddress').required=signup;$('authDisplayName').required=signup;authStatus('')}
async function openRealSession(session,expectedRole=null){if(!session?.user)return;const generation=++sessionGeneration,current=()=>generation===sessionGeneration;try{let verified=await authClient.auth.getUser(session.access_token);if(!current())return;if(verified.error||!verified.data?.user){if(verified.error&&!clubSessionRevoked(verified.error)&&![401,403].includes(verified.error.status)&&verified.error.code!=='bad_jwt')throw clubSessionUnavailable();session=await refreshClubSession();if(!current())return;verified=await authClient.auth.getUser(session.access_token);if(!current())return;if(verified.error||!verified.data?.user){if(verified.error&&!clubSessionRevoked(verified.error))throw clubSessionUnavailable();await expireClubSession();return}}if(verified.data.user.id!==session.user.id){await expireClubSession();return}}catch(e){if(!current())return;if(!$('entry').hidden)authStatus(e.message||'Oturum doğrulanamadı.',true);return;}const {data:profile,error}=await authClient.from('profiles').select('username,display_name,role').eq('id',session.user.id).single();if(!current())return;if(error||!profile){authStatus('Profil yüklenemedi. Destekle iletişime geçin.',true);return}if(expectedRole&&profile.role!==expectedRole){await authClient.auth.signOut({scope:'local'});authStatus('Bu hesap için '+(loginRoles[profile.role]?.label||'doğru')+' sekmesini seçin.',true);return}let isActive=true;if(profile.role==='student'){const {data:account,error:accountError}=await authClient.from('academy_student_status').select('active').eq('student_id',session.user.id).maybeSingle();if(!current())return;if(accountError){authStatus('Hesap durumu kontrol edilemedi: '+accountError.message,true);return}isActive=account?.active!==false;}studentAccountActive=isActive;realUser=session.user;realProfile=profile;activeStudent=session.user.id;syncStudent();login(profile.role==='teacher'||profile.role==='admin'?'teacher':'student');window.baridaFinishBoot?.();if(!isActive)return;window.BaridaPush?.connect(authClient,realUser).catch(()=>{});if(profile.role==='student')await loadRealProgress();if(!current())return;window.BaridaWelcome?.open({client:authClient,user:realUser,role:profile.role,name:profile.display_name});}
$('authPasswordToggle').onclick=()=>{const p=$('authPassword'),b=$('authPasswordToggle');p.type=p.type==='password'?'text':'password';b.textContent=p.type==='password'?'👁':'🙈';b.setAttribute('aria-pressed',String(p.type==='text'));b.setAttribute('aria-label',p.type==='password'?'Şifreyi göster':'Şifreyi gizle')};try{const saved=localStorage.getItem('chess-academy-identity');if(saved){$('authEmail').value=saved;$('authRemember').checked=true}else $('authRemember').checked=false}catch{}$('authRemember').onchange=()=>{if(!$('authRemember').checked)try{localStorage.removeItem('chess-academy-identity');window.BaridaLoginMemory?.clear().catch(()=>{})}catch{}};
const loginRoles={
 student:{tab:'authLoginTab',label:'Sporcu Girişi',hint:'Kullanıcı adı veya eski hesap için ad soyad'},
 teacher:{tab:'authTeacherTab',label:'Antrenör Girişi',hint:'Antrenör kullanıcı adı veya e-posta'},
 admin:{tab:'authAdminTab',label:'Yönetim Girişi',hint:'Yönetici kullanıcı adı veya e-posta'}
};
const requestedLoginRole=({sporcu:'student',antrenor:'teacher',yonetim:'admin'})[new URLSearchParams(location.search).get('giris')];
function selectLoginRole(next){
 if(!loginRoles[next])return;
 selectedLoginRole=next;setAuthMode('login');
 for(const [role,settings] of Object.entries(loginRoles)){
  const tab=$(settings.tab);if(!tab)continue;
  tab.classList.toggle('active',role===next);tab.setAttribute('aria-pressed',String(role===next));
 }
 $('authEmail').placeholder=loginRoles[next].hint;
 $('authPassword').placeholder='Şifrenizi Giriniz';
 $('authReset').hidden=next==='student';
}
for(const [role,settings] of Object.entries(loginRoles)){const tab=$(settings.tab);if(tab)tab.onclick=()=>selectLoginRole(role)}
if(requestedLoginRole)selectLoginRole(requestedLoginRole);

$('authForm').onsubmit=async e=>{
 e.preventDefault();
 if(!authClient)return authStatus('Giriş servisi yüklenemedi.',true);
 const submit=$('authSubmit');if(submit.disabled||restoringClubSession)return;
 const loginRole=selectedLoginRole,identity=$('authEmail').value.trim().normalize('NFC').replace(/\s+/g,' '),password=$('authPassword').value;
 if(!identity||!password)return authStatus('Kullanıcı adınızı ve şifrenizi girin.',true);
 if(loginRole==='student'&&identity.includes('@'))return authStatus('Sporcu girişi için kullanıcı adınızı veya ad soyadınızı girin.',true);
 submit.disabled=true;
 for(const settings of Object.values(loginRoles)){const tab=$(settings.tab);if(tab)tab.disabled=true}
 authStatus('Giriş yapılıyor...');
 try{
  const endpoint=loginRole==='student'?'academy-student-login':'academy-teacher-login';
  const payload=loginRole==='student'?{name:identity,password}:{username:identity,password,role:loginRole};
  const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/'+endpoint,{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG'},body:JSON.stringify(payload)});
  const result=await response.json().catch(()=>null);
  if(!response.ok){
   if(response.status===401&&result?.error&&!['UNAUTHORIZED_INVALID_JWT','UNAUTHORIZED_NO_AUTH_HEADER'].includes(result.code)){
    const rejected=await window.BaridaLoginMemory?.forgetRejectedPassword?.();
    if(rejected&&$('authPassword').value===password)$('authPassword').value='';
    throw Error(rejected?'Bu cihazda kayıtlı şifre kabul edilmedi. Güncel şifrenizi elle yazıp tekrar deneyin.':'Kullanıcı adı, şifre veya giriş türü eşleşmedi. Bilgilerinizi kontrol edin.');
   }
   if(response.status===429)throw Error('Çok fazla giriş denemesi. Biraz bekleyip tekrar deneyin.');
   throw Error('Giriş servisi şu anda isteği tamamlayamadı. Şifrenizi değiştirmeden biraz sonra tekrar deneyin.');
  }
  if(!result?.session?.access_token||!result.session.refresh_token)throw Error('Giriş oturumu alınamadı. Lütfen yeniden deneyin.');
  const applied=await authClient.auth.setSession({access_token:result.session.access_token,refresh_token:result.session.refresh_token});
  if(applied.error||!applied.data?.session)throw Error('Giriş oturumu açılamadı. Lütfen yeniden deneyin.');
  const session=applied.data.session;
  await openRealSession(session,loginRole);
  if(realUser?.id===session.user.id){
   try{if($('authRemember').checked)await window.BaridaLoginMemory?.save(identity,password,loginRole);
   else await window.BaridaLoginMemory?.clear()}catch{}
  }
 }catch(err){
  const message=String(err?.message||'');
  authStatus(/failed to fetch|networkerror|load failed/i.test(message)?'Giriş servisine ulaşılamıyor. Bağlantınızı kontrol edip tekrar deneyin.':(message||'Giriş başarısız.'),true);
 }finally{
  submit.disabled=false;
  for(const settings of Object.values(loginRoles)){const tab=$(settings.tab);if(tab)tab.disabled=false}
 }
};
$('authReset').onclick=async()=>{
 const identity=$('authEmail').value.trim().normalize('NFC');
 if(selectedLoginRole==='student')return authStatus('Şifre sıfırlama isteği için lütfen antrenörünüze başvurunuz.',true);
 if(!identity)return authStatus('Önce yönetici veya antrenör kullanıcı adınızı giriniz.',true);
 const btn=$('authReset');btn.disabled=true;authStatus('Talebiniz iletiliyor…');
 try{
  const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-teacher-password-request',{
   method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG'},
   body:JSON.stringify({username:identity,role:selectedLoginRole})});
  const result=await response.json();if(!response.ok)throw Error(result.error||'Talep iletilemedi.');
  authStatus(result.message||'Şifre sıfırlama talebiniz yönetime iletildi.');
 }catch(err){authStatus(/failed to fetch/i.test(err.message)?'Talep servisine ulaşılamıyor. Lütfen tekrar deneyin.':err.message,true)}
 finally{btn.disabled=false}
};
let restoringClubSession=false,clubRestoreRetries=0,clubRestoreTimer=null;
async function restoreClubSession(){
 if(!authClient||restoringClubSession||realUser||$('entry').hidden||$('authSubmit').disabled||document.hidden||window.BaridaAppActive===false)return;
 restoringClubSession=true;
 try{
  const {data,error}=await authClient.auth.getSession();
  if(error){if(!clubSessionRevoked(error))throw clubSessionUnavailable();return}
  if(!data?.session||$('authSubmit').disabled||realUser)return;
  await openRealSession(data.session);
  if(!realUser&&clubRestoreRetries<3){clubRestoreRetries++;clearTimeout(clubRestoreTimer);clubRestoreTimer=setTimeout(restoreClubSession,4000)}
 }catch(error){if(!realUser&&!$('entry').hidden){authStatus(error.message||'Oturum doğrulanamadı.',true);if(clubRestoreRetries<3){clubRestoreRetries++;clearTimeout(clubRestoreTimer);clubRestoreTimer=setTimeout(restoreClubSession,4000)}}}
 finally{restoringClubSession=false;window.baridaFinishBoot?.()}
}
if(authClient){
 restoreClubSession();
 const resumeClubSession=()=>{if(document.hidden||window.BaridaAppActive===false)return;clubRestoreRetries=0;clearTimeout(clubRestoreTimer);restoreClubSession()};
 window.addEventListener('online',resumeClubSession);window.addEventListener('barida-app-state',resumeClubSession);document.addEventListener('visibilitychange',resumeClubSession);
 authClient.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'){sessionGeneration++;progressSaveQueue=Promise.resolve();window.BaridaNotificationFiles?.reset();window.BaridaResultSync?.disconnect();window.BaridaPush?.disconnect();window.BaridaSiteTime?.disconnect();realUser=null;realProfile=null;role='';$('createStudentOpen').hidden=true;$('entry').hidden=false;$('app').hidden=true;renderEntry()}})}
function closeAcademyMenus(){
 document.querySelectorAll('#sidebar .nav-category[open]').forEach(menu=>{menu.open=false});
 const studentMenu=$('studentPanelMenu');if(studentMenu&&!studentMenu.hidden){studentMenu.hidden=true;$('createStudentOpen')?.setAttribute('aria-expanded','false')}
}
document.addEventListener('pointerdown',event=>{
 if($('app')?.hidden)return;
 const target=event.target;if(!(target instanceof Element))return;
 if(target.closest('#sidebar .nav-category')||target.closest('.student-panel-nav'))return;
 closeAcademyMenus();
},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeAcademyMenus()});
$('createStudentOpen').onclick=()=>{document.querySelectorAll('.nav-category').forEach(group=>{group.open=false});const menu=$('studentPanelMenu');menu.hidden=!menu.hidden;$('createStudentOpen').setAttribute('aria-expanded',String(!menu.hidden))};$('studentPanelInfo').onclick=()=>{showSection('students');$('studentPanelMenu').hidden=true;$('createStudentOpen').setAttribute('aria-expanded','false')};$('studentPanelRegister').onclick=()=>{openStudentRegistration();$('studentPanelMenu').hidden=true;$('createStudentOpen').setAttribute('aria-expanded','false')};$('studentCreateCancel').onclick=()=>showSection('students');for(const [name,id] of [['studentGenderChoice','studentCreateGender'],['studentLicenseChoice','studentCreateLicense']]){document.querySelectorAll('input[name="'+name+'"]').forEach(radio=>radio.addEventListener('change',()=>{if(radio.checked)$(id).value=radio.value}))}
$('studentCreateForm').onsubmit=async e=>{e.preventDefault();const submit=$('studentCreateSubmit');submit.disabled=true;registrationStatus($('studentCreateMessage'),'Sporcu hesabı oluşturuluyor…');try{const {data:{session}}=await authClient.auth.getSession();if(!session||!realProfile||!['teacher','admin'].includes(realProfile.role))throw Error('Antrenör oturumu gerekli.');if(!$('studentCreateTeacher').value)throw Error('Lütfen bir antrenör seçin.');const response=await fetch('https://kbqupsfylankcjgtjzld.supabase.co/functions/v1/academy-create-student',{method:'POST',headers:{'content-type':'application/json','apikey':'sb_publishable_BCw6h-WGENfTHeyMa2qqYw_E-f-1QdG','authorization':'Bearer '+session.access_token},body:JSON.stringify({display_name:$('studentCreateName').value,phone:$('studentCreatePhone').value.trim()==='+90'?'':$('studentCreatePhone').value,username:$('studentCreateUsername').value.trim(),password:$('studentCreatePassword').value,birth_date:$('studentCreateBirth').value||null,gender:$('studentCreateGender').value||null,has_license:$('studentCreateLicense').value===''?null:$('studentCreateLicense').value==='yes',tc_identity_no:$('studentCreateIdentity').value.trim()||null,teacher_id:$('studentCreateTeacher')?.value||realUser.id,class_name:$('studentCreateClass')?.value.trim()||'A'})});const result=await response.json();if(!response.ok)throw Error(result.error||'Kayıt başarısız');const days=pickedSchedule($('studentCreateSchedule'));if(days.length){try{let studentId=result.student_id||result.id||result.user_id;if(!studentId){await loadTeacherStudents();const matches=realRoster.filter(x=>x.name===result.display_name);if(matches.length===1)studentId=matches[0].id}if(studentId)await attendanceRPC('schedule',{p_student_id:studentId,p_weekdays:days});else alert('Sporcu kaydedildi ancak antrenman günleri atanamadı. Sporcularım bölümünden günleri seçin.')}catch(scheduleError){alert('Sporcu oluşturuldu fakat antrenman günleri kaydedilemedi: '+scheduleError.message)}}$('studentCreateMessage').textContent='Sporcu kaydedildi: '+result.display_name+'. Giriş bilgilerini sporcuya iletin.';$('studentCreateForm').reset();$('studentCreateGender').value='';$('studentCreateLicense').value='';$('studentCreatePhone').value='+90';if(role==='teacher')showSection('students')}catch(error){registrationStatus($('studentCreateMessage'),/failed to fetch|networkerror|load failed/i.test(error.message||'')?'Kayıt servisine ulaşılamadı. Bilgileriniz formda duruyor; bağlantınızı kontrol edip tekrar deneyin.':error.message||'Kayıt tamamlanamadı.','error')}finally{submit.disabled=false}};$('logout').onclick=logout;window.addEventListener('pagehide',addSeconds);document.addEventListener('visibilitychange',()=>{if(document.hidden){addSeconds();sessionStart=0}else if(role==='student')sessionStart=Date.now()});setInterval(()=>{if(role==='student')addSeconds()},30000);$('lang').onchange=e=>{lang=e.target.value;render()};renderEntry();if(!authClient)window.baridaFinishBoot?.();
})();


