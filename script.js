/* Khalid Auto */
(()=>{
'use strict';

/* ---------- business details: edit here ---------- */
const CFG={
  wa:'212684590108',                                   /* main WhatsApp, international format, no + */
  phones:['06 84 59 01 08','06 61 60 97 77'],
  khalid:'06 84 59 01 08',                              /* M. Khalid: shown under his name, and his link opens WhatsApp on it */
  badr:'06 61 60 97 77',                                /* M. Badr: shown under his name, and his advice link opens WhatsApp on it */
  ig:'khalid_auto_kl1',
  city:{fr:'Tanger',ar:'طنجة',en:'Tangier'},           /* used in the pages' titles and descriptions and given to Google (tools/build.mjs) */
  address:{fr:'Tanger 90060, Maroc',ar:'طنجة 90060، المغرب',en:'Tangier 90060, Morocco'},   /* as on the Google Maps listing (empty = "ask on WhatsApp" shown) */
  postalCode:'90060',
  geo:{lat:35.7632902,lng:-5.8498507},                  /* the showroom's pin on Google Maps, given to Google (tools/build.mjs) */
  mapsUrl:'https://maps.app.goo.gl/QzBPmKwKG2D9BL3U7',  /* Google Maps link to the showroom: contact card button and footer link (empty = hidden) */
  hours:{fr:'Du lundi au samedi, de 10h à 22h',ar:'من الاثنين إلى السبت، من 10 صباحاً إلى 10 ليلاً',en:'Monday to Saturday, 10am to 10pm'},   /* shown in the contact card and the footer (empty = hidden) */
  openingHours:{days:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'10:00',closes:'22:00'}   /* the same hours, for Google (written into the pages by tools/build.mjs): keep both in step */
};

/* ---------- stock ----------
   km / fuel / gear / cv / tax: null when unknown, and the line is simply not shown.
   photos: file numbers, first one is the cover. Files: assets/cars/<id>-<n>.webp and <id>-<n>-sm.webp */
const CARS=[
 /* the 12 cars of the Khalid Auto shop on Avito (avito.ma/fr/boutique/khalid-auto), in the shop's order.
    price:null = "Prix non spécifié" on Avito. origin: customs = Dédouanée, ww = WW au Maroc, importedNew = Importée neuve.
    km:null on the 2014 Range Rover Sport and the 3008: Avito shows "190 km" / "180 km", most likely a typo, so it is not shown. */
 {id:'audi-a3-sportback-2020',make:'Audi',model:'A3 Sportback',trim:'S line',type:'city',year:2020,customs:2025,km:220000,fuel:'diesel',gear:'auto',hp:150,cv:8,price:310000,origin:'customs',color:'grey',notes:['sunroof','alloy'],photos:[0,1,2,3,4,5]},
 {id:'peugeot-208-2023',make:'Peugeot',model:'208',type:'city',year:2023,km:66000,fuel:'diesel',gear:'auto',cv:6,price:169000,firstHand:true,origin:'ww',color:'black',notes:['alloy'],photos:[0,1,2,3,4,5]},
 {id:'volkswagen-tiguan-2016',make:'Volkswagen',model:'Tiguan',type:'suv',year:2016,customs:2020,km:220000,fuel:'diesel',gear:'auto',price:205000,origin:'customs',color:'black',notes:['sunroof','alloy'],photos:[0,1,2,3,4,5,6]},
 {id:'citroen-ds4-2015',make:'Citroën',model:'DS4',type:'city',year:2015,km:122000,fuel:'diesel',gear:'auto',cv:6,price:132000,origin:'ww',color:'brown',notes:['leather','alloy','ac'],photos:[0,1,2,3,4,5]},
 {id:'peugeot-508-gt-2013',make:'Peugeot',model:'508',trim:'GT',type:'sedan',year:2013,km:200000,fuel:'diesel',gear:'auto',tax:1500,price:92000,origin:'ww',notes:['alloy'],photos:[0,1,2,3,4,5]},
 {id:'volkswagen-golf-8-2022',make:'Volkswagen',model:'Golf 8',type:'city',year:2022,customs:2026,km:110000,fuel:'petrol',gear:'auto',cv:8,price:277000,firstHand:true,origin:'customs',color:'blue',notes:['alloy','gps','rearCam'],photos:[0,1,2]},
 {id:'range-rover-sport-2019',make:'Land Rover',model:'Range Rover Sport',type:'suv',year:2019,km:130000,fuel:'diesel',gear:'auto',cv:12,price:415000,firstHand:true,origin:'ww',color:'white',photos:[0,3,1,2,4]},
 {id:'volkswagen-golf-6-2012',make:'Volkswagen',model:'Golf 6',type:'city',year:2012,km:180000,fuel:'petrol',gear:'manual',cv:8,tax:650,price:93000,tradeIn:true,origin:'ww',color:'grey',photos:[1,0,2,3]},
 {id:'range-rover-sport-2014',make:'Land Rover',model:'Range Rover Sport',type:'suv',year:2014,km:null,fuel:'diesel',gear:'auto',cv:12,price:243000,origin:'ww',color:'white',notes:['alloy','gps','sunroof','leather','parkSensors','rearCam'],photos:[0,3,5,1,4,2]},
 {id:'hyundai-i10-2024',make:'Hyundai',model:'i10',type:'city',year:2024,km:60000,fuel:'petrol',gear:'auto',cv:6,price:null,origin:'ww',color:'grey',photos:[0,1,2,4,3]},
 {id:'land-rover-freelander-2013',make:'Land Rover',model:'Freelander',type:'suv',year:2013,km:190000,fuel:'diesel',gear:'auto',cv:8,price:null,origin:'ww',color:'black',photos:[0,2,1]},
 {id:'renault-clio-2018',make:'Renault',model:'Clio',type:'city',year:2018,km:160000,fuel:'diesel',gear:'manual',cv:6,price:107000,origin:'ww',color:'white',photos:[0,1,3,2]},
 {id:'peugeot-208-2018',make:'Peugeot',model:'208',type:'city',year:2018,km:170000,fuel:'diesel',gear:'manual',cv:6,price:113000,origin:'ww',notes:['fullOptions'],photos:[]},
 {id:'audi-sq5-2015',make:'Audi',model:'SQ5',trim:'Plus',type:'suv',year:2015,km:185000,fuel:'diesel',gear:'auto',cv:12,price:null,firstHand:true,origin:'importedNew',color:'black',notes:['alloy','sunroof','leather','gps','parkSensors','rearCam','cruise'],photos:[0,1,2,3,4,5]},
 {id:'peugeot-3008-2019',make:'Peugeot',model:'3008',type:'suv',year:2019,km:null,fuel:'diesel',gear:'auto',cv:8,price:199000,tradeIn:true,origin:'ww',photos:[0]}
];
CARS.forEach((c,i)=>{c.order=i;c.name=[c.make==='Land Rover'?'':c.make,c.model,c.trim||''].join(' ').replace(/\s+/g,' ').trim()});
const byId=Object.fromEntries(CARS.map(c=>[c.id,c]));
/* pages built by tools/build.mjs sit in sub-folders (/fr/, /en/, /voitures/<id>/): data-root leads back to the site root */
const HTML=document.documentElement,ROOT=HTML.dataset.root||'';
const BUILT=HTML.dataset.page!==undefined;             /* false when src/index.html is opened directly */
const PAGE_LANG=HTML.lang||'fr';
let PAGE_CAR=HTML.dataset.car||null;
const LANG_DIR={ar:'',fr:'fr/',en:'en/'};               /* Arabic at the root, French and English in their own folders */
/* the site root as a full address, fixed at load: a language switch changes the address bar, which must not move these */
const BASE=(()=>{try{return new URL(ROOT||'./',location.href).href}catch(e){return ROOT}})();
const homeUrl=(l=lang)=>BASE+LANG_DIR[l]||'./';
const carUrl=(c,l=lang)=>`${BASE}${LANG_DIR[l]}voitures/${c.id}/`;
const LOGO=BASE+'assets/brand/khalid-auto-logo.webp';
const img=(c,n,sm)=>n==null?LOGO:`${BASE}assets/cars/${c.id}-${n}${sm?'-sm':''}.webp`;

/* Arabic counts: one, two, 3 to 10 (plural), 11 and more (singular) */
const nAr=(n,one,two,few,many)=>n===1?one:n===2?two:n>=3&&n<=10?`${n} ${few}`:`${n} ${many}`;
const carsAr=n=>nAr(n,'سيارة واحدة','سيارتان','سيارات','سيارة');

/* ---------- words (FR static text is read from the page itself) ---------- */
const T={
fr:{
  'st.l1':'Instagram','st.l2':'Showroom','st.l3':'Réserver une visite',
  count:n=>`${n} véhicule${n>1?'s':''} disponible${n>1?'s':''}`,
  results:(n,t)=>n===t?`${t} véhicules`:`${n} sur ${t} véhicules`,
  dh:'DH',ask:'Prix sur demande',askSub:'Écrivez-nous pour un prix imbattable',nego:'Négociable',fixed:'Prix ferme',
  all:'Tous',type:{city:'Citadine',sedan:'Berline',suv:'SUV & 4x4',van:'Ludospace',quad:'Quad'},
  fuel:{diesel:'Diesel',petrol:'Essence',hybrid:'Hybride essence'},
  gear:{manual:'Manuelle',auto:'Automatique'},gearS:{manual:'Manuelle',auto:'Auto'},
  color:{black:'Noir',white:'Blanc',grey:'Gris',silver:'Gris argent',blue:'Bleu nuit',beige:'Beige',brown:'Brun'},
  anyBudget:'Tous les budgets',anyGear:'Toutes',anyFuel:'Tous',
  budget:{b1:'Moins de 120 000',b2:'120 – 180 000',b3:'180 – 300 000',b4:'300 000 et plus'},
  budgetN:n=>n?`${n} véhicule${n>1?'s':''}`:'Aucun pour l\'instant',
  sort:{featured:'Sélection',priceAsc:'Prix croissant',priceDesc:'Prix décroissant',year:'Plus récentes',km:'Moins de km'},
  b:{firstHand:'Première main',tradeIn:'Reprise acceptée',nego:'Négociable',customs:y=>`Dédouanée ${y}`},
  photos:n=>`${n} photos`,
  spec:{hp:'Puissance',year:'Année',km:'Kilométrage',hours:'Utilisation',fuel:'Carburant',gear:'Boîte',cv:'Puissance fiscale',tax:'Vignette',customs:'Dédouanée en',origin:'Origine',color:'Couleur',type:'Catégorie'},
  origin:{customs:'Dédouanée',ww:'WW au Maroc',importedNew:'Importée neuve'},
  priceSub:'Prix imbattable',noPhoto:'Photos sur demande',
  km:'km',h:'heures',cvU:'CV',hpU:'ch',perYear:'DH / an',
  note:{excellent:'Excellent état',fullOptions:'Full options',ww:'Immatriculée WW au Maroc',startBtn:'Démarrage par bouton Start',digitalAc:'Climatisation digitale',epb:'Frein à main électrique',likeNew:'Comme neuve',engine:'Moteur en excellent état',importedNew:'Importée neuve',firstHand:'Première main',tradeIn:'Reprise de votre voiture acceptée',alloy:'Jantes aluminium',gps:'GPS',rearCam:'Caméra de recul',sunroof:'Toit ouvrant',leather:'Sièges cuir',parkSensors:'Radar de recul',cruise:'Régulateur de vitesse',ac:'Climatisation'},
  hlTitle:'Points forts',
  d:{wa:'Demander sur WhatsApp',call:'Appeler',share:'Partager',copied:'Lien copié',note:'WhatsApp s\'ouvre avec le nom de cette voiture. Nous répondons le jour même, avec notre meilleur prix.'},
  wa:{khalid:'Bonjour M. Khalid, j\'ai une question.',advice:'Bonjour Khalid Auto, je souhaite un conseil de M. Badr pour choisir une voiture.',bulk:'Bonjour Khalid Auto, je souhaite acheter plusieurs voitures en gros.',care:'Bonjour Khalid Auto, je souhaite un entretien pour ma voiture.',
      hello:'Bonjour Khalid Auto, j\'ai une question.',search:'Bonjour Khalid Auto, je cherche une voiture : ',
      car:(n,y,p)=>`Bonjour Khalid Auto, je suis intéressé(e) par : ${n} ${y}${p?' ('+p+')':''}. Est-elle toujours disponible ?`,
      offer:(s,m,y,k)=>`Bonjour Khalid Auto, je souhaite ${s} : ${m}, ${y}, ${k} km. Je vous envoie les photos.`,
      offerSvc:{reprise:'faire reprendre ma voiture',achat:'vendre ma voiture',depot:'mettre ma voiture en dépôt-vente'},
      visit:(n,p,c)=>`Bonjour Khalid Auto, je m'appelle ${n} (${p}). Je voudrais réserver une visite pour voir : ${c}.`},
  anyCar:'N\'importe quelle voiture du stock',
  openWa:'Ouvrir WhatsApp avec ce message',
  visitDef:'Choisissez une voiture, elle apparaîtra ici',
  err:{offer:'Indiquez la marque, l\'année et le kilométrage.',name:'Indiquez votre nom.',phone:'Indiquez un numéro de téléphone valide.'},
  addrAsk:'Demandez-nous l\'adresse exacte sur WhatsApp',
  heroMeta:(y,k)=>[y,k].filter(Boolean).join(' · ')
},
ar:{
  'skip':'انتقل إلى المخزون',
  'nav.stock':'المخزون','nav.services':'خدماتنا','nav.faq':'أسئلة','nav.contact':'اتصل بنا','nav.wa':'واتساب','nav.menu':'القائمة','nav.reprise':'استبدال سيارتي بأفضل ثمن',
  'hero.title':'الأفضل.<br>الأرخص.<br><em>الأول.</em>',
  'hero.lead':'لسنا الوحيدين في المغرب، لكننا الأفضل. أثمنة لن تجد أرخص منها في أي مكان، وسيارات مختارة بعناية، واستبدال لسيارتك القديمة بأفضل ثمن. تواصل معنا الآن وستحصل على صفقة العمر.',
  'hero.budget':'ميزانيتك، وأفضل ثمن عندنا','hero.imgAlt':'رينج روفر سبورت بيضاء رائعة في معرض خالد أوطو','hero.pick':'جوهرتنا',
  'band.stock':'سيارة رائعة في المخزون','band.from':'درهم، أرخص ثمن في المغرب','band.makes':'علامات، من السيارة الصغيرة إلى الدفع الرباعي، والاختيار لك','band.services':'خدمات، من البيع إلى الصيانة، وكلها بأفضل ثمن','band.years':'سنوات من الخبرة',
  'pick.title':'بمن تريد الاتصال؟','team.title':'الفريق الذي يستقبلك','team.1n':'السيد بدر','team.1r':'خبير ومستشار السيارات','team.1a':'اطلب استشارة','team.2n':'السيد خالد','team.2r':'المدير العام','team.2a':'راسل السيد خالد','team.3n':'إبراهيم','team.3r':'القسم التجاري','team.4n':'زكرياء','team.4r':'الميكانيك',
  'stock.eyebrow':'في المعرض الآن: صفقات لا تفوّتها','stock.title':'أفضل مخزون في المغرب','stock.lead':'أفضل السيارات بأفضل الأثمنة، ولن تجد أرخص منها. اضغط على أي إعلان لرؤية كل الصور والمواصفات. أعجبتك سيارة؟ زر واتساب في كل إعلان يرسل اسم السيارة مع رسالتك، فتواصل معنا بسرعة لتظفر بالصفقة.',
  'f.search':'بحث','f.searchPh':'العلامة، الطراز، اللون…','f.type':'الفئة','f.budget':'الميزانية','f.gear':'ناقل الحركة','f.fuel':'الوقود','f.sort':'الترتيب','f.clear':'مسح الفلاتر',
  'f.emptyT':'لم تجد سيارة أحلامك بعد؟','f.emptyP':'أخبرنا بما تبحث عنه ونجده لك بأفضل ثمن، وتصلنا سيارات رائعة جديدة كل أسبوع.','f.emptyBtn':'ابحثوا لي عن أفضل صفقة',
  'svc.eyebrow':'لماذا خالد أوطو هو الأول','svc.title':'شراء وبيع واستبدال: الأفضل في المغرب','svc.lead':'سواء كنت تبحث عن سيارتك القادمة أو تريد بيع سيارتك الحالية، لا أحد يفعل ذلك أحسن منا: أفضل الأثمنة وأفضل العروض في مكان واحد ومع أفضل فريق في البلد.',
  'svc.1t':'البيع','svc.1p':'أرخص الأثمنة في المغرب معروضة بوضوح، ومواصفات مفصلة، وتجربة في المعرض. تتعامل معنا مباشرة بدون وسيط، ولن تجد صفقة أفضل.','svc.1a':'شاهد صفقاتنا',
  'svc.2t':'الشراء','svc.2p':'تريد بيع سيارتك؟ أرسل العلامة والسنة وعدد الكيلومترات وبعض الصور، ونقدم لك أسخى عرض في السوق.','svc.2a':'احصل على أفضل عرض',
  'svc.3t':'الاستبدال','svc.3p':'نستبدل سيارتك القديمة بأفضل ثمن ونخصم قيمتها من ثمن السيارة الجديدة. زيارة واحدة وأوراق مرة واحدة، وصفقة لن يقدمها لك أحد غيرنا.','svc.3a':'قيّم سيارتي بأفضل ثمن',
  'svc.4t':'الإيداع للبيع','svc.4p':'اترك سيارتك عندنا: نعرضها في المعرض وعلى صفحاتنا بأجمل صورة، ونبيعها نيابة عنك بأفضل ثمن.','svc.4a':'سلّم سيارتي لأفضل فريق',
  'svc.5t':'البيع بالجملة','svc.5p':'تاجر أو وكالة أو شركة؟ نبيع أيضاً بالجملة. أخبرنا بعدد السيارات التي تحتاجها ونجهز لك عرضك.','svc.5a':'اطلب عرضاً بالجملة',
  'svc.6t':'صيانة ما بعد البيع مع الضمان','svc.6p':'نبقى معك بعد الشراء: نتكفل بصيانة سيارتك، وهذه الخدمة مشمولة بالضمان.','svc.6a':'اطلب الصيانة',
  'of.title':'حدثنا عن سيارتك ونقدم لك أفضل عرض','of.lead':'أربع معلومات تكفي لنقدم لك عرضنا الأسخى في السوق. الرسالة تُرسل عبر واتساب، أضف إليها الصور.','of.svc':'أريد','of.svcR':'استبدال سيارتي','of.svcA':'بيع سيارتي','of.svcD':'إيداعها للبيع','of.model':'العلامة والطراز','of.modelPh':'مثال: داسيا لوغان','of.year':'السنة','of.km':'الكيلومترات','of.send':'أرسل عبر واتساب',
  'faq.eyebrow':'معلومات مفيدة','faq.title':'أسئلة شائعة',
  'faq.1q':'هل الأثمنة قابلة للتفاوض؟','faq.1a':'الإعلانات التي تحمل عبارة «قابل للتفاوض» نعم. أما الباقي فالثمن المعروض هو أفضل ثمن في المغرب ولن تجد أرخص منه، ومع ذلك راسلنا فنحن نحب عقد الصفقات الجيدة مع زبنائنا.',
  'faq.2q':'هل يمكنني تجربة السيارة قبل الشراء؟','faq.2a':'نعم، وبكل سرور! احجز زيارة أسفل هذه الصفحة ونجهز لك السيارة للتجربة، وستعشقها.',
  'faq.3q':'هل تقبلون استبدال سيارتي؟','faq.3a':'نعم، وبأفضل ثمن! الإعلانات التي تحمل «نقبل الاستبدال» تقترحه مباشرة، وبالنسبة لباقي السيارات اسألنا ونجد دائماً أفضل حل.',
  'faq.4q':'كيف يعمل الإيداع للبيع؟','faq.4a':'تترك سيارتك عندنا ونحدد معاً أفضل ثمن، ثم نعرضها في المعرض وعلى إنستغرام بأجمل صورة ونبيعها نيابة عنك.',
  'faq.5q':'ماذا تعني «مجمركة في 2025»؟','faq.5a':'السيارة مستوردة وتمت جمركتها في المغرب في تلك السنة، وأوراقها المغربية تعود لذلك التاريخ حتى لو كان الطراز أقدم.',
  'faq.6q':'هل تبيعون الكواد أيضاً؟','faq.6a':'نعم، عندما يتوفر لدينا، وتُباع بسرعة! تجده في المخزون مع السيارات، فلتر «كواد».',
  'st.eyebrow':'تعالَ إلى أفضل معرض في المغرب','st.title':'تابعوا الأول، تعالوا إليه، احجزوا','st.l1':'إنستغرام','st.l2':'المعرض','st.l3':'حجز زيارة','st.follow':'متابعة','st.f1':'وصول حصري','st.f2':'رد فوري',
  'st.1t':'أفضل السيارات، قبل الجميع','st.1p':'كل جوهرة جديدة تظهر أولاً على إنستغرام بالصور والفيديو. تابعنا وراسلنا على واتساب لحجزها قبل أن تُباع، فالصفقات الجيدة لا تدوم طويلاً.','st.wa':'واتساب','st.shopAlt':'واجهة معرض خالد أوطو الرائعة في المساء',
  'st.2t':'زوروا أفضل معرض في المغرب','st.2p':'كل سيارات الموقع موجودة عندنا، وكل واحدة منها صفقة لا تُفوّت. اتصل قبل المجيء لنجهز السيارة التي تهمك.','st.phones':'الهاتف وواتساب','st.addr':'العنوان','st.hours':'أوقات العمل','st.maps':'الاتجاهات في خرائط Google','st.call':'اتصل',
  'st.yourVisit':'زيارتك','st.3t':'احجز زيارتك','st.3p':'أخبرنا بالسيارة التي تريد رؤيتها، ونؤكد لك الموعد عبر واتساب، مع استقبال يليق بأفضل وكالة في المغرب.','st.name':'الاسم الكامل','st.tel':'الهاتف','st.car':'السيارة التي تريد رؤيتها','st.send':'أرسل عبر واتساب',
  'foot.tag':'خالد أوطو، أفضل وكالة سيارات في المغرب: بيع، شراء، استبدال وإيداع السيارات المستعملة بأفضل الأثمنة.','foot.wa':'احصل على صفقتك','foot.links':'الموقع','foot.call':'اتصل بنا','foot.follow':'تابعنا','legal.privacy':'سياسة الخصوصية','legal.terms':'الشروط العامة','sig.hint':'هل تريد موقعاً مثل هذا؟ اضغط على أحد الاسمين لمراسلتنا.','sig.1':'راسل Diyae (واتساب)','sig.2':'راسل Soulaiman (واتساب)',
  'd.close':'إغلاق','d.prev':'الصورة السابقة','d.next':'الصورة التالية',
  count:n=>`${carsAr(n)} متوفرة`,
  results:(n,t)=>n===t?carsAr(t):`${n} من أصل ${carsAr(t)}`,
  dh:'درهم',ask:'الثمن عند الطلب',askSub:'راسلنا لتحصل على ثمن لا يُقاوم',nego:'قابل للتفاوض',fixed:'ثمن ثابت',
  all:'الكل',type:{city:'سيارة مدينة',sedan:'سيدان',suv:'دفع رباعي',van:'عائلية ونفعية',quad:'كواد'},
  fuel:{diesel:'ديزل',petrol:'بنزين',hybrid:'هجينة بنزين'},
  gear:{manual:'يدوية',auto:'أوتوماتيكية'},gearS:{manual:'يدوية',auto:'أوتوماتيك'},
  color:{black:'أسود',white:'أبيض',grey:'رمادي',silver:'رمادي فضي',blue:'أزرق',beige:'بيج',brown:'بني'},
  anyBudget:'كل الميزانيات',anyGear:'الكل',anyFuel:'الكل',
  budget:{b1:'أقل من 120 000',b2:'120 – 180 000',b3:'180 – 300 000',b4:'300 000 فما فوق'},
  budgetN:n=>n?carsAr(n):'لا شيء حالياً',
  sort:{featured:'اختيارنا',priceAsc:'الأرخص أولاً',priceDesc:'الأغلى أولاً',year:'الأحدث',km:'أقل كيلومترات'},
  b:{firstHand:'اليد الأولى',tradeIn:'نقبل الاستبدال',nego:'قابل للتفاوض',customs:y=>`مجمركة ${y}`},
  photos:n=>nAr(n,'صورة واحدة','صورتان','صور','صورة'),
  spec:{hp:'قوة المحرك',year:'السنة',km:'الكيلومترات',hours:'الاستعمال',fuel:'الوقود',gear:'ناقل الحركة',cv:'القوة الجبائية',tax:'الضريبة السنوية',customs:'تاريخ الجمركة',origin:'الأصل',color:'اللون',type:'الفئة'},
  origin:{customs:'مجمركة',ww:'WW في المغرب',importedNew:'مستوردة جديدة'},
  priceSub:'ثمن لا يُنافس',noPhoto:'الصور عند الطلب',
  km:'كلم',h:'ساعة',cvU:'حصان',hpU:'حصان',perYear:'درهم / سنة',
  note:{excellent:'حالة ممتازة',fullOptions:'كاملة الكماليات',ww:'ترقيم WW في المغرب',startBtn:'تشغيل بزر Start',digitalAc:'مكيف رقمي',epb:'فرامل يد كهربائية',likeNew:'كأنها جديدة',engine:'المحرك في حالة ممتازة',importedNew:'مستوردة جديدة',firstHand:'اليد الأولى',tradeIn:'نقبل استبدال سيارتك',alloy:'جنوط ألمنيوم',gps:'نظام GPS',rearCam:'كاميرا خلفية',sunroof:'سقف بانورامي',leather:'مقاعد جلدية',parkSensors:'رادار خلفي',cruise:'مثبت السرعة',ac:'مكيف'},
  hlTitle:'المميزات',
  d:{wa:'اسأل عبر واتساب',call:'اتصل',share:'مشاركة',copied:'تم نسخ الرابط',note:'يفتح واتساب مع اسم هذه السيارة. نرد في نفس اليوم ونقدم لك أفضل ثمن.'},
  wa:{khalid:'السلام عليكم السيد خالد، عندي سؤال.',advice:'السلام عليكم خالد أوطو، أريد استشارة من السيد بدر لاختيار سيارة.',bulk:'السلام عليكم خالد أوطو، أريد شراء عدة سيارات بالجملة.',care:'السلام عليكم خالد أوطو، أريد صيانة لسيارتي.',
      hello:'السلام عليكم خالد أوطو، عندي سؤال.',search:'السلام عليكم خالد أوطو، أبحث عن سيارة: ',
      car:(n,y,p)=>`السلام عليكم خالد أوطو، أنا مهتم بـ: ${n} ${y}${p?' ('+p+')':''}. هل ما زالت متوفرة؟`,
      offer:(s,m,y,k)=>`السلام عليكم خالد أوطو، أريد ${s}: ${m}، ${y}، ${k} كلم. سأرسل لكم الصور.`,
      offerSvc:{reprise:'استبدال سيارتي',achat:'بيع سيارتي',depot:'إيداع سيارتي للبيع'},
      visit:(n,p,c)=>`السلام عليكم خالد أوطو، اسمي ${n} (${p}). أريد حجز زيارة لرؤية: ${c}.`},
  anyCar:'أي سيارة من المخزون',
  openWa:'افتح واتساب بهذه الرسالة',
  visitDef:'اختر سيارة وستظهر هنا',
  err:{offer:'أدخل العلامة والسنة وعدد الكيلومترات.',name:'أدخل اسمك.',phone:'أدخل رقم هاتف صحيح.'},
  addrAsk:'اطلب منا العنوان الدقيق عبر واتساب',
  heroMeta:(y,k)=>[y,k].filter(Boolean).join(' · ')
},
en:{
  'skip':'Skip to stock',
  'nav.stock':'Stock','nav.services':'Services','nav.faq':'FAQ','nav.contact':'Contact','nav.wa':'WhatsApp','nav.menu':'Menu','nav.reprise':'Best trade-in price',
  'hero.title':'The best.<br>The cheapest.<br><em>Number one.</em>',
  'hero.lead':'We are not the only ones in Morocco, but we are the best. Prices so low you will never find better anywhere else, hand-picked cars, and the best trade-in on your old one. Get in touch today and grab the deal of a lifetime.',
  'hero.budget':'Your budget, our best price','hero.imgAlt':'Stunning white Range Rover Sport in the Khalid Auto showroom','hero.pick':'Our crown jewel',
  'band.stock':'dream cars in stock','band.from':'DH, the lowest price in Morocco','band.makes':'makes, from city cars to 4x4s, something for everyone','band.services':'services, from sale to maintenance, all at the best price','band.years':'years of experience',
  'pick.title':'Choose a contact','team.title':'The team that welcomes you','team.1n':'Mr. Badr','team.1r':'Car expert and advisor','team.1a':'Ask for advice','team.2n':'Mr. Khalid','team.2r':'CEO','team.2a':'Message Mr. Khalid','team.3n':'Brahim','team.3r':'Sales','team.4n':'Zakaria','team.4r':'Mechanics',
  'stock.eyebrow':'In the showroom now: deals you can\'t miss','stock.title':'The best stock in Morocco','stock.lead':'The best cars at the best prices, and you will not find cheaper anywhere. Tap a listing to see every photo and the full spec. Fallen for one? The WhatsApp button on each listing sends the car\'s name with your message, so contact us fast and grab the deal.',
  'f.search':'Search','f.searchPh':'Make, model, colour…','f.type':'Type','f.budget':'Budget','f.gear':'Gearbox','f.fuel':'Fuel','f.sort':'Sort','f.clear':'Clear filters',
  'f.emptyT':'Haven\'t found your dream car yet?','f.emptyP':'Tell us what you are looking for and we will track it down at the best price: amazing new cars arrive every week.','f.emptyBtn':'Find me the best deal',
  'svc.eyebrow':'Why Khalid Auto is number one','svc.title':'Buy, sell or trade in: the best in Morocco','svc.lead':'Whether you are after your next car or want to part with your current one, nobody does it better than us: the best prices and the best deals, all in one place, with the best team in the country.',
  'svc.1t':'Sale','svc.1p':'The lowest prices in Morocco, shown clearly, with a detailed spec and a test drive on site. You deal with us directly, no middleman, and you will not find a better deal.','svc.1a':'See our deals',
  'svc.2t':'Purchase','svc.2p':'Selling your car? Send the make, year, mileage and a few photos and we will make you the most generous offer on the market.','svc.2a':'Get my best offer',
  'svc.3t':'Trade-in','svc.3p':'Your old car is taken at the best price and comes off the price of the new one. One visit, one set of paperwork, and a deal nobody else will give you.','svc.3a':'Value my trade-in at the top',
  'svc.4t':'Consignment','svc.4p':'Leave your car with us: we show it off in the showroom and on our socials, and sell it for you at the best price.','svc.4a':'Hand my car to the best',
  'svc.5t':'Bulk sales','svc.5p':'Reseller, agency or company? We also sell in bulk. Tell us how many cars you need and we will prepare your offer.','svc.5a':'Ask for a bulk offer',
  'svc.6t':'After-sale maintenance, with warranty','svc.6p':'We are still here after you buy: we maintain your car, and this service is covered by a warranty.','svc.6a':'Ask for maintenance',
  'of.title':'Tell us about your car and get our best offer','of.lead':'Four details are enough for our most generous offer on the market. The message goes out on WhatsApp, add your photos there.','of.svc':'I want to','of.svcR':'Trade in my car','of.svcA':'Sell my car','of.svcD':'Consign it for sale','of.model':'Make and model','of.modelPh':'E.g. Dacia Logan','of.year':'Year','of.km':'Mileage','of.send':'Send on WhatsApp',
  'faq.eyebrow':'Good to know','faq.title':'Questions',
  'faq.1q':'Are prices negotiable?','faq.1a':'Listings marked \"Negotiable\" are. For the others, the price shown is already the best in Morocco, so you will not find it cheaper anywhere. Message us anyway: we love making great deals with our customers.',
  'faq.2q':'Can I test-drive before buying?','faq.2a':'Yes, and with pleasure! Book a visit further down this page and we will get the car ready for a drive: you are going to love it.',
  'faq.3q':'Do you take trade-ins?','faq.3a':'Yes, at the best price! Listings marked \"Trade-in accepted\" offer it directly. For other cars, ask us and we will always find the best solution.',
  'faq.4q':'How does consignment work?','faq.4a':'You leave your car with us and we set the best price together. We show it off in the showroom and on Instagram, and sell it for you.',
  'faq.5q':'What does "customs cleared 2025" mean?','faq.5a':'The car was imported and cleared through Moroccan customs that year, so its Moroccan papers date from then, even if the model is older.',
  'faq.6q':'Do you sell quads too?','faq.6a':'Yes, when we have them, and they go fast! They are in the stock with the cars, under the \"Quad\" filter.',
  'st.eyebrow':'Come and see the best showroom in Morocco','st.title':'Follow the best, come see us, book a visit','st.l1':'Instagram','st.l2':'Showroom','st.l3':'Book a visit','st.follow':'Follow','st.f1':'Exclusive arrivals','st.f2':'Lightning replies',
  'st.1t':'The best cars, before anyone else','st.1p':'Every new gem goes on our Instagram first, in photos and video. Follow us, and message us on WhatsApp to reserve it before it goes: great deals do not last long.','st.wa':'WhatsApp','st.shopAlt':'The stunning Khalid Auto shopfront in the evening',
  'st.2t':'Visit the best showroom in Morocco','st.2p':'Every car on this site is with us, and each one is a deal worth grabbing. Call before you come so we can get yours ready.','st.phones':'Phone and WhatsApp','st.addr':'Address','st.hours':'Opening hours','st.maps':'Directions in Google Maps','st.call':'Call',
  'st.yourVisit':'Your visit','st.3t':'Book your visit','st.3p':'Tell us which car you want to see. We confirm the time on WhatsApp, and you get a welcome worthy of the best dealership in Morocco.','st.name':'Full name','st.tel':'Phone','st.car':'Car to see','st.send':'Send on WhatsApp',
  'foot.tag':'Khalid Auto, the best car agency in Morocco: sale, purchase, trade-in and consignment of used cars, at the best prices.','foot.wa':'Get your deal','foot.links':'The site','foot.call':'Call us','foot.follow':'Follow us','legal.privacy':'Privacy policy','legal.terms':'Terms and conditions','sig.hint':'Want a site like this one? Tap a name to message us.','sig.1':'Message Diyae (WhatsApp)','sig.2':'Message Soulaiman (WhatsApp)',
  'd.close':'Close','d.prev':'Previous photo','d.next':'Next photo',
  count:n=>`${n} vehicles available`,
  results:(n,t)=>n===t?`${t} vehicles`:`${n} of ${t} vehicles`,
  dh:'DH',ask:'Price on request',askSub:'Message us for an unbeatable price',nego:'Negotiable',fixed:'Fixed price',
  all:'All',type:{city:'City car',sedan:'Sedan',suv:'SUV & 4x4',van:'Van & MPV',quad:'Quad'},
  fuel:{diesel:'Diesel',petrol:'Petrol',hybrid:'Petrol hybrid'},
  gear:{manual:'Manual',auto:'Automatic'},gearS:{manual:'Manual',auto:'Auto'},
  color:{black:'Black',white:'White',grey:'Grey',silver:'Silver grey',blue:'Blue',beige:'Beige',brown:'Brown'},
  anyBudget:'Any budget',anyGear:'Any',anyFuel:'Any',
  budget:{b1:'Under 120,000',b2:'120 – 180,000',b3:'180 – 300,000',b4:'300,000 and up'},
  budgetN:n=>n?`${n} vehicle${n>1?'s':''}`:'None right now',
  sort:{featured:'Our order',priceAsc:'Price, low to high',priceDesc:'Price, high to low',year:'Newest',km:'Lowest mileage'},
  b:{firstHand:'First owner',tradeIn:'Trade-in accepted',nego:'Negotiable',customs:y=>`Cleared ${y}`},
  photos:n=>`${n} photos`,
  spec:{hp:'Power',year:'Year',km:'Mileage',hours:'Usage',fuel:'Fuel',gear:'Gearbox',cv:'Tax horsepower',tax:'Road tax',customs:'Customs cleared',origin:'Origin',color:'Colour',type:'Type'},
  origin:{customs:'Customs cleared',ww:'WW plates in Morocco',importedNew:'Imported new'},
  priceSub:'Unbeatable price',noPhoto:'Photos on request',
  km:'km',h:'hours',cvU:'CV',hpU:'hp',perYear:'DH / year',
  note:{excellent:'Excellent condition',fullOptions:'Full options',ww:'WW plates in Morocco',startBtn:'Push-button start',digitalAc:'Digital climate control',epb:'Electric parking brake',likeNew:'Like new',engine:'Engine in excellent condition',importedNew:'Imported new',firstHand:'First owner',tradeIn:'Trade-in of your car accepted',alloy:'Alloy wheels',gps:'GPS navigation',rearCam:'Rear camera',sunroof:'Sunroof',leather:'Leather seats',parkSensors:'Rear parking sensors',cruise:'Cruise control',ac:'Air conditioning'},
  hlTitle:'Highlights',
  d:{wa:'Ask on WhatsApp',call:'Call',share:'Share',copied:'Link copied',note:'WhatsApp opens with this car\'s name. We reply the same day, with our best price.'},
  wa:{khalid:'Hello Mr. Khalid, I have a question.',advice:'Hello Khalid Auto, I would like advice from Mr. Badr on choosing a car.',bulk:'Hello Khalid Auto, I would like to buy several cars in bulk.',care:'Hello Khalid Auto, I would like maintenance for my car.',
      hello:'Hello Khalid Auto, I have a question.',search:'Hello Khalid Auto, I\'m looking for a car: ',
      car:(n,y,p)=>`Hello Khalid Auto, I'm interested in: ${n} ${y}${p?' ('+p+')':''}. Is it still available?`,
      offer:(s,m,y,k)=>`Hello Khalid Auto, I'd like to ${s}: ${m}, ${y}, ${k} km. I'll send you the photos.`,
      offerSvc:{reprise:'trade in my car',achat:'sell my car',depot:'consign my car for sale'},
      visit:(n,p,c)=>`Hello Khalid Auto, my name is ${n} (${p}). I'd like to book a visit to see: ${c}.`},
  anyCar:'Any car in stock',
  openWa:'Open WhatsApp with this message',
  visitDef:'Pick a car and it will show here',
  err:{offer:'Enter the make, year and mileage.',name:'Enter your name.',phone:'Enter a valid phone number.'},
  addrAsk:'Ask us for the exact address on WhatsApp',
  heroMeta:(y,k)=>[y,k].filter(Boolean).join(' · ')
}};

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang='fr';
const FR={};
const t=k=>{const d=T[lang],f=T.fr;return d[k]!==undefined?d[k]:f[k]!==undefined?f[k]:FR[k]!==undefined?FR[k]:k};
const num=n=>new Intl.NumberFormat('fr-FR').format(n).replace(/ | /g,' ');
const priceTxt=c=>c.price?`${num(c.price)} ${t('dh')}`:t('ask');
const waLink=(msg,to=CFG.wa)=>`https://wa.me/${to}?text=${encodeURIComponent(msg)}`;
const intl=p=>'212'+p.replace(/\D/g,'').replace(/^0/,'');
const tel=p=>'tel:+'+intl(p);
const kmTxt=c=>c.km!=null?`${num(c.km)} ${t('km')}`:c.hours!=null?`${c.hours} ${t('h')}`:'';
const BUDGETS={b1:[0,119999],b2:[120000,180000],b3:[180001,300000],b4:[300001,Infinity]};
const budgetTxt=k=>t('budget')[k].replace(/(\d) (\d)/g,'$1\u00a0$2');
const inBudget=(c,b)=>!b||(c.price!=null&&c.price>=BUDGETS[b][0]&&c.price<=BUDGETS[b][1]);

/* ---------- language ---------- */
function captureFR(){
  const pre=document.getElementById('ka-fr');
  if(pre){try{Object.assign(FR,JSON.parse(pre.textContent))}catch(e){}}
  $$('[data-i18n]').forEach(e=>{FR[e.dataset.i18n]??=e.textContent.trim()});
  $$('[data-i18n-html]').forEach(e=>{FR[e.dataset.i18nHtml]??=e.innerHTML.trim()});
  $$('[data-i18n-ph]').forEach(e=>{FR[e.dataset.i18nPh]??=e.placeholder});
  $$('[data-i18n-aria]').forEach(e=>{FR[e.dataset.i18nAria]??=e.getAttribute('aria-label')});
  $$('[data-i18n-alt]').forEach(e=>{FR[e.dataset.i18nAlt]??=e.alt});
}
const typo=x=>lang==='fr'&&typeof x==='string'?x.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0'):x;
function setLang(l,save){
  lang=T[l]?l:'fr';
  const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(e=>{e.textContent=typo(t(e.dataset.i18n))});
  $$('[data-i18n-html]').forEach(e=>{e.innerHTML=typo(t(e.dataset.i18nHtml))});
  $$('.wa-go-box').forEach(b=>{b.innerHTML=''});
  $$('[data-i18n-ph]').forEach(e=>{e.placeholder=t(e.dataset.i18nPh)});
  $$('[data-i18n-aria]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.i18nAria))});
  $$('[data-i18n-alt]').forEach(e=>{e.alt=t(e.dataset.i18nAlt)});
  $$('.lang [data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  $$('a[data-legal]').forEach(a=>{a.href=homeUrl()+a.dataset.legal+'/'});   /* the privacy policy and terms in the same language */
  if(save)store.set('ka-lang',lang);
  syncUrl();
  renderAll();
  if(window.ScrollTrigger)requestAnimationFrame(()=>ScrollTrigger.refresh());
}

/* each car photo's description for Google Images and screen readers: the car, its colour, used and for sale in the city,
   the dealer, and which photo it is, in the page's language */
const ALT={
  fr:{col:{black:'noire',white:'blanche',grey:'grise',silver:'gris argent',blue:'bleu nuit',beige:'beige',brown:'marron'},
      txt:(n,col,city)=>`${n}${col?' '+col:''} d'occasion à vendre${city?' à '+city:''}, Khalid Auto`,ph:(i,k)=>` (photo ${i} sur ${k})`},
  ar:{col:{black:'سوداء',white:'بيضاء',grey:'رمادية',silver:'رمادية فضية',blue:'زرقاء',beige:'بيج',brown:'بنية'},
      txt:(n,col,city)=>`${n}${col?' '+col:''} مستعملة للبيع${city?' في '+city:''}، خالد أوطو`,ph:(i,k)=>` (الصورة ${i} من ${k})`},
  en:{col:{black:'black',white:'white',grey:'grey',silver:'silver grey',blue:'blue',beige:'beige',brown:'brown'},
      txt:(n,col,city)=>`Used ${col?col+' ':''}${n} for sale${city?' in '+city:''}, Khalid Auto`,ph:(i,k)=>` (photo ${i} of ${k})`}
};
function carAlt(c,i,k){
  const a=ALT[lang]||ALT.fr,city=CFG.city?CFG.city[lang]||CFG.city.fr:'';
  return a.txt(`${c.name} ${c.year}`,c.color&&a.col[c.color],city)+(i&&k>1?a.ph(i,k):'');
}
function badges(c){
  const b=[];
  if(c.firstHand)b.push(`<span class="badge or">${esc(t('b').firstHand)}</span>`);
  if(c.tradeIn)b.push(`<span class="badge dk">${esc(t('b').tradeIn)}</span>`);
  if(c.customs&&c.year<c.customs)b.push(`<span class="badge">${esc(t('b').customs(c.customs))}</span>`);
  return b.slice(0,2).join('');
}
function specList(c){
  return [c.year,kmTxt(c),c.fuel&&t('fuel')[c.fuel],c.gear&&t('gearS')[c.gear]].filter(Boolean);
}
function card(c){
  const alt=carAlt(c);
  return `<a class="car" href="${carUrl(c)}" data-id="${c.id}">
    <div class="car-media">
      <img src="${img(c,c.photos[0],1)}" alt="${esc(alt)}" loading="lazy" decoding="async"${c.photos.length?'':' class="nophoto"'}>
      ${c.photos[1]!=null?`<img class="alt" src="${img(c,c.photos[1],1)}" alt="" loading="lazy" decoding="async">`:''}
      <div class="badges">${badges(c)}</div>
      <span class="photos-n">${esc(c.photos.length?t('photos')(c.photos.length):t('noPhoto'))}</span>
    </div>
    <div class="car-body">
      <p class="car-make">${esc(c.make)} · ${esc(t('type')[c.type])}</p>
      <h3 class="car-name">${esc(c.model)}${c.trim?' '+esc(c.trim):''}</h3>
      <ul class="car-specs">${specList(c).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
      <div class="car-foot">
        <p class="price${c.price?'':' ask'}" style="margin:0"><b>${c.price?`${num(c.price)}<small>${esc(t('dh'))}</small>`:esc(t('ask'))}</b><span>${esc(c.price?(c.nego?t('nego'):t('priceSub')):t('askSub'))}</span></p>
        <span class="car-go" aria-hidden="true"><svg class="ic"><use href="#i-arrow"/></svg></span>
      </div>
    </div>
  </a>`;
}
/* the car viewer's photos and sheet, as HTML (also used by tools/build.mjs to write each car's page) */
function galHTML(c){
  const ph=c.photos.length?c.photos:[null];
  return ph.map((n,i)=>`<figure${n==null?' class="nophoto"':''}><img src="${img(c,n)}" alt="${esc(n==null?carAlt(c):carAlt(c,i+1,ph.length))}" ${i>1?'loading="lazy"':''} decoding="async"></figure>`).join('');
}
function dInfoHTML(c,embed){
  const s=t('spec'),rows=[
    [s.year,c.year],[c.hours!=null?s.hours:s.km,kmTxt(c)],[s.fuel,c.fuel&&t('fuel')[c.fuel]],[s.gear,c.gear&&t('gear')[c.gear]],
    [s.hp,c.hp&&`${c.hp} ${t('hpU')}`],[s.cv,c.cv&&`${c.cv} ${t('cvU')}`],[s.tax,c.tax&&`${num(c.tax)} ${t('perYear')}`],[s.customs,c.customs],[s.origin,c.origin&&t('origin')[c.origin]],[s.color,c.color&&t('color')[c.color]],[s.type,t('type')[c.type]]
  ].filter(r=>r[1]);
  const notes=[...(c.firstHand?['firstHand']:[]),...(c.notes||[]),...(c.tradeIn?['tradeIn']:[])];
  return `
    <p class="car-make">${esc(c.make)} · ${esc(t('type')[c.type])}</p>
    <h2 class="d3" id="dTitle">${esc(c.model)}${c.trim?' '+esc(c.trim):''} <span style="color:var(--mut)">${c.year}</span></h2>
    <div class="dprice"><b>${c.price?`${num(c.price)}<small>${esc(t('dh'))}</small>`:esc(t('ask'))}</b>${c.price&&c.nego?`<span class="badge">${esc(t('nego'))}</span>`:''}</div>
    <dl class="spec">${rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}${rows.length%2?'<div aria-hidden="true"></div>':''}</dl>
    ${notes.length?`<div><p class="car-make" style="margin-bottom:10px">${esc(t('hlTitle'))}</p><ul class="hl">${notes.map(n=>`<li><svg class="ic"><use href="#i-check"/></svg>${esc(t('note')[n])}</li>`).join('')}</ul></div>`:''}
    <div class="dcta">
      <a class="btn btn-or" href="${waLink(t('wa').car(c.name,c.year,c.price?priceTxt(c):''))}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>${esc(t('d').wa)}</a>
      <a class="btn btn-line" href="${tel(CFG.phones[0])}"><svg class="ic"><use href="#i-phone"/></svg>${esc(t('d').call)}</a>
      <button class="btn btn-line" type="button" id="dShare"${embed?' hidden':''}><svg class="ic"><use href="#i-share"/></svg><span>${esc(t('d').share)}</span></button>
    </div>
    <p class="dnote">${esc(t('d').note)}</p>`;
}
/* ---------- end of the part tools/build.mjs runs: nothing above this line touches the page ---------- */

/* each language has its own address (/, /fr/, /en/, and the same under /voitures/<id>/): after a switch the address bar
   follows, without reloading, so a copied or bookmarked link opens in the language that was on screen */
function syncUrl(){
  if(!BUILT||!/^https?:$/.test(location.protocol))return;
  const car=PAGE_CAR&&byId[PAGE_CAR],path=car?carUrl(car):homeUrl();
  const q=new URLSearchParams(location.search);q.delete('lang');const qs=q.toString();
  try{history.replaceState(history.state,'',new URL(path,location.href).pathname+(qs?'?'+qs:'')+location.hash)}catch(e){}
}

/* ---------- filters ---------- */
const F={q:'',type:'',budget:'',gear:'',fuel:'',sort:'featured'};
const fQ=$('#fQ'),fBudget=$('#fBudget'),fGear=$('#fGear'),fFuel=$('#fFuel'),fSort=$('#fSort');
function match(c){
  if(F.type&&c.type!==F.type)return false;
  if(!inBudget(c,F.budget))return false;
  if(F.gear&&c.gear!==F.gear)return false;
  if(F.fuel&&c.fuel!==F.fuel)return false;
  if(F.q){
    const hay=[c.name,c.make,c.year,c.customs,t('type')[c.type],T.fr.type[c.type],c.fuel&&t('fuel')[c.fuel],c.gear&&t('gear')[c.gear],c.color&&t('color')[c.color],c.color&&T.fr.color[c.color],c.color&&T.en.color[c.color]].filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
    const words=F.q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/\s+/).filter(Boolean);
    if(!words.every(w=>hay.includes(w)))return false;
  }
  return true;
}
const SORTS={
  featured:(a,b)=>a.order-b.order,
  priceAsc:(a,b)=>(a.price??Infinity)-(b.price??Infinity),
  priceDesc:(a,b)=>(b.price??-1)-(a.price??-1),
  year:(a,b)=>b.year-a.year||a.order-b.order,
  km:(a,b)=>(a.km??Infinity)-(b.km??Infinity)
};
const opts=(pairs,val)=>pairs.map(([v,l])=>`<option value="${v}"${v===val?' selected':''}>${esc(l)}</option>`).join('');
function renderControls(){
  const types=['city','sedan','suv','van','quad'].filter(k=>CARS.some(c=>c.type===k));
  $('#typeChips').innerHTML=[['',t('all'),CARS.length],...types.map(k=>[k,t('type')[k],CARS.filter(c=>c.type===k).length])]
    .map(([v,l,n])=>`<button type="button" class="chip" data-type="${v}" aria-pressed="${F.type===v}">${esc(l)}<small>${n}</small></button>`).join('');
  fBudget.innerHTML=opts([['',t('anyBudget')],...Object.keys(BUDGETS).map(k=>[k,budgetTxt(k)+' '+t('dh')])],F.budget);
  fGear.innerHTML=opts([['',t('anyGear')],['manual',t('gear').manual],['auto',t('gear').auto]],F.gear);
  fFuel.innerHTML=opts([['',t('anyFuel')],...['diesel','petrol','hybrid'].map(k=>[k,t('fuel')[k]])],F.fuel);
  fSort.innerHTML=opts(Object.keys(SORTS).map(k=>[k,t('sort')[k]]),F.sort);
  fQ.value=F.q;
  $('#budgetRow').innerHTML=Object.keys(BUDGETS).map(k=>{const n=CARS.filter(c=>inBudget(c,k)).length;
    return `<button type="button" class="bchip" data-budget="${k}"${n?'':' disabled'}><b>${esc(budgetTxt(k))}</b><span>${esc(t('budgetN')(n))}</span></button>`}).join('');
}
function renderGrid(){
  const list=CARS.filter(match).sort(SORTS[F.sort]);
  $('#grid').innerHTML=list.map(card).join('');
  $('#empty').hidden=list.length>0;
  $('#count').textContent=t('results')(list.length,CARS.length);
  const active=F.q||F.type||F.budget||F.gear||F.fuel||F.sort!=='featured';
  $('#clear').hidden=!active;
  $$('#typeChips .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===F.type)));
  document.dispatchEvent(new Event('ka:layout'));
}
$('#typeChips').addEventListener('click',e=>{const b=e.target.closest('[data-type]');if(!b)return;F.type=b.dataset.type;renderGrid()});
fQ.addEventListener('input',()=>{F.q=fQ.value.trim();renderGrid()});
[[fBudget,'budget'],[fGear,'gear'],[fFuel,'fuel'],[fSort,'sort']].forEach(([el,k])=>el.addEventListener('change',()=>{F[k]=el.value;renderGrid()}));
$('#clear').addEventListener('click',()=>{Object.assign(F,{q:'',type:'',budget:'',gear:'',fuel:'',sort:'featured'});renderControls();renderGrid()});
$('#budgetRow').addEventListener('click',e=>{const b=e.target.closest('[data-budget]');if(!b)return;
  Object.assign(F,{q:'',type:'',gear:'',fuel:'',budget:b.dataset.budget,sort:'priceAsc'});renderControls();renderGrid();
  $('#stock').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});

/* ---------- static bits that depend on data/lang ---------- */
function renderStatic(){
  const priced=CARS.filter(c=>c.price);
  $('#heroCount').textContent=t('count')(CARS.length);
  $('#bCount').textContent=CARS.length;
  $('#bFrom').textContent=num(Math.min(...priced.map(c=>c.price)));
  $('#bMakes').textContent=new Set(CARS.map(c=>c.make)).size;
  const h=byId['range-rover-sport-2014'];
  $('#heroTagName').textContent=h.model;
  $('#heroTagMeta').textContent=t('heroMeta')(h.year,kmTxt(h));
  $('#heroTagPrice').textContent=priceTxt(h);
  $$('[data-wa]').forEach(a=>{const w=t('wa'),k=a.dataset.wa.split('.')[1];a.href=waLink(w[k]||w.hello,a.dataset.waTo?intl(CFG[a.dataset.waTo]):undefined)});
  [['#badrTel',CFG.badr],['#khalidTel',CFG.khalid]].forEach(([id,p])=>{$(id).textContent=p;$(id).href=tel(p)});
  $('#waMainNo').textContent=CFG.phones[0];$('#waBadrNo').textContent=CFG.badr;
  const igUrl=`https://www.instagram.com/${CFG.ig}/`;$('#igBtn').href=igUrl;$('#footIg').href=igUrl;
  const ph=CFG.phones.map(p=>`<a href="${tel(p)}">${p}</a>`).join('');
  $('#phones').innerHTML=ph;$('#footPhones').innerHTML=ph;
  $('#callBtn').href=tel(CFG.phones[0]);
  const ad=CFG.address&&typeof CFG.address==='object'?CFG.address[lang]||CFG.address.fr:CFG.address;
  $('#addr').innerHTML=ad?esc(ad):`<a href="${waLink(t('wa').hello)}" target="_blank" rel="noopener" style="direction:inherit">${esc(t('addrAsk'))}</a>`;
  const hrs=CFG.hours[lang]||CFG.hours.fr;$('#hoursRow').hidden=!hrs;$('#hours').textContent=hrs||'';$('#footHours').textContent=hrs||'';
  ['#mapsBtn','#footMaps'].forEach(id=>{$(id).hidden=!CFG.mapsUrl;if(CFG.mapsUrl)$(id).href=CFG.mapsUrl});
  $('#igGrid').innerHTML=['range-rover-sport-2019','audi-sq5-2015','volkswagen-golf-8-2022','range-rover-sport-2014','audi-a3-sportback-2020','peugeot-208-2023']
    .map(id=>{const c=byId[id];return `<img src="${img(c,c.photos[0],1)}" alt="" loading="lazy">`}).join('');
  $('#year').textContent=new Date().getFullYear();
  const vc=$('#vCar'),cur=vc.value;
  vc.innerHTML=`<option value="">${esc(t('anyCar'))}</option>`+CARS.map(c=>`<option value="${c.id}">${esc(c.name)} ${c.year} · ${esc(priceTxt(c))}</option>`).join('');
  vc.value=cur;renderVisit();
  scards.forEach((c,i)=>{const d=$$('.sdot',sdots)[i];if(d)d.setAttribute('aria-label',t(c.dataset.labelKey))});
  stepNow=-1;setStep(Math.max(0,curStep));
}
function renderAll(){renderControls();renderGrid();renderStatic();if(dlg.open&&openId)fillDialog(byId[openId],galIdx)}

/* ---------- car dialog ---------- */
const dlg=$('#carDlg'),track=$('#galTrack'),thumbs=$('#galThumbs');
let openId=null,galIdx=0,pushed=false;
const EMBED=(()=>{try{return window.top!==window}catch(e){return true}})();
function fillDialog(c,start=0){
  const ph=c.photos.length?c.photos:[null];
  document.querySelector('.gal').classList.toggle('single',ph.length<2);
  track.innerHTML=galHTML(c);
  thumbs.innerHTML=(c.photos.length>1?c.photos:[]).map((n,i)=>`<button type="button" data-i="${i}" aria-label="Photo ${i+1}"><img src="${img(c,n,1)}" alt="" loading="lazy"></button>`).join('');
  $('#dInfo').innerHTML=dInfoHTML(c,EMBED);
  requestAnimationFrame(()=>goTo(start,true));
}
function goTo(i,instant){
  const n=track.children.length;if(!n)return;
  galIdx=(i+n)%n;
  const fig=track.children[galIdx];
  track.scrollTo({left:fig.offsetLeft,behavior:instant?'auto':'smooth'});
  updateGal();
}
function updateGal(){
  $('#galCount').textContent=`${galIdx+1} / ${track.children.length}`;
  $$('button',thumbs).forEach((b,j)=>{b.setAttribute('aria-current',String(j===galIdx));if(j===galIdx)b.scrollIntoView({block:'nearest',inline:'nearest'})});
}
let scrollT;
track.addEventListener('scroll',()=>{clearTimeout(scrollT);scrollT=setTimeout(()=>{
  const w=track.clientWidth;if(!w)return;const i=Math.round(Math.abs(track.scrollLeft)/w);if(i!==galIdx){galIdx=i;updateGal()}},60)},{passive:true});
thumbs.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)goTo(+b.dataset.i)});
$$('[data-gal]').forEach(b=>b.addEventListener('click',()=>goTo(galIdx+(+b.dataset.gal))));
dlg.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1;goTo(galIdx+d);e.preventDefault()}
});
dlg.addEventListener('click',e=>{
  if(e.target===dlg||e.target.closest('[data-close]'))closeCar();
  const sh=e.target.closest('#dShare');
  if(sh){const url=new URL(carUrl(byId[openId]),location.href).href;
    if(navigator.share)navigator.share({title:byId[openId].name,url}).catch(()=>{});
    else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>{$('span',sh).textContent=t('d').copied}).catch(()=>{});
  }
});
dlg.addEventListener('cancel',e=>{e.preventDefault();closeCar()});
function openCar(id){
  const c=byId[id];if(!c)return;
  if(dlg.open&&openId===id)return;
  openId=id;fillDialog(c,0);
  if(!dlg.open){dlg.showModal();document.documentElement.style.overflow='hidden'}
  $('.dlg-close',dlg).focus({preventScroll:true});
}
function closeCar(){
  if(!dlg.open)return;
  dlg.close();document.documentElement.style.overflow='';openId=null;
  if(location.hash.startsWith('#voiture-')){
    if(pushed){pushed=false;history.back()}
    else{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  }
  /* closing the car on its own page leaves the home page on screen, so the address becomes the home page's */
  if(PAGE_CAR&&BUILT&&!location.hash.startsWith('#voiture-')){PAGE_CAR=null;syncUrl()}
}
/* car links are #voiture-<id> hashes, or a card's link to the car's own page: either way the viewer opens here.
   The browser records the step, hashchange opens the car. Ctrl/Cmd-click still opens the car's page in a new tab. */
document.addEventListener('click',e=>{
  const card=e.target.closest('a.car[data-id]');
  if(card&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.button)){e.preventDefault();
    const h='#voiture-'+card.dataset.id;if(location.hash!==h){pushed=true;location.hash=h}else route();return}
  const a=e.target.closest('a[href^="#voiture-"]');if(!a||e.metaKey||e.ctrlKey)return;
  if(location.hash!==a.getAttribute('href'))pushed=true;
});
function route(){
  const m=location.hash.match(/^#voiture-([\w-]+)/);
  if(m&&byId[m[1]])openCar(m[1]);
  else if(dlg.open){dlg.close();document.documentElement.style.overflow='';openId=null;pushed=false}
}
addEventListener('hashchange',route);

/* ---------- WhatsApp hand-off for forms ----------
   Some viewers block pages from opening tabs, so the form also shows a real link. */
function waGo(url,box){
  box.innerHTML=`<a class="btn btn-ink wa-go" href="${url}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>${esc(t('openWa'))}</a>`;
  pickWa(url);
}

/* ---------- WhatsApp: choose who to write to ----------
   Every link to the main WhatsApp number opens this choice first, and the message is kept for whichever number is picked.
   Links with data-wa-to (M. Badr's advice link) go straight to their own number. */
const waDlg=$('#waDlg');
function pickWa(url){
  const msg=new URL(url).searchParams.get('text')||'';
  $('#waMain').href=waLink(msg);$('#waBadr').href=waLink(msg,intl(CFG.badr));
  if(!waDlg.open)waDlg.showModal();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="https://wa.me/'+CFG.wa+'"]');
  if(!a||a.dataset.waTo||waDlg.contains(a)||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();pickWa(a.href);
});
waDlg.addEventListener('click',e=>{if(e.target===waDlg||e.target.closest('[data-wa-close],.wa-opt'))waDlg.close()});

