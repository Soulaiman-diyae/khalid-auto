/* Khalid Auto: the privacy policy and the terms, in French, Arabic and English.
   tools/build.mjs turns them into their own pages:
     confidentialite/  and  conditions/          (Arabic, at the root)
     fr/confidentialite/, fr/conditions/, en/confidentialite/, en/conditions/
   Edit the words here, then run  node tools/build.mjs . Phone numbers, address and hours come from CFG in script.js.
   Written for a used-car agency in Tangier under Moroccan law (loi 09-08 for personal data, loi 31-08 for consumers).
   Change UPDATED whenever the meaning of a text changes. */

export const UPDATED = {fr: '8 décembre 2026', ar: '8 ديسمبر 2026', en: '8 December 2026'};

/* the page addresses (same in every language) */
export const SLUG = {privacy: 'confidentialite', terms: 'conditions'};

/* words around the texts */
export const UI = {
  fr: {back: "Retour à l'accueil", updated: 'Dernière mise à jour :', also: 'Voir aussi', lang: 'Langue'},
  ar: {back: 'العودة إلى الصفحة الرئيسية', updated: 'آخر تحديث:', also: 'انظر أيضاً', lang: 'اللغة'},
  en: {back: 'Back to the home page', updated: 'Last updated:', also: 'See also', lang: 'Language'}
};

