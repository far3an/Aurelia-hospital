(function(){
'use strict';
var D=[
['emergency','emergency','Emergency','الطوارئ','Round-the-clock trauma and critical care with a door-to-doctor time under five minutes.','رعاية الحالات الحرجة والإصابات على مدار الساعة بزمن استجابة أقل من 5 دقائق.',['24/7','Trauma','Ambulance'],'acute'],
['cardio','cardio','Cardiology','القلب','Advanced cardiac imaging, catheterization and heart rhythm care.','تصوير متقدم للقلب وقسطرة وعلاج اضطرابات النبض.',['Cath lab','Echo','Arrhythmia'],'acute'],
['neuro','neuro','Neurology','المخ والأعصاب','Stroke, epilepsy and movement disorders with 3T MRI support.','علاج السكتات والصرع واضطرابات الحركة بدعم رنين مغناطيسي 3 تسلا.',['Stroke','Epilepsy','EEG'],'acute'],
['ortho','or','Orthopedics','العظام','Joint replacement, sports injury and spine surgery.','استبدال المفاصل وإصابات الملاعب وجراحات العمود الفقري.',['Joints','Spine','Sports'],'surgical'],
['surgery','surgery','General Surgery','الجراحة العامة','Minimally invasive and robotic-assisted procedures.','جراحات المناظير والجراحات الروبوتية الدقيقة.',['Laparoscopic','Robotic','Day surgery'],'surgical'],
['internal','internal','Internal Medicine','الباطنة','Whole-person diagnosis and long-term care for adults.','تشخيص شامل ومتابعة طويلة الأمد للبالغين.',['Diabetes','Check-ups','Chronic care'],'clinic'],
['radiology','ortho','Radiology','الأشعة','Digital X-ray, low-dose CT, MRI and ultrasound with same-day reports.','أشعة رقمية ومقطعية بجرعة منخفضة ورنين وسونار مع تقرير في نفس اليوم.',['MRI','CT','Ultrasound'],'diag'],
['lab','lab','Laboratory','المعمل','Automated lab with results in hours and full genetic panels.','معمل آلي بنتائج خلال ساعات وتحاليل جينية كاملة.',['Blood','Genetics','Pathology'],'diag'],
['icu','icu','Intensive Care','العناية المركزة','Private ICU suites with continuous monitoring and a dedicated nurse ratio.','غرف عناية مركزة خاصة بمراقبة مستمرة وتمريض مخصص.',['ICU','CCU','NICU'],'acute'],
['pharmacy','pharmacy','Pharmacy','الصيدلية','Inpatient and outpatient pharmacy open 24 hours.','صيدلية للمرضى الداخليين والخارجيين مفتوحة 24 ساعة.',['24h','Delivery','Clinical'],'clinic'],
['infect','infect','Infectious Diseases','الأمراض المعدية','Isolation units, vaccination and travel medicine.','وحدات عزل وتطعيمات وطب المسافرين.',['Vaccines','Isolation','Travel'],'clinic'],
['ent','ent','ENT','الأنف والأذن والحنجرة','Hearing, sinus, voice and head and neck surgery.','السمع والجيوب الأنفية والصوت وجراحات الرأس والرقبة.',['Hearing','Sinus','Voice'],'surgical'],
['onco','onco','Oncology','الأورام','Multidisciplinary cancer care with chemotherapy and radiation.','رعاية متكاملة للأورام بالعلاج الكيماوي والإشعاعي.',['Chemo','Radiation','Tumor board'],'acute'],
['anesth','anesth','Anesthesia','التخدير','Safe, individually planned anesthesia and pain management.','تخدير آمن بخطة لكل مريض وعلاج للألم.',['Pain','Regional','Sedation'],'surgical'],
['peds','peds','Pediatrics','الأطفال','Gentle care from newborns to teens in a child-friendly floor.','رعاية حنونة من حديثي الولادة للمراهقين في دور مخصص للأطفال.',['Newborn','Vaccines','Growth'],'clinic'],
['women','women','Women’s Health','صحة المرأة','Maternity, gynecology and fertility with private birthing suites.','الولادة والنساء والخصوبة مع أجنحة ولادة خاصة.',['Maternity','Fertility','Gynecology'],'clinic'],
['dental','radiology','Dentistry','الأسنان','Digital smile design, implants and orthodontics.','تصميم الابتسامة رقميا وزراعة وتقويم الأسنان.',['Implants','Ortho','Cosmetic'],'clinic']
];
var G=[['all','All','الكل'],['acute','Critical care','الحالات الحرجة'],['surgical','Surgical','الجراحة'],['clinic','Clinics','العيادات'],['diag','Diagnostics','التشخيص']];
var DOC=[['Dr. Omar Haddad','د. عمر حداد','Cardiology','القلب','doc1'],['Dr. Nadia Farouk','د. نادية فاروق','Neurology','المخ والأعصاب','doc2'],['Dr. Karim Mansour','د. كريم منصور','General Surgery','الجراحة العامة','doc3'],['Dr. Sami Rashid','د. سامي راشد','Internal Medicine','الباطنة','doc4']];
var W=[['01','Rapid response','استجابة سريعة','Emergency doctors see you within minutes, not hours.','أطباء الطوارئ يرونك خلال دقائق وليس ساعات.'],['02','Advanced technology','تكنولوجيا متقدمة','Robotic surgery, 3T MRI and an AI-assisted lab.','جراحة روبوتية ورنين 3 تسلا ومعمل مدعوم بالذكاء الاصطناعي.'],['03','Private comfort','راحة وخصوصية','Quiet single rooms designed like a hotel suite.','غرف فردية هادئة بتصميم أجنحة الفنادق.'],['04','Care that listens','رعاية تسمعك','One coordinator guides you from first call to follow-up.','منسق واحد يرافقك من أول مكالمة حتى المتابعة.']];
var T={
brand:['Aurelia','أوريليا'],brand2:['Medical Center','المركز الطبي'],
n_about:['About','عن المستشفى'],n_dep:['Departments','الأقسام'],n_doc:['Doctors','الأطباء'],n_why:['Why us','لماذا نحن'],n_contact:['Contact','تواصل'],n_book:['Book','احجز'],
h_eye:['Open 24 / 7 · Emergency Care','مفتوح 24 ساعة · رعاية طوارئ'],h_title:['Care held to a <span>world-class</span> standard.','رعاية بمستوى <span>عالمي</span> حقيقي.'],
h_lead:['{n} specialist departments, advanced diagnostics and a team that treats every patient like family. All under one roof.','{n} قسما متخصصا وتشخيص متقدم وفريق يعامل كل مريض كأنه من العيلة. كله تحت سقف واحد.'],
h_cta1:['Book an appointment','احجز موعد'],h_cta2:['Explore departments','استكشف الأقسام'],sos:['Emergency','طوارئ'],
s1:['Patients treated','مريض تم علاجهم'],s2:['Specialist departments','قسم متخصص'],s3:['Expert physicians','طبيب خبير'],s4:['Emergency care','رعاية طوارئ'],
a_badge:['Certified quality','جودة معتمدة'],a_eye:['About the hospital','عن المستشفى'],a_title:['Medicine, refined.','طب بمعايير راقية.'],
a_p:['Aurelia brings together advanced technology, calm modern spaces and doctors who listen. From a routine check-up to complex surgery, your whole journey stays in one place.','يجمع أوريليا بين التكنولوجيا المتقدمة والمساحات الهادئة العصرية وأطباء يسمعونك. من الكشف الدوري إلى الجراحات المعقدة، رحلتك كلها في مكان واحد.'],
a_l1:['Hybrid operating theatres and robotic-assisted surgery','غرف عمليات هجينة وجراحة بمساعدة الروبوت'],a_l2:['3T MRI, low-dose CT and digital X-ray','رنين 3 تسلا ومقطعية بجرعة منخفضة وأشعة رقمية'],a_l3:['Private rooms and 24-hour family support','غرف خاصة ودعم للأسرة على مدار الساعة'],
d_eye:['Our departments','أقسامنا'],d_title:['Every specialty. One standard.','كل التخصصات. بمعيار واحد.'],
f_eye:['Precision in the theatre','دقة في غرفة العمليات'],f_title:['When every second counts, we are already ready.','لما كل ثانية بتفرق، إحنا جاهزين.'],f_p:['A trauma team on site around the clock, with a direct line from ambulance to operating room.','فريق إصابات في المكان 24 ساعة، بخط مباشر من الإسعاف لغرفة العمليات.'],
p_eye:['Our doctors','أطباؤنا'],p_title:['Meet the people behind the care.','تعرف على من يقدم الرعاية.'],
w_eye:['Why Aurelia','لماذا أوريليا'],w_title:['Built around the patient.','مصمم حول المريض.'],
b_eye:['Appointments','المواعيد'],b_title:['Book your visit in a minute.','احجز زيارتك في دقيقة.'],b_p:['Choose a department and a time. We confirm by phone.','اختر القسم والموعد وهنؤكد معاك بالتليفون.'],
f_name:['Full name','الاسم بالكامل'],f_phone:['Phone','الهاتف'],f_dep:['Department','القسم'],f_date:['Preferred date','التاريخ المفضل'],f_send:['Request appointment','اطلب الموعد'],f_ok:['Thank you. We received your request and will call you shortly.','شكرا. استلمنا طلبك وهنتصل بيك قريبا.'],
ft_p:['Premium care, around the clock.','رعاية راقية على مدار الساعة.'],ft_credit:['Designed by','تصميم بواسطة'],ft_c:['Contact','تواصل'],ft_a:['Cairo, Egypt','القاهرة، مصر'],ft_h:['Hours','المواعيد'],ft_h1:['Emergency: 24 / 7','الطوارئ: 24 / 7'],ft_h2:['Clinics: 9:00 to 21:00','العيادات: 9 صباحا حتى 9 مساء'],mbook:['Book this department','احجز في هذا القسم']
};
var L=localStorage.getItem('lang')||'en',cur='all',$=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
function t(k){var v=T[k];return(L==='ar'?v[1]:v[0]).replace(/\{n\}/g,D.length)}
function words(el){if(el.dataset.sp===L)return;el.dataset.sp=L;el.classList.remove('in');var tmp=document.createElement('div');tmp.innerHTML=t(el.dataset.i);
 (function walk(n,out){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){c.textContent.split(/(\s+)/).forEach(function(w){if(!w.trim()){out.appendChild(document.createTextNode(w));return}var s=document.createElement('span');s.className='w';s.innerHTML='<i>'+w+'</i>';out.appendChild(s)})}else{var cl=c.cloneNode(false);out.appendChild(cl);walk(c,cl)}})})(tmp,(el.textContent='',el));
 void el.offsetWidth;requestAnimationFrame(function(){el.classList.add('in')})}