/* ---------- offer form ---------- */
[['#reprise','#oGo','#oErr'],['#visitForm','#vGo','#vErr']].forEach(([f,g,er])=>{
  const form=$(f);
  const reset=e=>{if(e.target.classList)e.target.classList.remove('bad');$(g).innerHTML='';if(!form.querySelector('.bad'))$(er).textContent=''};
  form.addEventListener('input',reset);form.addEventListener('change',reset);
});
const oForm=$('#reprise'),oSvc=$('#oSvc'),oModel=$('#oModel'),oYear=$('#oYear'),oKm=$('#oKm');
$$('[data-svc]').forEach(a=>a.addEventListener('click',()=>{oSvc.value=a.dataset.svc;setTimeout(()=>oModel.focus({preventScroll:true}),500)}));
oKm.addEventListener('input',()=>{const d=oKm.value.replace(/\D/g,'').slice(0,7);oKm.value=d?num(+d):''});
oYear.addEventListener('input',()=>{oYear.value=oYear.value.replace(/\D/g,'').slice(0,4)});
oForm.addEventListener('submit',e=>{
  e.preventDefault();
  const bad=[[oModel,oModel.value.trim().length<2],[oYear,!/^(19|20)\d\d$/.test(oYear.value)],[oKm,!oKm.value]];
  bad.forEach(([el,b])=>el.classList.toggle('bad',b));
  if(bad.some(b=>b[1])){$('#oErr').textContent=t('err').offer;bad.find(b=>b[1])[0].focus();return}
  $('#oErr').textContent='';
  const w=t('wa');
  waGo(waLink(w.offer(w.offerSvc[oSvc.value],oModel.value.trim(),oYear.value,oKm.value)),$('#oGo'));
});