/* c: {ph0, ph1, addr, hours, ig}, already escaped; numbers are wrapped so they read left to right in Arabic too */
export const LEGAL = {
  fr: {
    privacy: {
      title: 'Politique de confidentialité',
      desc: "Comment Khalid Auto, à Tanger, traite les données que vous lui confiez : formulaires du site, WhatsApp, appels et visites au showroom. Loi n° 09-08.",
      html: c => `
<h2>Qui sommes-nous</h2>
<p>Khalid Auto est une agence de voitures d'occasion située à ${c.addr} : vente, achat, reprise, dépôt-vente, vente en gros et entretien. Téléphone et WhatsApp : ${c.ph0} et ${c.ph1}. Nous sommes responsables des données personnelles que vous nous confiez.</p>

<h2>Ce que le site enregistre : rien</h2>
<p>Le site n'a ni compte client ni base de données, et aucun formulaire n'est envoyé à un serveur. Ses deux formulaires préparent seulement un message WhatsApp, que vous relisez et envoyez vous-même :</p>
<ul>
<li>« Reprise au meilleur prix » : le service souhaité (reprise, vente ou dépôt-vente), la marque et le modèle, l'année et le kilométrage de votre voiture ;</li>
<li>« Réserver une visite » : votre nom, votre numéro de téléphone et la voiture que vous voulez voir.</li>
</ul>
<p>Tant que vous n'avez pas envoyé ce message, rien ne nous parvient.</p>

<h2>Les données que nous recevons</h2>
<ul>
<li>vos messages WhatsApp, avec les photos que vous y ajoutez, vos messages Instagram et vos appels, au numéro de Khalid Auto ou à celui de M. Badr, selon votre choix ;</li>
<li>lors d'un achat, d'une vente, d'une reprise, d'un dépôt-vente ou d'un entretien : les informations et documents nécessaires (pièce d'identité, carte grise et documents du véhicule, coordonnées, informations de paiement).</li>
</ul>

<h2>Pourquoi nous les utilisons</h2>
<ul>
<li>répondre à vos questions et vous communiquer nos prix et nos offres ;</li>
<li>organiser votre visite ou un essai ;</li>
<li>estimer votre voiture et vous faire une offre de reprise ou de rachat ;</li>
<li>préparer et conclure une vente, un dépôt-vente ou un entretien, et les documents qui vont avec ;</li>
<li>assurer le suivi après-vente et la garantie ;</li>
<li>respecter nos obligations légales, comptables et fiscales.</li>
</ul>
<p>Nous ne vendons pas vos données et ne les utilisons pas pour de la publicité de tiers.</p>

<h2>Base légale</h2>
<p>Vos données sont traitées conformément à la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel. Le traitement repose sur votre demande (c'est vous qui nous contactez), sur la vente ou le service que vous nous confiez et les démarches qui le précèdent, et sur nos obligations légales.</p>

<h2>Combien de temps nous les gardons</h2>
<p>Les échanges liés à une simple demande sont gardés le temps d'y répondre et d'en assurer le suivi, et au plus 2 ans après le dernier contact. Les documents liés à une vente, un dépôt-vente ou un entretien sont gardés pendant la durée de la garantie et pendant la durée exigée par la loi, notamment en matière comptable et fiscale.</p>

<h2>Avec qui nous les partageons</h2>
<ul>
<li>les services de messagerie que vous choisissez d'utiliser (WhatsApp, Instagram), selon leurs propres politiques de confidentialité ;</li>
<li>les administrations et organismes concernés, quand une vente ou un service l'exige (immatriculation, assurance, impôts) ou quand la loi l'impose.</li>
</ul>
<p>En dehors de ces cas, vos données restent au sein de l'équipe Khalid Auto.</p>

<h2>Cookies et données techniques</h2>
<p>Le site n'utilise ni cookies, ni publicité, ni outil de mesure d'audience. Il garde seulement dans votre navigateur la langue que vous avez choisie, pour vous afficher le site dans cette langue la prochaine fois. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur.</p>
<p>Pour s'afficher, le site fait appel à quelques services techniques qui reçoivent votre adresse IP, comme pour tout site web : GitHub Pages, qui l'héberge ; Google Fonts, pour les polices ; Cloudflare (cdnjs), pour les animations. Le lien vers Google Maps ne charge rien tant que vous ne cliquez pas dessus.</p>

<h2>Vos droits</h2>
<p>Selon la loi n° 09-08, vous pouvez à tout moment demander l'accès à vos données, leur rectification ou leur suppression, et vous opposer à leur utilisation pour un motif légitime. Écrivez-nous sur WhatsApp au ${c.ph0} ou passez au showroom. Si notre réponse ne vous satisfait pas, vous pouvez saisir la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP), <a href="https://www.cndp.ma" target="_blank" rel="noopener">www.cndp.ma</a>.</p>

<h2>Modifications</h2>
<p>Nous pouvons mettre à jour cette politique. La date en haut de la page indique la dernière version.</p>`
    },
    terms: {
      title: 'Conditions générales',
      desc: "Conditions d'utilisation du site Khalid Auto et conditions de vente, de reprise, de dépôt-vente et d'entretien de nos voitures d'occasion à Tanger.",
      html: c => `
<h2>À propos</h2>
<p>Ce site présente les voitures d'occasion et les services de Khalid Auto, ${c.addr} (téléphone et WhatsApp : ${c.ph0} et ${c.ph1}). En l'utilisant, vous acceptez les conditions ci-dessous. Le contrat signé lors d'une vente, d'un dépôt-vente ou d'un entretien prime sur ces conditions.</p>

<h2>Annonces et photos</h2>
<p>Les annonces, photos, kilométrages et caractéristiques sont publiés de bonne foi, à titre d'information. Une erreur reste possible et une annonce n'est pas une offre ferme : seuls l'état de la voiture constaté sur place et ses documents font foi. Nous vous invitons à voir, vérifier et essayer la voiture avant tout engagement.</p>

<h2>Prix et disponibilité</h2>
<p>Les prix sont indiqués en dirhams (DH). Ils peuvent changer sans préavis et n'engagent Khalid Auto qu'une fois confirmés par écrit. Certaines voitures sont affichées « Prix sur demande ». Nos voitures sont aussi proposées ailleurs, par exemple sur Avito : une voiture affichée peut donc être vendue entre-temps. Demandez-nous sa disponibilité sur WhatsApp avant de vous déplacer.</p>

<h2>Réservation et acompte</h2>
<p>Une voiture n'est réservée qu'après notre accord écrit et, le cas échéant, le versement d'un acompte contre reçu. Le montant de l'acompte, la durée de la réservation et les conditions de remboursement sont précisés par écrit au moment de la réservation.</p>

<h2>Vente</h2>
<p>La vente est conclue par un contrat signé au showroom, qui précise la voiture, son prix, le mode de paiement et la date de livraison. Le transfert de propriété et la remise des clés ont lieu après le paiement complet. Nous vous accompagnons dans les démarches de mutation (carte grise) selon ce que prévoit le contrat.</p>

<h2>Garanties et entretien après-vente</h2>
<p>Chaque voiture bénéficie des garanties prévues par la loi marocaine, notamment la garantie des vices cachés du Dahir formant Code des obligations et des contrats et les dispositions de la loi n° 31-08 édictant des mesures de protection du consommateur.</p>
<p>La garantie qui couvre notre service d'entretien après-vente, comme toute autre garantie commerciale, s'applique selon ce qui est écrit dans votre contrat ou votre bon de garantie : durée, pièces et travaux couverts. Pour l'entretien, un devis vous est donné avant tout travail.</p>

<h2>Reprise, rachat et dépôt-vente</h2>
<p>Toute offre faite à distance, notamment après le formulaire « Reprise au meilleur prix » ou un message WhatsApp, est une estimation. Elle ne devient définitive qu'après inspection de la voiture et de ses documents. Le dépôt-vente fait l'objet d'un accord écrit qui fixe le prix de vente, notre rémunération, la durée du dépôt et les conditions dans lesquelles vous pouvez reprendre votre voiture.</p>

<h2>Vente en gros</h2>
<p>Les ventes en gros, aux revendeurs, agences et entreprises, font l'objet d'une offre écrite propre, qui précise les voitures, les prix et les conditions de livraison et de paiement.</p>

<h2>Essais</h2>
<p>Un essai est possible sur rendez-vous, avec un permis de conduire valide et une pièce d'identité, accompagné d'un membre de notre équipe. Nous pouvons refuser un essai si les conditions de sécurité ne sont pas réunies.</p>

<h2>Propriété intellectuelle</h2>
<p>Les textes, photos et le logo de ce site appartiennent à Khalid Auto et ne peuvent pas être réutilisés sans autorisation. Les noms et logos des marques automobiles appartiennent à leurs propriétaires et servent seulement à identifier les voitures proposées.</p>

<h2>Liens externes</h2>
<p>Le site renvoie vers WhatsApp, Instagram et Google Maps. Ces services ont leurs propres conditions, dont nous ne sommes pas responsables.</p>

<h2>Responsabilité</h2>
<p>Nous faisons de notre mieux pour que le site soit exact et accessible, sans pouvoir garantir l'absence d'erreurs ou d'interruptions. Sous réserve des droits que vous donne la loi n° 31-08, une information du site qui n'a pas été confirmée par écrit ne peut pas, à elle seule, engager notre responsabilité.</p>

<h2>Droit applicable</h2>
<p>Ces conditions sont régies par le droit marocain. En cas de désaccord, nous cherchons d'abord une solution à l'amiable ; à défaut, les tribunaux de Tanger sont compétents, sous réserve des règles qui protègent le consommateur.</p>

<h2>Contact</h2>
<p>WhatsApp ou téléphone : ${c.ph0} (Khalid Auto) ou ${c.ph1} (M. Badr). Ou directement au showroom, ${c.addr}, ${c.hoursLow}.</p>`
    }
  },

  ar: {
    privacy: {
      title: 'سياسة الخصوصية',
      desc: 'كيف تتعامل خالد أوطو في طنجة مع المعطيات التي تشاركها معنا: استمارات الموقع، واتساب، المكالمات وزيارات المعرض. القانون رقم 09-08.',
      html: c => `
<h2>من نحن</h2>
<p>خالد أوطو وكالة للسيارات المستعملة توجد في ${c.addr}: البيع، الشراء، الاستبدال، الإيداع للبيع، البيع بالجملة والصيانة. الهاتف وواتساب: ${c.ph0} و${c.ph1}. نحن المسؤولون عن المعطيات الشخصية التي تشاركها معنا.</p>

<h2>ما يسجله الموقع: لا شيء</h2>
<p>لا يتوفر الموقع على حسابات للزبائن ولا على قاعدة بيانات، ولا تُرسل أي استمارة إلى خادم. الاستمارتان الموجودتان في الموقع تُحضّران فقط رسالة واتساب تراجعها وترسلها بنفسك:</p>
<ul>
<li>«استبدال سيارتي بأفضل ثمن»: الخدمة التي تريدها (استبدال، بيع أو إيداع للبيع)، العلامة والطراز، سنة السيارة وعدد الكيلومترات؛</li>
<li>«حجز زيارة»: اسمك، رقم هاتفك والسيارة التي تريد رؤيتها.</li>
</ul>
<p>ما دمت لم ترسل هذه الرسالة، لا يصلنا أي شيء.</p>

<h2>المعطيات التي نتوصل بها</h2>
<ul>
<li>رسائلك على واتساب مع الصور التي تضيفها إليها، ورسائلك على إنستغرام ومكالماتك، على رقم خالد أوطو أو رقم السيد بدر حسب اختيارك؛</li>
<li>عند الشراء أو البيع أو الاستبدال أو الإيداع للبيع أو الصيانة: المعلومات والوثائق اللازمة (بطاقة التعريف، البطاقة الرمادية ووثائق السيارة، معلومات الاتصال، معلومات الأداء).</li>
</ul>

<h2>لماذا نستعملها</h2>
<ul>
<li>للإجابة عن أسئلتك وإرسال أثمنتنا وعروضنا إليك؛</li>
<li>لتنظيم زيارتك أو تجربة السيارة؛</li>
<li>لتقييم سيارتك وتقديم عرض استبدال أو شراء؛</li>
<li>لتحضير وإتمام البيع أو الإيداع للبيع أو الصيانة، والوثائق المرتبطة بها؛</li>
<li>لضمان خدمة ما بعد البيع والضمان؛</li>
<li>للوفاء بالتزاماتنا القانونية والمحاسبية والضريبية.</li>
</ul>
<p>لا نبيع معطياتك ولا نستعملها لإشهار جهات أخرى.</p>

<h2>الأساس القانوني</h2>
<p>تُعالج معطياتك وفقاً للقانون رقم <bdi dir="ltr">09-08</bdi> المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي. تقوم المعالجة على طلبك (أنت من يتصل بنا)، وعلى البيع أو الخدمة التي تطلبها والإجراءات التي تسبقها، وعلى التزاماتنا القانونية.</p>

<h2>مدة الاحتفاظ بها</h2>
<p>نحتفظ بالمراسلات المتعلقة بطلب بسيط المدة اللازمة للرد عليه ومتابعته، ولمدة أقصاها سنتان بعد آخر تواصل. أما الوثائق المتعلقة بالبيع أو الإيداع للبيع أو الصيانة فنحتفظ بها طوال مدة الضمان والمدة التي يفرضها القانون، خاصة في المجالين المحاسبي والضريبي.</p>

<h2>مع من نشاركها</h2>
<ul>
<li>خدمات المراسلة التي تختار استعمالها (واتساب، إنستغرام)، وفق سياسات الخصوصية الخاصة بها؛</li>
<li>الإدارات والهيئات المعنية عندما يتطلب ذلك بيع أو خدمة (التسجيل، التأمين، الضرائب) أو عندما يفرضه القانون.</li>
</ul>
<p>خارج هذه الحالات، تبقى معطياتك داخل فريق خالد أوطو.</p>

<h2>ملفات تعريف الارتباط والمعطيات التقنية</h2>
<p>لا يستعمل الموقع ملفات تعريف الارتباط (الكوكيز) ولا الإشهار ولا أدوات قياس الزيارات. يحتفظ فقط في متصفحك باللغة التي اخترتها، ليعرض لك الموقع بها في زيارتك المقبلة. يمكنك حذفها في أي وقت من إعدادات متصفحك.</p>
<p>لكي يظهر الموقع، يستعين ببعض الخدمات التقنية التي تتوصل بعنوان IP الخاص بك، كما هو الحال في أي موقع: GitHub Pages الذي يستضيفه، وGoogle Fonts للخطوط، وCloudflare (cdnjs) للحركات. أما رابط Google Maps فلا يُحمّل أي شيء ما لم تضغط عليه.</p>

<h2>حقوقك</h2>
<p>طبقاً للقانون رقم <bdi dir="ltr">09-08</bdi>، يمكنك في أي وقت طلب الاطلاع على معطياتك أو تصحيحها أو حذفها، والاعتراض على استعمالها لسبب مشروع. راسلنا على واتساب في الرقم ${c.ph0} أو مرّ بالمعرض. وإذا لم يرضك ردنا، يمكنك اللجوء إلى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)، <a href="https://www.cndp.ma" target="_blank" rel="noopener">www.cndp.ma</a>.</p>

<h2>التعديلات</h2>
<p>قد نُحدّث هذه السياسة. التاريخ في أعلى الصفحة يشير إلى آخر نسخة.</p>`
    },
    terms: {
      title: 'الشروط العامة',
      desc: 'شروط استعمال موقع خالد أوطو وشروط البيع والاستبدال والإيداع للبيع والصيانة لسياراتنا المستعملة في طنجة.',
      html: c => `
<h2>حول الموقع</h2>
<p>يعرض هذا الموقع السيارات المستعملة وخدمات خالد أوطو، ${c.addr} (الهاتف وواتساب: ${c.ph0} و${c.ph1}). باستعمالك له، فإنك تقبل الشروط التالية. ويُقدَّم العقد الموقّع عند البيع أو الإيداع للبيع أو الصيانة على هذه الشروط.</p>

<h2>الإعلانات والصور</h2>
<p>تُنشر الإعلانات والصور وعدد الكيلومترات والمواصفات بحسن نية وعلى سبيل الإخبار. يبقى الخطأ ممكناً، والإعلان ليس عرضاً نهائياً: وحدها حالة السيارة التي تُعاين في المعرض ووثائقها هي المعتمدة. ندعوك إلى رؤية السيارة وفحصها وتجربتها قبل أي التزام.</p>

<h2>الأثمنة والتوفر</h2>
<p>الأثمنة معروضة بالدرهم. يمكن أن تتغير دون إشعار مسبق، ولا تُلزم خالد أوطو إلا بعد تأكيدها كتابةً. بعض السيارات معروضة بعبارة «الثمن عند الطلب». سياراتنا معروضة أيضاً في أماكن أخرى، مثل Avito، لذلك قد تُباع سيارة معروضة في هذه الأثناء. اسألنا عن توفرها على واتساب قبل أن تتنقل.</p>

<h2>الحجز والعربون</h2>
<p>لا تُحجز السيارة إلا بعد موافقتنا الكتابية، وعند الاقتضاء بعد دفع عربون مقابل وصل. يُحدَّد مبلغ العربون ومدة الحجز وشروط الاسترجاع كتابةً عند الحجز.</p>

<h2>البيع</h2>
<p>يتم البيع بعقد يُوقَّع في المعرض، يحدد السيارة وثمنها وطريقة الأداء وتاريخ التسليم. تنتقل الملكية وتُسلَّم المفاتيح بعد الأداء الكامل. نرافقك في إجراءات نقل الملكية (البطاقة الرمادية) حسب ما ينص عليه العقد.</p>

<h2>الضمانات وصيانة ما بعد البيع</h2>
<p>تستفيد كل سيارة من الضمانات التي ينص عليها القانون المغربي، لا سيما ضمان العيوب الخفية المنصوص عليه في قانون الالتزامات والعقود، ومقتضيات القانون رقم <bdi dir="ltr">31-08</bdi> القاضي بتحديد تدابير لحماية المستهلك.</p>
<p>يُطبَّق الضمان الذي يغطي خدمة الصيانة بعد البيع، كأي ضمان تجاري آخر، حسب ما هو مكتوب في عقدك أو في وصل الضمان: المدة والقطع والأشغال المشمولة. وفي الصيانة، نقدم لك تقديراً للتكلفة قبل أي عمل.</p>

<h2>الاستبدال والشراء والإيداع للبيع</h2>
<p>كل عرض يُقدَّم عن بعد، خاصة بعد استمارة «استبدال سيارتي بأفضل ثمن» أو رسالة واتساب، هو تقدير فقط، ولا يصبح نهائياً إلا بعد فحص السيارة ووثائقها. ويكون الإيداع للبيع موضوع اتفاق مكتوب يحدد ثمن البيع وأجرتنا ومدة الإيداع والشروط التي يمكنك بها استرجاع سيارتك.</p>

<h2>البيع بالجملة</h2>
<p>يكون البيع بالجملة، للتجار والوكالات والشركات، موضوع عرض مكتوب خاص يحدد السيارات والأثمنة وشروط التسليم والأداء.</p>

<h2>تجربة السيارة</h2>
<p>التجربة ممكنة بموعد، برخصة سياقة سارية وبطاقة تعريف، وبمرافقة أحد أفراد فريقنا. يمكننا رفض التجربة إذا لم تتوفر شروط السلامة.</p>

<h2>الملكية الفكرية</h2>
<p>النصوص والصور وشعار هذا الموقع ملك لخالد أوطو، ولا يجوز إعادة استعمالها دون إذن. أسماء وشعارات علامات السيارات ملك لأصحابها، وتُستعمل فقط للتعريف بالسيارات المعروضة.</p>

<h2>الروابط الخارجية</h2>
<p>يحيل الموقع إلى واتساب وإنستغرام وGoogle Maps. لهذه الخدمات شروطها الخاصة، ولسنا مسؤولين عنها.</p>

<h2>المسؤولية</h2>
<p>نبذل قصارى جهدنا ليكون الموقع دقيقاً ومتاحاً، دون أن نضمن خلوه من الأخطاء أو الانقطاعات. مع مراعاة الحقوق التي يمنحها لك القانون رقم <bdi dir="ltr">31-08</bdi>، لا يمكن لمعلومة في الموقع لم تُؤكَّد كتابةً أن تُرتّب مسؤوليتنا وحدها.</p>

<h2>القانون المطبق</h2>
<p>تخضع هذه الشروط للقانون المغربي. في حالة خلاف، نسعى أولاً إلى حل ودي، وإلا فإن محاكم طنجة هي المختصة، مع مراعاة القواعد التي تحمي المستهلك.</p>

<h2>التواصل</h2>
<p>واتساب أو الهاتف: ${c.ph0} (خالد أوطو) أو ${c.ph1} (السيد بدر). أو مباشرة في المعرض، ${c.addr}، ${c.hoursLow}.</p>`
    }
  },

  en: {
    privacy: {
      title: 'Privacy policy',
      desc: 'How Khalid Auto in Tangier handles the information you share with us: the site’s forms, WhatsApp, calls and showroom visits. Moroccan Law 09-08.',
      html: c => `
<h2>Who we are</h2>
<p>Khalid Auto is a used-car agency in ${c.addr}: sales, purchases, trade-ins, consignment, bulk sales and servicing. Phone and WhatsApp: ${c.ph0} and ${c.ph1}. We are responsible for the personal data you share with us.</p>

<h2>What the site stores: nothing</h2>
<p>The site has no customer accounts and no database, and no form is sent to a server. Its two forms only prepare a WhatsApp message, which you read over and send yourself:</p>
<ul>
<li>“Best trade-in price”: the service you want (trade-in, sale or consignment), the make and model, the year and the mileage of your car;</li>
<li>“Book a visit”: your name, your phone number and the car you want to see.</li>
</ul>
<p>Until you send that message, nothing reaches us.</p>

<h2>The information we receive</h2>
<ul>
<li>your WhatsApp messages, with any photos you add, your Instagram messages and your calls, to the Khalid Auto number or to Mr Badr’s, as you choose;</li>
<li>when you buy, sell, trade in, consign or service a car: the information and documents needed (ID card, registration and vehicle documents, contact details, payment details).</li>
</ul>

<h2>Why we use it</h2>
<ul>
<li>to answer your questions and send you our prices and offers;</li>
<li>to arrange your visit or a test drive;</li>
<li>to value your car and make you a trade-in or purchase offer;</li>
<li>to prepare and complete a sale, a consignment or a service, and the paperwork that goes with it;</li>
<li>to provide after-sales follow-up and the warranty;</li>
<li>to meet our legal, accounting and tax obligations.</li>
</ul>
<p>We do not sell your data and do not use it for third-party advertising.</p>

<h2>Legal basis</h2>
<p>Your data is processed in line with Moroccan Law 09-08 on the protection of individuals with regard to the processing of personal data. Processing rests on your request (you contact us), on the sale or service you ask for and the steps before it, and on our legal obligations.</p>

<h2>How long we keep it</h2>
<p>Messages about a simple enquiry are kept as long as needed to answer and follow up, and no more than 2 years after the last contact. Documents about a sale, a consignment or a service are kept for the length of the warranty and for as long as the law requires, in particular for accounting and tax.</p>

<h2>Who we share it with</h2>
<ul>
<li>the messaging services you choose to use (WhatsApp, Instagram), under their own privacy policies;</li>
<li>the public bodies and organisations concerned, when a sale or service requires it (registration, insurance, tax) or when the law requires it.</li>
</ul>
<p>Apart from these cases, your data stays within the Khalid Auto team.</p>

<h2>Cookies and technical data</h2>
<p>The site uses no cookies, no advertising and no visitor analytics. It only keeps the language you chose in your browser, to show you the site in that language next time. You can clear it at any time in your browser settings.</p>
<p>To display, the site relies on a few technical services that receive your IP address, as with any website: GitHub Pages, which hosts it; Google Fonts, for the fonts; and Cloudflare (cdnjs), for the animations. The Google Maps link loads nothing until you click it.</p>

<h2>Your rights</h2>
<p>Under Law 09-08, you can at any time ask to see your data, have it corrected or deleted, and object to its use on legitimate grounds. Message us on WhatsApp at ${c.ph0} or come to the showroom. If our answer does not satisfy you, you can contact Morocco’s data protection authority, the CNDP (Commission nationale de contrôle de la protection des données à caractère personnel), <a href="https://www.cndp.ma" target="_blank" rel="noopener">www.cndp.ma</a>.</p>

<h2>Changes</h2>
<p>We may update this policy. The date at the top of the page shows the latest version.</p>`
    },
    terms: {
      title: 'Terms and conditions',
      desc: 'Terms of use of the Khalid Auto website and our terms for selling, trading in, consigning and servicing used cars in Tangier.',
      html: c => `
<h2>About</h2>
<p>This site presents the used cars and services of Khalid Auto, ${c.addr} (phone and WhatsApp: ${c.ph0} and ${c.ph1}). By using it, you accept the terms below. The contract signed for a sale, a consignment or a service takes precedence over these terms.</p>

<h2>Listings and photos</h2>
<p>Listings, photos, mileages and specifications are published in good faith, for information. Mistakes remain possible and a listing is not a binding offer: only the car’s condition as seen at the showroom and its documents count. We invite you to see, check and test drive the car before committing.</p>

<h2>Prices and availability</h2>
<p>Prices are shown in Moroccan dirhams (DH). They may change without notice and bind Khalid Auto only once confirmed in writing. Some cars are shown as “Price on request”. Our cars are also listed elsewhere, for example on Avito, so a car shown here may have been sold in the meantime. Ask us on WhatsApp whether it is still available before you travel.</p>

<h2>Reservations and deposits</h2>
<p>A car is reserved only after our written agreement and, where applicable, a deposit paid against a receipt. The amount of the deposit, how long the reservation lasts and the refund conditions are set out in writing when you reserve.</p>

<h2>Sale</h2>
<p>A sale is made by a contract signed at the showroom, stating the car, its price, the payment method and the delivery date. Ownership passes and the keys are handed over once payment is complete. We help you with the transfer of registration as set out in the contract.</p>

<h2>Warranties and after-sales servicing</h2>
<p>Every car comes with the warranties provided by Moroccan law, in particular the warranty against hidden defects in the Code of Obligations and Contracts and the provisions of Law 31-08 on consumer protection.</p>
<p>The warranty covering our after-sales servicing, like any other commercial warranty, applies as written in your contract or warranty certificate: its length and the parts and work covered. For servicing, you get a quote before any work starts.</p>

<h2>Trade-ins, purchases and consignment</h2>
<p>Any offer made remotely, including after the “Best trade-in price” form or a WhatsApp message, is an estimate. It becomes final only after the car and its documents have been inspected. Consignment is covered by a written agreement setting the sale price, our fee, how long the car stays with us and the conditions on which you can take it back.</p>

<h2>Bulk sales</h2>
<p>Bulk sales to dealers, agencies and companies are covered by their own written offer, stating the cars, the prices and the delivery and payment terms.</p>

<h2>Test drives</h2>
<p>Test drives are by appointment, with a valid driving licence and ID, accompanied by a member of our team. We may refuse a test drive if it cannot be done safely.</p>

<h2>Intellectual property</h2>
<p>The texts, photos and logo on this site belong to Khalid Auto and may not be reused without permission. Car makers’ names and logos belong to their owners and are used only to identify the cars on offer.</p>

<h2>External links</h2>
<p>The site links to WhatsApp, Instagram and Google Maps. These services have their own terms, for which we are not responsible.</p>

<h2>Liability</h2>
<p>We do our best to keep the site accurate and available, but cannot guarantee it is free of errors or interruptions. Subject to your rights under Law 31-08, information on the site that has not been confirmed in writing cannot by itself make us liable.</p>

<h2>Governing law</h2>
<p>These terms are governed by Moroccan law. If there is a disagreement, we first look for an amicable solution; failing that, the courts of Tangier have jurisdiction, subject to the rules that protect consumers.</p>

<h2>Contact</h2>
<p>WhatsApp or phone: ${c.ph0} (Khalid Auto) or ${c.ph1} (Mr Badr). Or come to the showroom, ${c.addr}, ${c.hoursLow}.</p>`
    }
  }
};