function build(){
 $('#chips').innerHTML=G.map(function(g){return'<button class="chip'+(g[0]===cur?' on':'')+'" data-g="'+g[0]+'">'+(L==='ar'?g[2]:g[1])+'</button>'}).join('');
 $('#grid').innerHTML=D.map(function(d,i){var ar=L==='ar';return'<button class="card'+(cur!=='all'&&d[7]!==cur?' hide':'')+'" data-k="'+d[0]+'"><img loading="lazy" decoding="async" src="img/'+d[1]+'.webp" alt="'+d[2]+'"><span class="go">↗</span><span class="ct"><small>'+String(i+1).padStart(2,'0')+'</small><h3>'+(ar?d[3]:d[2])+'</h3><p>'+(ar?d[5]:d[4])+'</p></span></button>'}).join('');
 $('#docs').innerHTML=DOC.map(function(d){var ar=L==='ar';return'<article class="doc"><img loading="lazy" src="img/'+d[4]+'.webp" alt="'+d[0]+'"><div><h3>'+(ar?d[1]:d[0])+'</h3><span>'+(ar?d[3]:d[2])+'</span></div></article>'}).join('');
 $('#whyg').innerHTML=W.map(function(w){var ar=L==='ar';return'<div class="rv in"><i>'+w[0]+'</i><h3>'+(ar?w[2]:w[1])+'</h3><p>'+(ar?w[4]:w[3])+'</p></div>'}).join('');
 $('#depSel').innerHTML=D.map(function(d){return'<option>'+(L==='ar'?d[3]:d[2])+'</option>'}).join('');
 tilt()}