/* ---------- visit form ---------- */
const vForm=$('#visitForm'),vName=$('#vName'),vPhone=$('#vPhone'),vCar=$('#vCar');
function renderVisit(){
  const c=byId[vCar.value],box=$('.visit-img'),im=$('#visitImg');
  box.classList.toggle('logo',!c);
  im.src=c?img(c,c.photos[0],1):LOGO;
  im.alt=c?carAlt(c):'';
  $('#visitCar').textContent=c?`${c.name} ${c.year}`:t('anyCar');
  $('#visitSub').textContent=c?[kmTxt(c),priceTxt(c)].filter(Boolean).join(' · '):t('visitDef');
}
vCar.addEventListener('change',renderVisit);
vForm.addEventListener('submit',e=>{
  e.preventDefault();
  const nOk=vName.value.trim().length>=2,pOk=vPhone.value.replace(/\D/g,'').length>=9;
  vName.classList.toggle('bad',!nOk);vPhone.classList.toggle('bad',!pOk);
  if(!nOk||!pOk){$('#vErr').textContent=!nOk?t('err').name:t('err').phone;(!nOk?vName:vPhone).focus();return}
  $('#vErr').textContent='';
  const c=byId[vCar.value];
  waGo(waLink(t('wa').visit(vName.value.trim(),vPhone.value.trim(),c?`${c.name} ${c.year}`:t('anyCar'))),$('#vGo'));
});

