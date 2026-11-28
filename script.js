/* Khalid Auto */
(()=>{
'use strict';

/* ---------- business details: edit here ---------- */
const CFG={
  wa:'212684590108',                                   /* main WhatsApp, international format, no + */
  phones:['06 84 59 01 08','07 00 37 25 64','06 61 60 97 77'],
  ig:'khalid_auto_kl1',
  address:'',                                           /* e.g. 'Av. Hassan II, Tanger'  (empty = hidden, "ask on WhatsApp" shown) */
  mapsUrl:'',                                           /* Google Maps link to the showroom (empty = button hidden) */
  hours:{fr:'',ar:'',en:''}                             /* e.g. {fr:'Tous les jours, 9h – 20h', ar:'كل يوم، 9 – 20', en:'Every day, 9am – 8pm'} */
};

/* ---------- stock ----------
   km / fuel / gear / cv / tax: null when unknown, and the line is simply not shown.
   photos: file numbers, first one is the cover. Files: assets/cars/<id>-<n>.webp and <id>-<n>-sm.webp */
const CARS=[
 {id:'range-rover-evoque-2021',make:'Land Rover',model:'Range Rover Evoque',type:'suv',year:2021,customs:2025,km:90000,fuel:'diesel',gear:'auto',cv:8,tax:1500,price:370000,nego:true,color:'white',photos:[0,1,2,3,4]},
 {id:'volkswagen-tiguan-r-line-2021',make:'Volkswagen',model:'Tiguan',trim:'Hybride',type:'suv',year:2021,customs:2025,km:120000,fuel:'hybrid',gear:'auto',price:415000,nego:true,color:'black',photos:[2,0,3,4,5,6,7,1,8]},
 {id:'kia-picanto-2025',make:'Kia',model:'Picanto',type:'city',year:2025,fuel:'petrol',gear:'auto',tax:350,price:135000,firstHand:true,tradeIn:true,color:'grey',photos:[1,0,2,3,4,5,6]},
 {id:'bmw-serie-5-2016',make:'BMW',model:'Série 5',type:'sedan',year:2016,km:150000,fuel:'diesel',gear:'auto',price:223000,nego:true,firstHand:true,color:'black',photos:[0,1,2,3,4]},
 {id:'range-rover-sport-2014-blanc',make:'Land Rover',model:'Range Rover Sport',type:'suv',year:2014,fuel:'diesel',gear:'auto',cv:12,price:null,tradeIn:true,color:'white',notes:['excellent','fullOptions','ww'],photos:[0,1,2,3,5,4]},
 {id:'range-rover-sport-2014-noir',make:'Land Rover',model:'Range Rover Sport',type:'suv',year:2014,km:180000,fuel:'diesel',gear:'auto',price:230000,color:'black',photos:[0,1,4,2,3]},
 {id:'volkswagen-touareg-v6-tdi',make:'Volkswagen',model:'Touareg',trim:'V6 TDI',type:'suv',year:2016,km:150000,fuel:'diesel',gear:'auto',price:147000,tradeIn:true,color:'black',photos:[0,1,3,2,4,5]},
 {id:'dacia-duster-2021',make:'Dacia',model:'Duster',type:'suv',year:2021,fuel:'diesel',gear:'manual',price:173000,nego:true,color:'grey',notes:['startBtn','digitalAc'],photos:[1,0,2,3,4,6,5]},
 {id:'peugeot-208-2023',make:'Peugeot',model:'208',type:'city',year:2023,fuel:'diesel',gear:'manual',price:132000,nego:true,firstHand:true,color:'white',photos:[1,0,2,3]},
 {id:'dacia-sandero-stepway-2024',make:'Dacia',model:'Sandero Stepway',type:'city',year:2024,km:80000,gear:'manual',price:147000,nego:true,color:'silver',notes:['startBtn','epb'],photos:[1,0,2,3,4]},
 {id:'hyundai-accent-2021',make:'Hyundai',model:'Accent',type:'sedan',year:2021,fuel:'diesel',gear:'manual',cv:6,tax:700,price:129000,color:'silver',photos:[0,2,3,1,4,5]},
 {id:'citroen-berlingo-2018',make:'Citroën',model:'Berlingo',type:'van',year:2018,km:140000,price:123500,nego:true,color:'white',notes:['likeNew'],photos:[1,0,2,3,4,5,6]},
 {id:'volkswagen-polo-cross-2012',make:'Volkswagen',model:'Polo Cross',type:'city',year:2012,fuel:'diesel',gear:'auto',cv:6,tax:700,price:119000,tradeIn:true,color:'black',notes:['importedNew'],photos:[1,0,4,5,3]},
 {id:'kia-picanto-auto-2021',make:'Kia',model:'Picanto',type:'city',year:2021,fuel:'petrol',gear:'auto',tax:350,price:117000,color:'black',photos:[0,1,3,2,4,5]},
 {id:'mercedes-c220-2005',make:'Mercedes-Benz',model:'Classe C 220 CDI',type:'sedan',year:2005,customs:2015,fuel:'diesel',gear:'manual',price:107000,nego:true,color:'black',notes:['engine'],photos:[0,3,4,1,2,5]},
 {id:'kia-picanto-2022',make:'Kia',model:'Picanto',type:'city',year:2022,km:95000,price:103000,nego:true,color:'white',photos:[1,0,2,3,4,5]},
 {id:'ford-fiesta-2012',make:'Ford',model:'Fiesta',type:'city',year:2012,fuel:'petrol',gear:'manual',tax:350,price:77000,nego:true,color:'black',photos:[1,0,2,3,4]},
 {id:'renault-kangoo-2007',make:'Renault',model:'Kangoo dCi',type:'van',year:2007,fuel:'diesel',price:73000,nego:true,tradeIn:true,color:'beige',photos:[0,1,2,3]},
 {id:'yamaha-grizzly-700-2024',make:'Yamaha',model:'Grizzly 700',type:'quad',year:2024,hours:50,price:130000,nego:true,color:'blue',photos:[0,2,3,1]}
];
CARS.forEach((c,i)=>{c.order=i;c.name=[c.make==='Land Rover'?'':c.make,c.model,c.trim||''].join(' ').replace(/\s+/g,' ').trim()});
const byId=Object.fromEntries(CARS.map(c=>[c.id,c]));
const img=(c,n,sm)=>`assets/cars/${c.id}-${n}${sm?'-sm':''}.webp`;

/* ---------- words (FR static text is read from the page itself) ---------- */
const T={
fr:{
  'st.l1':'Instagram','st.l2':'Showroom','st.l3':'Réserver une visite',
  count:n=>`${n} véhicule${n>1?'s':''} disponible${n>1?'s':''}`,
  results:(n,t)=>n===t?`${t} véhicules`:`${n} sur ${t} véhicules`,
  dh:'DH',ask:'Prix sur demande',askSub:'Écrivez-nous pour le prix',nego:'Négociable',fixed:'Prix ferme',
  all:'Tous',type:{city:'Citadine',sedan:'Berline',suv:'SUV & 4x4',van:'Ludospace',quad:'Quad'},
  fuel:{diesel:'Diesel',petrol:'Essence',hybrid:'Hybride essence'},
  gear:{manual:'Manuelle',auto:'Automatique'},gearS:{manual:'Manuelle',auto:'Auto'},
  color:{black:'Noir',white:'Blanc',grey:'Gris',silver:'Gris argent',blue:'Bleu',beige:'Beige'},
  anyBudget:'Tous les budgets',anyGear:'Toutes',anyFuel:'Tous',
  budget:{b1:'Moins de 120 000',b2:'120 – 180 000',b3:'180 – 300 000',b4:'300 000 et plus'},
  budgetN:n=>n?`${n} véhicule${n>1?'s':''}`:'Aucun pour l\'instant',
  sort:{featured:'Sélection',priceAsc:'Prix croissant',priceDesc:'Prix décroissant',year:'Plus récentes',km:'Moins de km'},
  b:{firstHand:'Première main',tradeIn:'Reprise acceptée',nego:'Négociable',customs:y=>`Dédouanée ${y}`},
  photos:n=>`${n} photos`,
  spec:{year:'Année',km:'Kilométrage',hours:'Utilisation',fuel:'Carburant',gear:'Boîte',cv:'Puissance fiscale',tax:'Vignette',customs:'Dédouanée en',color:'Couleur',type:'Catégorie'},
  km:'km',h:'heures',cvU:'CV',perYear:'DH / an',
  note:{excellent:'Excellent état',fullOptions:'Full options',ww:'Immatriculée WW au Maroc',startBtn:'Démarrage par bouton Start',digitalAc:'Climatisation digitale',epb:'Frein à main électrique',likeNew:'Comme neuve',engine:'Moteur en excellent état',importedNew:'Importée neuve',firstHand:'Première main',tradeIn:'Reprise de votre voiture acceptée'},
  hlTitle:'Points forts',
  d:{wa:'Demander sur WhatsApp',call:'Appeler',share:'Partager',copied:'Lien copié',note:'WhatsApp s\'ouvre avec le nom de cette voiture. Nous répondons le jour même.'},
  wa:{hello:'Bonjour Khalid Auto, j\'ai une question.',search:'Bonjour Khalid Auto, je cherche une voiture : ',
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
  'nav.stock':'المخزون','nav.services':'خدماتنا','nav.faq':'أسئلة','nav.contact':'اتصل بنا','nav.wa':'واتساب','nav.menu':'القائمة','nav.reprise':'استبدال سيارتي',
  'hero.title':'بيع.<br>شراء.<br><em>استبدال.</em>',
  'hero.lead':'سيارات مستعملة بثمن معروض في كل إعلان. اختر سيارتك هنا، جربها في المعرض، ويمكنك استبدال سيارتك القديمة إن أردت.',
  'hero.budget':'ميزانيتك','hero.imgAlt':'رينج روفر إيفوك بيضاء في معرض خالد أوطو','hero.pick':'اختيارنا',
  'band.stock':'سيارة في المخزون','band.from':'درهم، أقل ثمن','band.makes':'علامة، من السيارة الصغيرة إلى الدفع الرباعي','band.services':'خدمات: بيع، شراء، استبدال، إيداع',
  'stock.eyebrow':'في المعرض الآن','stock.title':'المخزون','stock.lead':'اضغط على أي إعلان لرؤية كل الصور والمواصفات. زر واتساب في كل إعلان يرسل اسم السيارة مع رسالتك.',
  'f.search':'بحث','f.searchPh':'العلامة، الطراز، اللون…','f.type':'الفئة','f.budget':'الميزانية','f.gear':'ناقل الحركة','f.fuel':'الوقود','f.sort':'الترتيب','f.clear':'مسح الفلاتر',
  'f.emptyT':'لا توجد نتيجة حالياً','f.emptyP':'أخبرنا بما تبحث عنه، تصلنا سيارات جديدة كل أسبوع.','f.emptyBtn':'أبحث عن سيارة',
  'svc.eyebrow':'ماذا نقدم','svc.title':'سيارة للشراء أو للبيع أو للاستبدال','svc.lead':'سواء كنت تبحث عن سيارتك القادمة أو تريد بيع سيارتك الحالية، كل شيء يتم في مكان واحد ومع نفس الفريق.',
  'svc.1t':'البيع','svc.1p':'ثمن معروض، مواصفات واضحة، وتجربة في المعرض. تتعامل معنا مباشرة بدون وسيط.','svc.1a':'شاهد المخزون',
  'svc.2t':'الشراء','svc.2p':'تريد بيع سيارتك؟ أرسل العلامة والسنة وعدد الكيلومترات وبعض الصور، ونقدم لك عرضاً.','svc.2a':'احصل على عرض',
  'svc.3t':'الاستبدال','svc.3p':'قيمة سيارتك القديمة تُخصم من ثمن السيارة الجديدة. زيارة واحدة وأوراق مرة واحدة.','svc.3a':'قيّم سيارتي',
  'svc.4t':'الإيداع للبيع','svc.4p':'اترك سيارتك عندنا: نعرضها في المعرض وعلى صفحاتنا، ونبيعها نيابة عنك.','svc.4a':'أودع سيارتي',
  'of.title':'حدثنا عن سيارتك','of.lead':'أربع معلومات تكفي لعرض أولي. الرسالة تُرسل عبر واتساب، أضف إليها الصور.','of.svc':'أريد','of.svcR':'استبدال سيارتي','of.svcA':'بيع سيارتي','of.svcD':'إيداعها للبيع','of.model':'العلامة والطراز','of.modelPh':'مثال: داسيا لوغان','of.year':'السنة','of.km':'الكيلومترات','of.send':'أرسل عبر واتساب',
  'faq.eyebrow':'معلومات مفيدة','faq.title':'أسئلة شائعة',
  'faq.1q':'هل الأثمنة قابلة للتفاوض؟','faq.1a':'الإعلانات التي تحمل عبارة «قابل للتفاوض» نعم. أما الباقي فالثمن المعروض هو أفضل ثمن لدينا، ويمكنك مراسلتنا للحديث عنه.',
  'faq.2q':'هل يمكنني تجربة السيارة قبل الشراء؟','faq.2a':'نعم. احجز زيارة أسفل هذه الصفحة ونجهز لك السيارة للتجربة.',
  'faq.3q':'هل تقبلون استبدال سيارتي؟','faq.3a':'نعم. الإعلانات التي تحمل «نقبل الاستبدال» تقترحه مباشرة، وبالنسبة لباقي السيارات اسألنا وننظر في كل حالة.',
  'faq.4q':'كيف يعمل الإيداع للبيع؟','faq.4a':'تترك سيارتك عندنا ونحدد الثمن معاً، ثم نعرضها في المعرض وعلى إنستغرام ونبيعها نيابة عنك.',
  'faq.5q':'ماذا تعني «مجمركة في 2025»؟','faq.5a':'السيارة مستوردة وتمت جمركتها في المغرب في تلك السنة، وأوراقها المغربية تعود لذلك التاريخ حتى لو كان الطراز أقدم.',
  'faq.6q':'هل تبيعون الكواد أيضاً؟','faq.6a':'نعم، عندما يتوفر لدينا. تجده في المخزون مع السيارات، فلتر «كواد».',
  'st.eyebrow':'زورونا','st.title':'تابعونا، اعثروا علينا، احجزوا','st.l1':'إنستغرام','st.l2':'المعرض','st.l3':'حجز زيارة','st.follow':'متابعة','st.f1':'وصول جديد','st.f2':'رد سريع',
  'st.1t':'شاهد السيارات الجديدة قبل الجميع','st.1p':'كل سيارة جديدة تظهر أولاً على إنستغرام بالصور والفيديو. تابعنا وراسلنا على واتساب لحجزها.','st.wa':'واتساب','st.shopAlt':'واجهة معرض خالد أوطو في المساء',
  'st.2t':'زوروا المعرض','st.2p':'كل سيارات الموقع موجودة عندنا. اتصل قبل المجيء لنجهز السيارة التي تهمك.','st.phones':'الهاتف وواتساب','st.addr':'العنوان','st.hours':'أوقات العمل','st.maps':'الاتجاهات في خرائط Google','st.call':'اتصل',
  'st.yourVisit':'زيارتك','st.3t':'احجز زيارة','st.3p':'أخبرنا بالسيارة التي تريد رؤيتها، ونؤكد لك الموعد عبر واتساب.','st.name':'الاسم الكامل','st.tel':'الهاتف','st.car':'السيارة التي تريد رؤيتها','st.send':'أرسل عبر واتساب',
  'foot.tag':'بيع، شراء، استبدال وإيداع السيارات المستعملة.','foot.wa':'راسلنا','foot.links':'الموقع','foot.call':'اتصل بنا','foot.follow':'تابعنا',
  'd.close':'إغلاق','d.prev':'الصورة السابقة','d.next':'الصورة التالية',
  count:n=>`${n} سيارة متوفرة`,
  results:(n,t)=>n===t?`${t} سيارة`:`${n} من أصل ${t} سيارة`,
  dh:'درهم',ask:'الثمن عند الطلب',askSub:'راسلنا لمعرفة الثمن',nego:'قابل للتفاوض',fixed:'ثمن ثابت',
  all:'الكل',type:{city:'سيارة مدينة',sedan:'سيدان',suv:'دفع رباعي',van:'عائلية ونفعية',quad:'كواد'},
  fuel:{diesel:'ديزل',petrol:'بنزين',hybrid:'هجينة بنزين'},
  gear:{manual:'يدوية',auto:'أوتوماتيكية'},gearS:{manual:'يدوية',auto:'أوتوماتيك'},
  color:{black:'أسود',white:'أبيض',grey:'رمادي',silver:'رمادي فضي',blue:'أزرق',beige:'بيج'},
  anyBudget:'كل الميزانيات',anyGear:'الكل',anyFuel:'الكل',
  budget:{b1:'أقل من 120 000',b2:'120 – 180 000',b3:'180 – 300 000',b4:'300 000 فما فوق'},
  budgetN:n=>n?`${n} سيارة`:'لا شيء حالياً',
  sort:{featured:'اختيارنا',priceAsc:'الأرخص أولاً',priceDesc:'الأغلى أولاً',year:'الأحدث',km:'أقل كيلومترات'},
  b:{firstHand:'اليد الأولى',tradeIn:'نقبل الاستبدال',nego:'قابل للتفاوض',customs:y=>`مجمركة ${y}`},
  photos:n=>`${n} صور`,
  spec:{year:'السنة',km:'الكيلومترات',hours:'الاستعمال',fuel:'الوقود',gear:'ناقل الحركة',cv:'القوة الجبائية',tax:'الضريبة السنوية',customs:'تاريخ الجمركة',color:'اللون',type:'الفئة'},
  km:'كلم',h:'ساعة',cvU:'حصان',perYear:'درهم / سنة',
  note:{excellent:'حالة ممتازة',fullOptions:'كاملة الكماليات',ww:'ترقيم WW في المغرب',startBtn:'تشغيل بزر Start',digitalAc:'مكيف رقمي',epb:'فرامل يد كهربائية',likeNew:'كأنها جديدة',engine:'المحرك في حالة ممتازة',importedNew:'مستوردة جديدة',firstHand:'اليد الأولى',tradeIn:'نقبل استبدال سيارتك'},
  hlTitle:'المميزات',
  d:{wa:'اسأل عبر واتساب',call:'اتصل',share:'مشاركة',copied:'تم نسخ الرابط',note:'يفتح واتساب مع اسم هذه السيارة. نرد في نفس اليوم.'},
  wa:{hello:'السلام عليكم خالد أوطو، عندي سؤال.',search:'السلام عليكم خالد أوطو، أبحث عن سيارة: ',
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
  'nav.stock':'Stock','nav.services':'Services','nav.faq':'FAQ','nav.contact':'Contact','nav.wa':'WhatsApp','nav.menu':'Menu','nav.reprise':'Trade in my car',
  'hero.title':'Sell.<br>Buy.<br><em>Trade in.</em>',
  'hero.lead':'Used cars with the price on every listing. Spot it here, test-drive it at the showroom, and trade in your old car if you like.',
  'hero.budget':'Your budget','hero.imgAlt':'White Range Rover Evoque in the Khalid Auto showroom','hero.pick':'Our pick',
  'band.stock':'vehicles in stock','band.from':'DH, the lowest price','band.makes':'makes, from city cars to 4x4s','band.services':'services: sale, purchase, trade-in, consignment',
  'stock.eyebrow':'In the showroom now','stock.title':'The stock','stock.lead':'Tap a listing to see every photo and the full spec. Questions? The WhatsApp button on each listing sends the car\'s name with your message.',
  'f.search':'Search','f.searchPh':'Make, model, colour…','f.type':'Type','f.budget':'Budget','f.gear':'Gearbox','f.fuel':'Fuel','f.sort':'Sort','f.clear':'Clear filters',
  'f.emptyT':'Nothing matches right now','f.emptyP':'Tell us what you are looking for: new cars arrive every week.','f.emptyBtn':'I\'m looking for a car',
  'svc.eyebrow':'What we do','svc.title':'A car to buy, sell or trade in','svc.lead':'Whether you are after your next car or want to part with your current one, it is all handled in one place, by the same team.',
  'svc.1t':'Sale','svc.1p':'Price shown, clear spec, test drive on site. You deal with us directly, no middleman.','svc.1a':'See the stock',
  'svc.2t':'Purchase','svc.2p':'Selling your car? Send the make, year, mileage and a few photos and we will make you an offer.','svc.2a':'Get an offer',
  'svc.3t':'Trade-in','svc.3p':'Your old car comes off the price of the new one. One visit, one set of paperwork.','svc.3a':'Value my trade-in',
  'svc.4t':'Consignment','svc.4p':'Leave your car with us: we show it in the showroom and on our socials, and sell it for you.','svc.4a':'Consign my car',
  'of.title':'Tell us about your car','of.lead':'Four details are enough for a first offer. The message goes out on WhatsApp, add your photos there.','of.svc':'I want to','of.svcR':'Trade in my car','of.svcA':'Sell my car','of.svcD':'Consign it for sale','of.model':'Make and model','of.modelPh':'E.g. Dacia Logan','of.year':'Year','of.km':'Mileage','of.send':'Send on WhatsApp',
  'faq.eyebrow':'Good to know','faq.title':'Questions',
  'faq.1q':'Are prices negotiable?','faq.1a':'Listings marked "Negotiable" are. For the others, the price shown is already our best price, but message us to talk about it.',
  'faq.2q':'Can I test-drive before buying?','faq.2a':'Yes. Book a visit further down this page and we will get the car ready for a drive.',
  'faq.3q':'Do you take trade-ins?','faq.3a':'Yes. Listings marked "Trade-in accepted" offer it directly. For other cars, ask us and we will look case by case.',
  'faq.4q':'How does consignment work?','faq.4a':'You leave your car with us and we set the price together. We show it in the showroom and on Instagram, and sell it for you.',
  'faq.5q':'What does "customs cleared 2025" mean?','faq.5a':'The car was imported and cleared through Moroccan customs that year, so its Moroccan papers date from then, even if the model is older.',
  'faq.6q':'Do you sell quads too?','faq.6a':'Yes, when we have them. They are in the stock with the cars, under the "Quad" filter.',
  'st.eyebrow':'Come and see us','st.title':'Follow us, find us, book a visit','st.l1':'Instagram','st.l2':'Showroom','st.l3':'Book a visit','st.follow':'Follow','st.f1':'New arrivals','st.f2':'Quick replies',
  'st.1t':'See new arrivals before anyone else','st.1p':'Every new car goes on our Instagram first, in photos and video. Follow us, and message us on WhatsApp to reserve it.','st.wa':'WhatsApp','st.shopAlt':'The Khalid Auto shopfront in the evening',
  'st.2t':'Visit the showroom','st.2p':'Every car on this site is with us. Call before you come so we can get yours ready.','st.phones':'Phone and WhatsApp','st.addr':'Address','st.hours':'Opening hours','st.maps':'Directions in Google Maps','st.call':'Call',
  'st.yourVisit':'Your visit','st.3t':'Book a visit','st.3p':'Tell us which car you want to see. We confirm the time on WhatsApp.','st.name':'Full name','st.tel':'Phone','st.car':'Car to see','st.send':'Send on WhatsApp',
  'foot.tag':'Sale, purchase, trade-in and consignment of used cars.','foot.wa':'Message us','foot.links':'The site','foot.call':'Call us','foot.follow':'Follow us',
  'd.close':'Close','d.prev':'Previous photo','d.next':'Next photo',
  count:n=>`${n} vehicles available`,
  results:(n,t)=>n===t?`${t} vehicles`:`${n} of ${t} vehicles`,
  dh:'DH',ask:'Price on request',askSub:'Message us for the price',nego:'Negotiable',fixed:'Fixed price',
  all:'All',type:{city:'City car',sedan:'Sedan',suv:'SUV & 4x4',van:'Van & MPV',quad:'Quad'},
  fuel:{diesel:'Diesel',petrol:'Petrol',hybrid:'Petrol hybrid'},
  gear:{manual:'Manual',auto:'Automatic'},gearS:{manual:'Manual',auto:'Auto'},
  color:{black:'Black',white:'White',grey:'Grey',silver:'Silver grey',blue:'Blue',beige:'Beige'},
  anyBudget:'Any budget',anyGear:'Any',anyFuel:'Any',
  budget:{b1:'Under 120,000',b2:'120 – 180,000',b3:'180 – 300,000',b4:'300,000 and up'},
  budgetN:n=>n?`${n} vehicle${n>1?'s':''}`:'None right now',
  sort:{featured:'Our order',priceAsc:'Price, low to high',priceDesc:'Price, high to low',year:'Newest',km:'Lowest mileage'},
  b:{firstHand:'First owner',tradeIn:'Trade-in accepted',nego:'Negotiable',customs:y=>`Cleared ${y}`},
  photos:n=>`${n} photos`,
  spec:{year:'Year',km:'Mileage',hours:'Usage',fuel:'Fuel',gear:'Gearbox',cv:'Tax horsepower',tax:'Road tax',customs:'Customs cleared',color:'Colour',type:'Type'},
  km:'km',h:'hours',cvU:'CV',perYear:'DH / year',
  note:{excellent:'Excellent condition',fullOptions:'Full options',ww:'WW plates in Morocco',startBtn:'Push-button start',digitalAc:'Digital climate control',epb:'Electric parking brake',likeNew:'Like new',engine:'Engine in excellent condition',importedNew:'Imported new',firstHand:'First owner',tradeIn:'Trade-in of your car accepted'},
  hlTitle:'Highlights',
  d:{wa:'Ask on WhatsApp',call:'Call',share:'Share',copied:'Link copied',note:'WhatsApp opens with this car\'s name. We reply the same day.'},
  wa:{hello:'Hello Khalid Auto, I have a question.',search:'Hello Khalid Auto, I\'m looking for a car: ',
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
const waLink=msg=>`https://wa.me/${CFG.wa}?text=${encodeURIComponent(msg)}`;
const tel=p=>'tel:+212'+p.replace(/\D/g,'').replace(/^0/,'');
const kmTxt=c=>c.km!=null?`${num(c.km)} ${t('km')}`:c.hours!=null?`${c.hours} ${t('h')}`:'';
const BUDGETS={b1:[0,119999],b2:[120000,180000],b3:[180001,300000],b4:[300001,Infinity]};
const inBudget=(c,b)=>!b||(c.price!=null&&c.price>=BUDGETS[b][0]&&c.price<=BUDGETS[b][1]);

/* ---------- language ---------- */
function captureFR(){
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
  if(save)store.set('ka-lang',lang);
  renderAll();
  if(window.ScrollTrigger)requestAnimationFrame(()=>ScrollTrigger.refresh());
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
    const hay=[c.name,c.make,c.year,c.customs,t('type')[c.type],T.fr.type[c.type],c.fuel&&t('fuel')[c.fuel],c.gear&&t('gear')[c.gear],t('color')[c.color],T.fr.color[c.color],T.en.color[c.color]].join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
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
  fBudget.innerHTML=opts([['',t('anyBudget')],...Object.keys(BUDGETS).map(k=>[k,t('budget')[k]+' '+t('dh')])],F.budget);
  fGear.innerHTML=opts([['',t('anyGear')],['manual',t('gear').manual],['auto',t('gear').auto]],F.gear);
  fFuel.innerHTML=opts([['',t('anyFuel')],...['diesel','petrol','hybrid'].map(k=>[k,t('fuel')[k]])],F.fuel);
  fSort.innerHTML=opts(Object.keys(SORTS).map(k=>[k,t('sort')[k]]),F.sort);
  fQ.value=F.q;
  $('#budgetRow').innerHTML=Object.keys(BUDGETS).map(k=>{const n=CARS.filter(c=>inBudget(c,k)).length;
    return `<button type="button" class="bchip" data-budget="${k}"${n?'':' disabled'}><b>${esc(t('budget')[k]).replace(/(\d) (\d)/g,'$1\u00a0$2')}</b><span>${esc(t('budgetN')(n))}</span></button>`}).join('');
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
  const alt=`${c.name} ${c.year}`;
  return `<a class="car" href="#voiture-${c.id}" data-id="${c.id}">
    <div class="car-media">
      <img src="${img(c,c.photos[0],1)}" alt="${esc(alt)}" loading="lazy" decoding="async">
      ${c.photos[1]!=null?`<img class="alt" src="${img(c,c.photos[1],1)}" alt="" loading="lazy" decoding="async">`:''}
      <div class="badges">${badges(c)}</div>
      <span class="photos-n">${esc(t('photos')(c.photos.length))}</span>
    </div>
    <div class="car-body">
      <p class="car-make">${esc(c.make)} · ${esc(t('type')[c.type])}</p>
      <h3 class="car-name">${esc(c.model)}${c.trim?' '+esc(c.trim):''}</h3>
      <ul class="car-specs">${specList(c).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
      <div class="car-foot">
        <p class="price${c.price?'':' ask'}" style="margin:0"><b>${c.price?`${num(c.price)}<small>${esc(t('dh'))}</small>`:esc(t('ask'))}</b><span>${esc(c.price?(c.nego?t('nego'):t('fixed')):t('askSub'))}</span></p>
        <span class="car-go" aria-hidden="true"><svg class="ic"><use href="#i-arrow"/></svg></span>
      </div>
    </div>
  </a>`;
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
  const h=byId['range-rover-evoque-2021'];
  $('#heroTagName').textContent=h.model;
  $('#heroTagMeta').textContent=t('heroMeta')(h.year,kmTxt(h));
  $('#heroTagPrice').textContent=priceTxt(h);
  $$('[data-wa]').forEach(a=>{const w=t('wa'),k=a.dataset.wa.split('.')[1];a.href=waLink(w[k]||w.hello)});
  const igUrl=`https://www.instagram.com/${CFG.ig}/`;$('#igBtn').href=igUrl;$('#footIg').href=igUrl;
  const ph=CFG.phones.map(p=>`<a href="${tel(p)}">${p}</a>`).join('');
  $('#phones').innerHTML=ph;$('#footPhones').innerHTML=ph;
  $('#callBtn').href=tel(CFG.phones[0]);
  $('#addr').innerHTML=CFG.address?esc(CFG.address):`<a href="${waLink(t('wa').hello)}" target="_blank" rel="noopener" style="direction:inherit">${esc(t('addrAsk'))}</a>`;
  const hrs=CFG.hours[lang]||CFG.hours.fr;$('#hoursRow').hidden=!hrs;$('#hours').textContent=hrs||'';
  $('#mapsBtn').hidden=!CFG.mapsUrl;if(CFG.mapsUrl)$('#mapsBtn').href=CFG.mapsUrl;
  $('#igGrid').innerHTML=['volkswagen-tiguan-r-line-2021','range-rover-evoque-2021','bmw-serie-5-2016','range-rover-sport-2014-blanc','kia-picanto-2025','yamaha-grizzly-700-2024']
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
  track.innerHTML=c.photos.map((n,i)=>`<figure><img src="${img(c,n)}" alt="${esc(c.name)} ${c.year}, photo ${i+1}" ${i>1?'loading="lazy"':''} decoding="async"></figure>`).join('');
  thumbs.innerHTML=c.photos.map((n,i)=>`<button type="button" data-i="${i}" aria-label="Photo ${i+1}"><img src="${img(c,n,1)}" alt="" loading="lazy"></button>`).join('');
  const s=t('spec'),rows=[
    [s.year,c.year],[c.hours!=null?s.hours:s.km,kmTxt(c)],[s.fuel,c.fuel&&t('fuel')[c.fuel]],[s.gear,c.gear&&t('gear')[c.gear]],
    [s.cv,c.cv&&`${c.cv} ${t('cvU')}`],[s.tax,c.tax&&`${num(c.tax)} ${t('perYear')}`],[s.customs,c.customs],[s.color,t('color')[c.color]],[s.type,t('type')[c.type]]
  ].filter(r=>r[1]);
  const notes=[...(c.firstHand?['firstHand']:[]),...(c.notes||[]),...(c.tradeIn?['tradeIn']:[])];
  $('#dInfo').innerHTML=`
    <p class="car-make">${esc(c.make)} · ${esc(t('type')[c.type])}</p>
    <h2 class="d3" id="dTitle">${esc(c.model)}${c.trim?' '+esc(c.trim):''} <span style="color:var(--mut)">${c.year}</span></h2>
    <div class="dprice"><b>${c.price?`${num(c.price)}<small>${esc(t('dh'))}</small>`:esc(t('ask'))}</b>${c.price?`<span class="badge">${esc(c.nego?t('nego'):t('fixed'))}</span>`:''}</div>
    <dl class="spec">${rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}${rows.length%2?'<div aria-hidden="true"></div>':''}</dl>
    ${notes.length?`<div><p class="car-make" style="margin-bottom:10px">${esc(t('hlTitle'))}</p><ul class="hl">${notes.map(n=>`<li><svg class="ic"><use href="#i-check"/></svg>${esc(t('note')[n])}</li>`).join('')}</ul></div>`:''}
    <div class="dcta">
      <a class="btn btn-or" href="${waLink(t('wa').car(c.name,c.year,c.price?priceTxt(c):''))}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>${esc(t('d').wa)}</a>
      <a class="btn btn-line" href="${tel(CFG.phones[0])}"><svg class="ic"><use href="#i-phone"/></svg>${esc(t('d').call)}</a>
      <button class="btn btn-line" type="button" id="dShare"${EMBED?' hidden':''}><svg class="ic"><use href="#i-share"/></svg><span>${esc(t('d').share)}</span></button>
    </div>
    <p class="dnote">${esc(t('d').note)}</p>`;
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
  if(sh){const url=location.href;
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
}
/* car links are plain #voiture-<id> hashes: the browser records the step, hashchange opens the car */
document.addEventListener('click',e=>{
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
  let w=null;try{w=window.open(url,'_blank')}catch(e){}
  box.innerHTML=`<a class="btn btn-ink wa-go" href="${url}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>${esc(t('openWa'))}</a>`;
  if(!w)box.querySelector('a').focus();
}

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
  im.src=c?img(c,c.photos[0],1):'assets/brand/khalid-auto-logo.webp';
  im.alt=c?`${c.name} ${c.year}`:'';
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

/* ---------- contact: pinned stack of layers (same mechanic as before) ----------
   Each card slides up over the last; earlier cards step back into a stack. */
const stackSec=$('.stack-sec'),scards=$$('.scard'),sdots=$('#sdots'),sLabel=$('#stackLabel');
sdots.innerHTML=scards.map((c,i)=>`<button class="sdot" type="button" tabindex="-1" data-i="${i}"></button>`).join('');
let stackST=null,stackTL=null,stepNow=-1,curStep=0;
function setStep(i){if(i===stepNow)return;stepNow=i;curStep=i;$$('.sdot',sdots).forEach((d,j)=>d.classList.toggle('on',j===i));sLabel.textContent=t(scards[i].dataset.labelKey)}
const settle=(tl,c,at,dur=.5,fade=true)=>tl.fromTo([$('.scard-visual',c),$('.scard-copy',c)],{autoAlpha:fade?0:1,y:22},{autoAlpha:1,y:0,ease:'power2.out',duration:dur,stagger:.08},at);
/* a card sliding into the stack keeps its photo solid; only its text settles in as it lands */
const settleCopy=(tl,c,at,dur=.5)=>tl.fromTo($('.scard-copy',c),{autoAlpha:0,y:22},{autoAlpha:1,y:0,ease:'power2.out',duration:dur},at);
/* covered cards are shaded, not faded: on the light page a faded card turns into a grey ghost,
   a shaded one still reads as a solid layer behind the front card */
scards.forEach(c=>{const s=document.createElement('span');s.className='scard-shade';s.setAttribute('aria-hidden','true');c.append(s)});
const shadeOf=d=>[0,.5,.72][Math.min(d,2)];
$$('.scard-copy').forEach(c=>{const w=document.createElement('div');w.className='scard-fit';while(c.firstChild)w.append(c.firstChild);c.append(w)});
function fitCards(){
  scards.forEach(c=>{
    const copy=$('.scard-copy',c),fit=$('.scard-fit',copy);fit.style.zoom='';
    if(!stackSec.classList.contains('is-stacked'))return;
    const cs=getComputedStyle(copy),room=copy.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),need=fit.offsetHeight;
    if(need>room)fit.style.zoom=Math.max(.7,room/need).toFixed(3);
  });
}
/* one card change per 520px of scrolling */
const STEP=520;

/* first paint */
captureFR();
const qs=new URLSearchParams(location.search).get('lang');
setLang(qs||store.get('ka-lang')||'fr',false);
route();

/* Scroll motion starts as soon as this (deferred) script runs, not on window load: load waits for every photo,
   and on a slow connection a visitor could reach the contact section before the layers were even set up. */
(function initMotion(){
  if(!(window.gsap&&window.ScrollTrigger)){$$('.rv').forEach(el=>el.classList.add('in'));return}
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add({desk:'(min-width: 900px) and (min-height: 560px)',list:'(max-width: 899px), (max-height: 559px)'},ctx=>{
    if(ctx.conditions.desk){
      stackSec.classList.add('is-stacked');
      const n=scards.length,HOLD=.3,pin=$('.stack-pin',stackSec),stack=$('#stack'),run=Math.round((n-1+HOLD)*STEP);
      stackSec.style.setProperty('--run',run+'px');
      const parked=()=>pin.clientHeight-(stack.getBoundingClientRect().top-pin.getBoundingClientRect().top)+24;
      scards.forEach((c,i)=>gsap.set(c,{zIndex:i+1}));
      const settleNow=self=>{const tw=self.getTween&&self.getTween();if(tw)tw.progress(1)};
      stackTL=gsap.timeline({defaults:{duration:1,ease:'power2.inOut',force3D:true},scrollTrigger:{
        trigger:stackSec,start:'top top',end:'+='+run,scrub:1,invalidateOnRefresh:true,onLeave:settleNow,onLeaveBack:settleNow,
        onUpdate:()=>setStep(Math.min(n-1,Math.round(stackTL.time())))}});
      stackST=stackTL.scrollTrigger;
      settle(gsap.timeline({scrollTrigger:{trigger:stackSec,start:'top 75%',end:'top 25%',scrub:true}}),scards[0],0,1,false);
      /* how far a covered layer steps up: 22px on tall screens, less on short ones (re-measured on resize) */
      const step=()=>Math.max(14,Math.min(22,Math.round(innerHeight/40)));
      const back=d=>{d=Math.min(d,2);return {scale:1-d*.04,y:()=>-d*step()}};
      const later={immediateRender:false};
      for(let i=1;i<n;i++){
        const at=i-1;
        stackTL.fromTo(scards[i],{y:parked,scale:1},{y:0,scale:1,snap:'y'},at);
        for(let j=0;j<i;j++){
          stackTL.fromTo(scards[j],{...back(i-1-j)},{...back(i-j),...later,snap:'y'},at);
          stackTL.fromTo($('.scard-shade',scards[j]),{opacity:shadeOf(i-1-j)},{opacity:shadeOf(i-j),...later},at);
        }
        settleCopy(stackTL,scards[i],at+.5);
      }
      stackTL.to({},{duration:HOLD});
      stackST.refresh();fitCards();
      return ()=>{stackSec.classList.remove('is-stacked');stackSec.style.removeProperty('--run');stackST=null;stackTL=null};
    }
    fitCards();
    scards.forEach(c=>settle(gsap.timeline({scrollTrigger:{trigger:c,start:'top 88%',end:'top 45%',scrub:1}}),c,0,1,false));
  });
  ScrollTrigger.addEventListener('refresh',fitCards);
  /* The layers are driven by scroll positions measured once. Anything that changes the page height above them
     (photos arriving, fonts, opening an FAQ answer, filtering the stock, switching language) would leave those
     positions stale: the section then pins while the cards do not move. So re-measure whenever the height changes. */
  let lastH=document.body.scrollHeight,remeasure=0;
  const onHeight=()=>{const h=document.body.scrollHeight;if(h===lastH)return;lastH=h;clearTimeout(remeasure);remeasure=setTimeout(()=>ScrollTrigger.refresh(),120)};
  if('ResizeObserver' in window)new ResizeObserver(onHeight).observe(document.body);
  document.addEventListener('toggle',onHeight,true);
  document.addEventListener('ka:layout',onHeight);
  if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
  addEventListener('load',()=>ScrollTrigger.refresh());
})();
const stepY=i=>stackST?stackST.start+(stackST.end-stackST.start)*(i===scards.length-1?1:i/stackTL.duration()):null;
sdots.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&stackST)scrollTo({top:stepY(+d.dataset.i),behavior:'smooth'})});
/* links to #contact land on the booking card, not the first card */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"]');if(!a||!stackST)return;e.preventDefault();setMenu(false);scrollTo({top:stepY(scards.length-1)-2,behavior:'smooth'})});
})();