function apply(){document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';$('#lang').textContent=L==='ar'?'English':'عربي';
 $$('[data-i]').forEach(function(el){if(el.classList.contains('split'))return words(el);el.innerHTML=t(el.dataset.i)});build();count()}
function count(){$$('[data-n]').forEach(function(el){if(el.id==='depCount')el.dataset.n=D.length;el.dataset.done=''});io2()}
var io2=function(){};
function tilt(){if(matchMedia('(hover:none)').matches)return;$$('.card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*8+'deg) rotateX('+-y*8+'deg) translateZ(0)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}
document.addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){cur=c.dataset.g;$$('.chip').forEach(function(x){x.classList.toggle('on',x===c)});$$('.card').forEach(function(x){var d=D.filter(function(d){return d[0]===x.dataset.k})[0];x.classList.toggle('hide',cur!=='all'&&d[7]!==cur)});return}
 var k=e.target.closest('.card');if(k){var d=D.filter(function(d){return d[0]===k.dataset.k})[0],ar=L==='ar';$('#mimg').src='img/'+d[1]+'.webp';$('#mimg').alt=d[2];$('#mt').textContent=ar?d[3]:d[2];$('#md').textContent=ar?d[5]:d[4];$('#ml').innerHTML=d[6].map(function(x){return'<li>'+x+'</li>'}).join('');$('#modal').classList.add('open');$('#modal').setAttribute('aria-hidden','false');$('#depSel').value=ar?d[3]:d[2];return}
 if(e.target.id==='mx'||e.target.id==='modal'||e.target.id==='mb')closeM();
 if(e.target.closest('.links a'))$('#nav').classList.remove('open')});