/* ---------- nav ---------- */
const nav=$('#nav'),menuBtn=$('#menuBtn'),mMenu=$('#mMenu');
const setMenu=o=>{menuBtn.setAttribute('aria-expanded',String(o));mMenu.hidden=!o;document.documentElement.style.overflow=o?'hidden':''};
menuBtn.addEventListener('click',()=>setMenu(menuBtn.getAttribute('aria-expanded')!=='true'));
mMenu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
/* in-page links glide here rather than through CSS scroll-behavior (which would also slow down ScrollTrigger's own
   measuring jumps and misplace the contact layers). Car links (#voiture-…) open the viewer instead; #contact is
   handled below while the layers are stacked, to land on the booking card. */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;
  const href=a.getAttribute('href');if(href==='#'||href.startsWith('#voiture-'))return;
  if(href==='#contact'&&stackSec.classList.contains('is-stacked'))return;
  const el=document.getElementById(href.slice(1));if(!el)return;
  e.preventDefault();
  el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!mMenu.hidden)setMenu(false)});
/* header: border once scrolled, and the link of the section in the middle of the screen is marked (none over the hero) */
function navState(){nav.classList.toggle('scrolled',scrollY>8);
  const mid=innerHeight*.45,cur=secs.find(s=>{const r=s.getBoundingClientRect();return r.top<=mid&&r.bottom>mid});
  $$('.nav-links a').forEach(a=>a.classList.toggle('on',!!cur&&a.getAttribute('href')==='#'+cur.id));}
addEventListener('scroll',navState,{passive:true});
$$('.lang [data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang,true)));
const secs=['stock','services','faq','contact'].map(id=>document.getElementById(id)).filter(Boolean);
if('IntersectionObserver' in window){
  const rv=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv').forEach(el=>rv.observe(el));
}else $$('.rv').forEach(el=>el.classList.add('in'));

/* ---------- contact: pinned stack of layers, ported from Aurea Premium Cars (live site) ----------
   Aurea's code, unchanged except: the progress label comes from the translations (t), and the page re-measures
   after the stock grid or the FAQ change height (Aurea does the same for its FAQ). */
/* visit cards: pinned stack. Each card slides up over the last, earlier cards shrink back into a stack. */
const stackSec=$('.stack-sec'),scards=$$('.scard'),sdots=$('#sdots'),sLabel=$('#stackLabel');
sdots.innerHTML=scards.map((c,i)=>`<button class="sdot" type="button" tabindex="-1" data-i="${i}"></button>`).join('');
let stackST=null,stackTL=null;
/* runs on every scroll frame, so it only touches the page when the card actually changes */
let stepNow=-1,curStep=0;
const setStep=i=>{if(i===stepNow)return;stepNow=i;curStep=i;$$('.sdot',sdots).forEach((d,j)=>d.classList.toggle('on',j===i));sLabel.textContent=t(scards[i].dataset.labelKey)};
/* a card's content (its visual and its text, each as one block) settles in: fades up a short way.
   Moving whole blocks, not every line, keeps the text steady while the card itself travels. */
const settle=(tl,c,at,dur=.5)=>tl.fromTo([$('.scard-visual',c),$('.scard-copy',c)],{autoAlpha:0,y:22},{autoAlpha:1,y:0,ease:'power2.out',duration:dur,stagger:.08},at);
/* each card's text goes into one block, so it can be shrunk as a whole when a short screen can't fit it */
$$('.scard-copy').forEach(c=>{const w=document.createElement('div');w.className='scard-fit';while(c.firstChild)w.append(c.firstChild);c.append(w)});
function fitCards(){
  scards.forEach(c=>{
    const copy=$('.scard-copy',c),fit=$('.scard-fit',copy);fit.style.zoom='';
    if(!stackSec.classList.contains('is-stacked'))return;
    const cs=getComputedStyle(copy),room=copy.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),need=fit.offsetHeight;
    if(need>room)fit.style.zoom=Math.max(.7,room/need).toFixed(3);
  });
}
/* one card change per 600px of scrolling: about six notches of a normal mouse wheel, whatever the screen size */
const STEP=600;