function closeM(){$('#modal').classList.remove('open');$('#modal').setAttribute('aria-hidden','true')}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
$('#lang').onclick=function(){L=L==='ar'?'en':'ar';localStorage.setItem('lang',L);apply();watch()};
$('#burger').onclick=function(){$('#nav').classList.toggle('open')};
$('#form').addEventListener('submit',function(e){e.preventDefault();var ok=true;['name','phone'].forEach(function(n){var i=e.target[n],bad=i.value.trim().length<(n==='phone'?7:2);i.classList.toggle('err',bad);if(bad)ok=false});if(ok){var f=e.target,sel=f.dep,dn=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].text:'',ar=L==='ar',m=(ar?'طلب حجز موعد':'Appointment request')+'\n'+(ar?'الاسم: ':'Name: ')+f.name.value.trim()+'\n'+(ar?'الهاتف: ':'Phone: ')+f.phone.value.trim()+'\n'+(ar?'القسم: ':'Department: ')+dn+'\n'+(ar?'التاريخ: ':'Date: ')+(f.date.value||(ar?'غير محدد':'Any'));var u='https://wa.me/201092487106?text='+encodeURIComponent(m);$('#ok').hidden=false;f.reset();if(!window.open(u,'_blank'))location.href=u}});
var gl=$('#glow'),ticking=false;
addEventListener('pointermove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'},{passive:true});
function onScroll(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(y/h*100)+'%';$('#nav').classList.toggle('s',y>40);
 if(y<innerHeight*1.2)$('.hero-bg').style.transform='translate3d(0,'+y*.25+'px,0)';
 var f=$('.feature'),r=f.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)$('.feature-bg').style.transform='translate3d(0,'+(r.top*-.12)+'px,0)';ticking=false}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
var io;function watch(){if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.n&&!e.target.dataset.done)run(e.target);io.unobserve(e.target)}})},{threshold:.15});$$('.rv,[data-n]').forEach(function(el){io.observe(el)})}
function run(el){el.dataset.done=1;var n=+el.dataset.n,s=el.dataset.s||'',st=performance.now();(function f(now){var p=Math.min((now-st)/1800,1),v=Math.round(n*(1-Math.pow(1-p,4)));el.textContent=v.toLocaleString('en')+(p===1?s:'');if(p<1)requestAnimationFrame(f)})(st)}
apply();watch();onScroll();var q=/[?&]y=(\d+)/.exec(location.search);if(q)setTimeout(function(){scrollTo({top:+q[1],behavior:'instant'})},300);
addEventListener('load',function(){setTimeout(function(){$('#loader').classList.add('off')},700)});
setTimeout(function(){$('#loader').classList.add('off')},3500);
})();