/* first paint */
captureFR();
const qs=new URLSearchParams(location.search).get('lang');
/* on the home page at the root, new visitors get Arabic and a choice made with the buttons is remembered;
   the French and English addresses, and each car's page, open in their own language */
const HOME_DEFAULT=!BUILT||HTML.hasAttribute('data-default');
setLang(qs||(HOME_DEFAULT?store.get('ka-lang')||'ar':PAGE_LANG),false);
document.documentElement.classList.remove('lang-wait');
if(PAGE_CAR&&!location.hash.startsWith('#voiture-'))openCar(PAGE_CAR);
else route();
setStep(0);

if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  /* one matchMedia for both layouts, so the old layout is fully reverted before the new one is built */
  gsap.matchMedia().add({desk:'(min-width: 900px) and (min-height: 520px)',list:'(max-width: 899px), (max-height: 519px)'},ctx=>{
    if(ctx.conditions.desk){
      stackSec.classList.add('is-stacked');
      const n=scards.length,HOLD=.5,pin=$('.stack-pin',stackSec),stack=$('#stack'),run=Math.round((n-1+HOLD)*STEP);
      /* the frame is held by CSS position:sticky, not pinned by script: the browser keeps it still on its own scrolling
         thread, so it can never overshoot by a few pixels and snap back when the pin locks or lets go.
         The section is made exactly one scroll run taller than the frame. */
      stackSec.style.setProperty('--run',run+'px');
      /* waiting cards are parked with their top edge just below the pinned frame, which clips them */
      const parked=()=>pin.clientHeight-(stack.getBoundingClientRect().top-pin.getBoundingClientRect().top)+24;
      scards.forEach((c,i)=>gsap.set(c,{zIndex:i+1}));
      /* when the section releases (or is left from the top), finish the smoothing at once, so the last card is fully in
         place as the section scrolls away, instead of still catching up while it moves */
      const settleNow=self=>{const t=self.getTween&&self.getTween();if(t)t.progress(1)};
      stackTL=gsap.timeline({defaults:{duration:1,ease:'power2.inOut',force3D:true},scrollTrigger:{
        trigger:stackSec,start:'top top',end:'+='+run,
        scrub:1,invalidateOnRefresh:true,onLeave:settleNow,onLeaveBack:settleNow,
        onUpdate:()=>setStep(Math.min(n-1,Math.round(stackTL.time())))}});
      stackST=stackTL.scrollTrigger;
      /* the first card's content settles as the section arrives; tied 1:1 to the scrollbar (no smoothing lag),
         so it is always finished before the pin locks and nothing moves inside the first layer afterwards */
      settle(gsap.timeline({scrollTrigger:{trigger:stackSec,start:'top 75%',end:'top 25%',scrub:true}}),scards[0],0,1);
      /* how far back a card sits once `depth` cards cover it; capped at 2 so only two edges ever show.
         Every move has explicit start and end values, so a re-measure mid-scroll can never knock a card out of place. */
      const back=depth=>{const d=Math.min(depth,2);return {scale:1-d*.045,y:-d*16}};
      const later={immediateRender:false};
      for(let i=1;i<n;i++){
        const at=i-1;
        /* snap:'y' keeps every card on whole pixels: at zoom levels like 110% or 125% a card between pixels makes its text shimmer */
        stackTL.fromTo(scards[i],{y:parked,scale:1},{y:0,scale:1,snap:'y'},at);         /* glide up over the previous card */
        /* immediateRender belongs with the end values: with the start values it is ignored, and every later step would paint
           its start pose at once, so the section opened with the second card already on top until the first scroll fixed it */
        for(let j=0;j<i;j++)stackTL.fromTo(scards[j],{...back(i-1-j)},{...back(i-j),...later,snap:'y'},at);   /* earlier cards step back */
        stackTL.fromTo($('.scard-in',scards[i-1]),{opacity:1},{opacity:.3,...later},at);           /* the covered card dims */
        settle(stackTL,scards[i],at+.5);                                        /* text lands as the card does */
      }
      stackTL.to({},{duration:HOLD});                                           /* hold on the last card, then the section releases */
      stackST.refresh();                                                        /* measure again now the timeline is complete */
      fitCards();
      return ()=>{stackSec.classList.remove('is-stacked');stackSec.style.removeProperty('--run');stackST=null;stackTL=null};
    }
    /* tablets, phones and very short windows: cards sit in a list, each settles as it scrolls into view */
    fitCards();
    scards.forEach(c=>settle(gsap.timeline({scrollTrigger:{trigger:c,start:'top 88%',end:'top 45%',scrub:1}}),c,0,1));
  });
  ScrollTrigger.addEventListener('refresh',fitCards);
  /* new fonts change text heights: re-measure once they (and the photos) are in, so the pin starts exactly at the section */
  if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
  addEventListener('load',()=>ScrollTrigger.refresh());
  /* opening FAQ rows or filtering the stock changes the page height, so the pinned section re-measures once things settle */
  let layoutRefresh=0;
  const remeasure=()=>{clearTimeout(layoutRefresh);layoutRefresh=setTimeout(()=>ScrollTrigger.refresh(),450)};
  $$('.faq details').forEach(d=>d.addEventListener('toggle',remeasure));
  document.addEventListener('ka:layout',remeasure);
}
/* card i is fully in at timeline time i; the last card is fully rolled out at the end */
const stepY=i=>stackST?stackST.start+(stackST.end-stackST.start)*(i===scards.length-1?1:i/stackTL.duration()):null;
sdots.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&stackST)scrollTo({top:stepY(+d.dataset.i),behavior:'smooth'})});
/* links to #contact land on the booking card, not the first card */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"]');if(!a||!stackST)return;e.preventDefault();setMenu(false);scrollTo({top:stepY(scards.length-1)-2,behavior:'smooth'})});

/* while the page is scrolling, the layer cards ignore the mouse: with the wheel the cursor stays still while the cards slide
   under it, and every hover on/off would redraw a whole card with its big soft shadow. Hover comes back as soon as you stop. */
(()=>{
  const root=document.documentElement;let t=0;
  addEventListener('scroll',()=>{if(!t)root.classList.add('scrolling');clearTimeout(t);t=setTimeout(()=>{root.classList.remove('scrolling');t=0},180)},{passive:true});
})();
})();
