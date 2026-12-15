(()=>{
document.body.insertAdjacentHTML('afterbegin',`<header class="nav">
  <div class="wrap">
    <a class="brand" href="index.html"><span class="logo" role="img" aria-label="MINOX"></span><span>MINOX<small>DIGITAL STORE</small></span></a>
    <nav class="links" id="links"></nav>
    <div class="tools">
      <div class="lang" id="langs" role="group" aria-label="Language"><button type="button" data-l="ar">ع</button><button type="button" data-l="en">EN</button><button type="button" data-l="fr">FR</button></div>
      <button class="ib cartBtn" id="cartBtn" type="button" aria-label="Cart"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span class="cc" id="cartCount" hidden>0</span></button>
      <button class="ib" id="themeBtn" type="button" aria-label="Theme"></button>
    </div>
  </div>
</header>`);
document.body.insertAdjacentHTML('beforeend',`<footer id="contact">
  <div class="wrap">
    <div class="fg">
      <div>
        <a class="brand" href="index.html"><span class="logo" role="img" aria-label="MINOX"></span><span>MINOX<small>DIGITAL STORE</small></span></a>
        <p data-k="foot"></p>
      </div>
      <div>
        <div class="fh" data-k="support"></div>
        <a class="num" id="waLink" target="_blank" rel="noopener"></a>
        <div class="fh fh2" data-k="resT"></div>
        <a class="num" id="mailLink"></a>
      </div>
      <div id="socialCol" hidden>
        <div class="fh" data-k="follow"></div>
        <div class="social" id="social"></div>
      </div>
    </div>
    <div class="copy"><span>© <span id="yr"></span> MINOX. <span data-k="rights"></span></span><span id="visits" hidden></span></div>
  </div>
</footer>
<button class="bot-fab" id="botFab" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20.5l1.7-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg></button>
<section class="bot" id="bot" hidden>
  <div class="bot-h"><b id="botT"></b><button type="button" id="botX" aria-label="Close">×</button></div>
  <div class="bot-m" id="botM" aria-live="polite"></div>
  <div class="bot-q" id="botQ"></div>
  <form class="bot-f" id="botF"><input id="botI" autocomplete="off"><button class="btn solid" type="submit" id="botS"></button></form>
</section>
`);
document.body.insertAdjacentHTML('beforeend','<div class="cscrim" id="cscrim" hidden></div><aside class="cdr" id="cdr" hidden aria-label="Cart"></aside><div class="toast" id="toast" role="status" hidden></div>');

const WA='213696087767', WA_SHOW='+213 696 087 767', MAIL='a2x4i.collab@gmail.com';

// Real visitor counter (shared by everyone), stored in your own Firebase Realtime Database.
// The database URL comes from config.js (db). It also powers order IDs, the support bot and tickets.
// While this is empty, the counter stays hidden. No fake number is ever shown.
const COUNTER_DB=((window.MINOX_CFG&&window.MINOX_CFG.db)||'').replace(/\/$/,'');
let visitCount=null;
function showVisits(){
  const el=document.getElementById('visits');
  if(visitCount===null){el.hidden=true;return}
  el.hidden=false;
  el.textContent=T[lang].visitors.replace('{n}',visitCount.toLocaleString(lang==='fr'?'fr-FR':'en-US'));
}
async function visits(){
  if(!COUNTER_DB)return;
  try{
    const url=COUNTER_DB.replace(/\/$/,'')+'/visits.json';
    let seen; try{seen=localStorage.getItem('mx-counted')}catch(e){seen='x'}   // no storage: read only, never double count
    if(!seen&&!/[?&]preview\b/.test(location.search)){
      const r=await fetch(url+'?x-http-method-override=PUT',{method:'POST',body:JSON.stringify({'.sv':{increment:1}})});
      if(r.ok){try{localStorage.setItem('mx-counted','1')}catch(e){}}
    }
    const n=await (await fetch(url)).json();
    if(typeof n==='number'){visitCount=n;showVisits()}
  }catch(e){}
}

const T={
ar:{dir:'rtl',btn:'EN',title:'MINOX — متجر المنتجات الرقمية',
 nav:['الرئيسية','المنتجات','أسئلة شائعة','تواصل'],
 t1:'منتجات رقمية مضمونة،',t2:'تُسلَّم في دقائق.',
 lede:'اشتراكات وتطبيقات بريميوم وخدمات التواصل الاجتماعي — مُتحقَّق منها، بأسعار عادلة، والتأكيد يتم على واتساب.',
 cta1:'تصفّح المنتجات',cta2:'كيف يتم الطلب',
 shop:'المنتجات',shopSub:'كل المنتجات رقمية. لا شحن ولا انتظار.',search:'ابحث عن منتج',all:'الكل',
 cats:{streaming:'اشتراكات البث',ai:'أدوات وتصميم',social:'التواصل الاجتماعي',gaming:'الألعاب'},
 plan:'المدة',order:'اطلب عبر واتساب',ask:'السعر على واتساب',cur:'دج',sold:'نفد المخزون',left:'المتبقي في المخزون: {n}',maxStock:'المتوفر في المخزون: {n} فقط',
 empty:'لا توجد نتائج. جرّب كلمة أخرى أو اختر «الكل».',
 howT:'ثلاث خطوات وبدون تسجيل',
 steps:[['اختر المنتج','اضغط «اطلب عبر واتساب» على المنتج الذي يناسبك.'],['أرسل الطلب','تفتح محادثة واتساب جاهزة برسالة الطلب. أضف اسمك فقط.'],['ادفع واستلم','نرسل لك طرق الدفع، وبعد التأكيد يصلك المنتج.']],
 faqT:'أسئلة شائعة',
 faq:[['كم يستغرق التسليم؟','متوسط التسليم أقل من 30 دقيقة بعد تأكيد الدفع.'],['كيف أدفع؟','بعد إرسال طلبك على واتساب نرسل لك طرق الدفع المتاحة وتفاصيل الحساب.'],['هل أحتاج إلى حساب؟','لا. لا تسجيل ولا كلمة مرور، والطلب كله عبر واتساب.'],['ماذا أكتب في الطلب؟','اسمك، وبريدك أو معرّف اللاعب إن كان المنتج يحتاجه، ثم أرسل إيصال الدفع في نفس المحادثة.']],
 foot:'متجر منتجات رقمية. الطلب والتأكيد على واتساب.',support:'الدعم على واتساب',rights:'جميع الحقوق محفوظة.',visitors:'عدد الزوار: {n}',
 aboutT:'ما هو MINOX؟',aboutP:'متجر منتجات رقمية: اشتراكات وتطبيقات بريميوم وخدمات للتواصل الاجتماعي، بأسعار عادلة وتسليم سريع. كل شيء يتم على واتساب، بدون تسجيل ولا كلمة مرور.',
 ab:[['تسليم سريع','متوسط التسليم أقل من 30 دقيقة بعد تأكيد الدفع.'],['طلب بسيط','اضغط على المنتج وأكمل الطلب على واتساب. بدون حساب.'],['تتبّع ودعم','لكل طلب رقم تتبّع، وإذا حدثت مشكلة افتح تذكرة من المساعد.']],
 faqMore:'لم تجد جوابك؟ اسأل المساعد أو راسلنا على واتساب.',waBtn:'راسلنا على واتساب',follow:'تابعنا',
 cartT:'سلة الطلبات',cartEmpty:'السلة فارغة.',addCart:'أضف إلى السلة',added:'تمت الإضافة إلى السلة',finalPrice:'السعر النهائي',unpriced:'المنتجات بلا سعر معلن يؤكد سعرها فريقنا على واتساب.',clearCart:'إفراغ السلة',rm:'حذف',closeX:'إغلاق',sentT:'طلبك جاهز',sendWa:'أرسل الطلب على واتساب',copyMsg:'نسخ الرسالة',copied:'تم النسخ',doneNote:'اضغط الزر لإرسال الطلب. إذا لم يفتح واتساب تلقائيًا فهذا الزر يفتحه لك.',changed:'تمت إزالة منتجات لم تعد متوفرة.',
 reqT:'لم تجد التطبيق الذي تبحث عنه؟',reqSub:'اكتب اسم التطبيق أو الاشتراك الذي تريده وسنحاول توفيره لك.',reqName:'اسم التطبيق أو الخدمة',reqPh:'مثال: YouTube Premium',reqContact:'رقم واتساب أو بريدك الإلكتروني',reqContactPh:'لنتمكن من الرد عليك (اختياري)',reqNote:'ملاحظات',reqNotePh:'المدة أو الباقة التي تريدها (اختياري)',reqSend:'أرسل الطلب',reqSending:'جاري الإرسال…',reqNeed:'اكتب اسم التطبيق أولًا.',reqWait:'انتظر لحظة قبل إرسال طلب آخر.',reqThanks:'شكرًا لك! وصلنا طلبك.',reqThanksNote:'سنبحث عن توفيره ونتواصل معك قريبًا.',reqFail:'تعذّر الإرسال تلقائيًا. اضغط الزر لإرسال طلبك على واتساب.',reqWa:'أرسله أيضًا على واتساب',reqAnother:'طلب تطبيق آخر',reqId:'رقم الطلب',
 msg:{h:'طلب جديد — MINOX',p:'المنتج',pl:'المدة',pr:'السعر',id:'رقم الطلب',tot:'الإجمالي',ask:'السعر على واتساب'},
 resT:'للجملة والموزّعين',resD:'هل تريد شراء كميات أو العمل معنا كموزّع؟ راسلنا عبر البريد الإلكتروني وسنرد عليك بالتفاصيل.',mailSubj:'MINOX — طلب كميات / موزّع'},
en:{dir:'ltr',btn:'عربي',title:'MINOX — Digital products store',
 nav:['Home','Products','FAQ','Contact'],
 t1:'Guaranteed digital products,',t2:'delivered in minutes.',
 lede:'Subscriptions, premium apps and social media services — verified, fairly priced, confirmed on WhatsApp.',
 cta1:'Browse products',cta2:'How ordering works',
 shop:'Products',shopSub:'Everything is digital. No shipping, no waiting.',search:'Search products',all:'All',
 cats:{streaming:'Streaming',ai:'Tools and design',social:'Social media',gaming:'Gaming'},
 plan:'Duration',order:'Order on WhatsApp',ask:'Ask for price on WhatsApp',cur:'DA',sold:'Sold out',left:'In stock: {n}',maxStock:'Only {n} in stock',
 empty:'No results. Try another word or pick “All”.',
 howT:'Three steps, no sign-up',
 steps:[['Pick a product','Tap “Order on WhatsApp” on the product you want.'],['Send the order','A WhatsApp chat opens with your order already written. Just add your name.'],['Pay and receive','We send the payment options, and the product arrives once it is confirmed.']],
 faqT:'Good to know',
 faq:[['How fast is delivery?','Average delivery is under 30 minutes after payment is confirmed.'],['How do I pay?','After you send your order on WhatsApp, we reply with the available payment options and account details.'],['Do I need an account?','No. No sign-up and no password. The whole order happens on WhatsApp.'],['What should I include in the order?','Your name, plus your email or player ID if the product needs it. Then send the payment receipt in the same chat.']],
 foot:'A digital products store. Orders and confirmation on WhatsApp.',support:'WhatsApp support',rights:'All rights reserved.',visitors:'{n} visitors',
 aboutT:'What is MINOX?',aboutP:'A digital products store: subscriptions, premium apps and social media services at fair prices with fast delivery. Everything happens on WhatsApp, with no sign-up and no password.',
 ab:[['Fast delivery','Average delivery is under 30 minutes after payment is confirmed.'],['Simple ordering','Tap a product and finish the order on WhatsApp. No account needed.'],['Tracking and support','Every order has a tracking ID, and if something goes wrong you can open a ticket from the assistant.']],
 faqMore:'Did not find your answer? Ask the assistant or message us on WhatsApp.',waBtn:'Message us on WhatsApp',follow:'Follow us',
 cartT:'Cart',cartEmpty:'Your cart is empty.',addCart:'Add to cart',added:'Added to cart',finalPrice:'Final price',unpriced:'Items without a listed price are confirmed by our team on WhatsApp.',clearCart:'Clear cart',rm:'Remove',closeX:'Close',sentT:'Your order is ready',sendWa:'Send on WhatsApp',copyMsg:'Copy message',copied:'Copied',doneNote:'Tap the button to send the order. If WhatsApp did not open by itself, this button opens it.',changed:'Some products were removed because they are no longer available.',
 reqT:'Cannot find the app you are looking for?',reqSub:'Tell us the app or subscription you want and we will try to get it for you.',reqName:'App or service name',reqPh:'For example: YouTube Premium',reqContact:'WhatsApp number or e-mail',reqContactPh:'So we can reply to you (optional)',reqNote:'Notes',reqNotePh:'The duration or plan you want (optional)',reqSend:'Send request',reqSending:'Sending…',reqNeed:'Type the app name first.',reqWait:'Please wait a moment before sending another request.',reqThanks:'Thank you! We received your request.',reqThanksNote:'We will look into it and contact you soon.',reqFail:'It could not be sent automatically. Tap the button to send your request on WhatsApp.',reqWa:'Send it on WhatsApp too',reqAnother:'Request another app',reqId:'Request ID',
 msg:{h:'New order — MINOX',p:'Product',pl:'Duration',pr:'Price',id:'Order ID',tot:'Total',ask:'Price on WhatsApp'},
 resT:'Bulk orders and resellers',resD:'Want to buy in quantity or work with us as a reseller? Email us and we will reply with the details.',mailSubj:'MINOX — Bulk order / reseller'},
fr:{dir:'ltr',title:'MINOX — Boutique de produits numériques',
 nav:['Accueil','Produits','FAQ','Contact'],
 t1:'Produits numériques garantis,',t2:'livrés en quelques minutes.',
 lede:'Abonnements, applications premium et services pour réseaux sociaux — vérifiés, à prix justes, confirmés sur WhatsApp.',
 cta1:'Voir les produits',cta2:'Comment commander',
 shop:'Produits',shopSub:'Tout est numérique. Pas de livraison, pas d’attente.',search:'Rechercher un produit',all:'Tout',
 cats:{streaming:'Streaming',ai:'Outils et design',social:'Réseaux sociaux',gaming:'Jeux'},
 plan:'Durée',order:'Commander sur WhatsApp',ask:'Prix sur WhatsApp',cur:'DA',sold:'Épuisé',left:'En stock\u00a0: {n}',maxStock:'Seulement {n} en stock',
 empty:'Aucun résultat. Essayez un autre mot ou choisissez «\u00a0Tout\u00a0».',
 howT:'Trois étapes, sans inscription',
 steps:[['Choisissez un produit','Appuyez sur «\u00a0Commander sur WhatsApp\u00a0» sur le produit voulu.'],['Envoyez la commande','Une discussion WhatsApp s’ouvre avec votre commande déjà rédigée. Ajoutez simplement votre nom.'],['Payez et recevez','Nous vous envoyons les moyens de paiement, puis le produit arrive après confirmation.']],
 resT:'Gros volumes et revendeurs',resD:'Vous voulez acheter en quantité ou travailler avec nous comme revendeur\u00a0? Écrivez-nous par e-mail et nous vous répondrons avec les détails.',mailSubj:'MINOX — Commande en gros / revendeur',
 faqT:'Bon à savoir',
 faq:[['Quelle est la vitesse de livraison\u00a0?','La livraison prend en moyenne moins de 30 minutes après la confirmation du paiement.'],['Comment payer\u00a0?','Après l’envoi de votre commande sur WhatsApp, nous vous répondons avec les moyens de paiement disponibles et les coordonnées du compte.'],['Faut-il un compte\u00a0?','Non. Ni inscription ni mot de passe\u00a0: toute la commande se fait sur WhatsApp.'],['Que mettre dans la commande\u00a0?','Votre nom, plus votre e-mail ou votre identifiant de joueur si le produit l’exige. Envoyez ensuite le reçu de paiement dans la même discussion.']],
 foot:'Une boutique de produits numériques. Commandes et confirmation sur WhatsApp.',support:'Support WhatsApp',rights:'Tous droits réservés.',visitors:'{n} visiteurs',
 aboutT:'Qu’est-ce que MINOX\u00a0?',aboutP:'Une boutique de produits numériques\u00a0: abonnements, applications premium et services pour réseaux sociaux, à prix justes et livrés rapidement. Tout se passe sur WhatsApp, sans inscription ni mot de passe.',
 ab:[['Livraison rapide','La livraison prend en moyenne moins de 30 minutes après la confirmation du paiement.'],['Commande simple','Appuyez sur un produit et terminez la commande sur WhatsApp. Aucun compte requis.'],['Suivi et support','Chaque commande a un numéro de suivi, et en cas de problème vous pouvez ouvrir un ticket depuis l’assistant.']],
 faqMore:'Vous n’avez pas trouvé votre réponse\u00a0? Demandez à l’assistant ou écrivez-nous sur WhatsApp.',waBtn:'Écrivez-nous sur WhatsApp',follow:'Suivez-nous',
 cartT:'Panier',cartEmpty:'Votre panier est vide.',addCart:'Ajouter au panier',added:'Ajouté au panier',finalPrice:'Prix final',unpriced:'Les articles sans prix affiché sont confirmés par notre équipe sur WhatsApp.',clearCart:'Vider le panier',rm:'Retirer',closeX:'Fermer',sentT:'Votre commande est prête',sendWa:'Envoyer sur WhatsApp',copyMsg:'Copier le message',copied:'Copié',doneNote:'Appuyez sur le bouton pour envoyer la commande. Si WhatsApp ne s’est pas ouvert, ce bouton l’ouvre.',changed:'Certains produits ont été retirés car ils ne sont plus disponibles.',
 reqT:'Vous ne trouvez pas l’application recherchée\u00a0?',reqSub:'Indiquez l’application ou l’abonnement souhaité et nous essaierons de vous le proposer.',reqName:'Nom de l’application ou du service',reqPh:'Par exemple\u00a0: YouTube Premium',reqContact:'Numéro WhatsApp ou e-mail',reqContactPh:'Pour pouvoir vous répondre (facultatif)',reqNote:'Remarques',reqNotePh:'La durée ou la formule souhaitée (facultatif)',reqSend:'Envoyer la demande',reqSending:'Envoi…',reqNeed:'Saisissez d’abord le nom de l’application.',reqWait:'Patientez un instant avant d’envoyer une autre demande.',reqThanks:'Merci\u00a0! Nous avons bien reçu votre demande.',reqThanksNote:'Nous allons étudier la demande et vous recontacter bientôt.',reqFail:'L’envoi automatique a échoué. Appuyez sur le bouton pour envoyer votre demande sur WhatsApp.',reqWa:'L’envoyer aussi sur WhatsApp',reqAnother:'Demander une autre application',reqId:'N° de demande',
 msg:{h:'Nouvelle commande — MINOX',p:'Produit',pl:'Durée',pr:'Prix',id:'N° de commande',tot:'Total',ask:'Prix sur WhatsApp'}}
};

let P=window.MINOX_PRODUCTS||[];
if(/[?&]preview\b/.test(location.search)){try{const d=JSON.parse(localStorage.getItem('mx-admin-draft'));if(d&&d.base===JSON.stringify(P)&&Array.isArray(d.list))P=d.list}catch(e){}}

// Elements that live on another page are missing here; this stand-in swallows reads and writes.
const NOEL=new Proxy(function(){},{get:(t,k)=>k==='dataset'?{}:NOEL,set:()=>true,apply:()=>NOEL});
const $=s=>document.querySelector(s)||NOEL;
const PAGE=document.body.dataset.page||'home';
const norm=x=>x.replace(/\.html$/,'')||'index';
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
let lang=['ar','en','fr'].includes(store('mx-lang'))?store('mx-lang'):'ar', theme=store('mx-theme')==='light'?'light':'dark', cat='all', q='';

const lbl=x=>lang==='en'?(x.e||x.a):lang==='fr'?(x.f||x.e||x.a):(x.a||x.e);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n.toLocaleString(lang==='fr'?'fr-FR':'en-US')+' '+T[lang].cur;

// ---- Live catalog: products and categories come from the Realtime Database, so the admin panel controls the store ----
// Until the database has products (before the first import) the store keeps showing products.js.
let CATS=null, loading=false;
const CK='mx-catalog';
const readCache=()=>{try{return JSON.parse(localStorage.getItem(CK))}catch(e){return null}};
if(COUNTER_DB){const c=readCache();if(c&&c.products){P=c.products;CATS=c.cats}else{P=[];loading=true}}
const catKeys=()=>CATS?Object.keys(CATS):Object.keys(T[lang].cats);
const catName=k=>CATS&&CATS[k]?(lang==='en'?(CATS[k].e||CATS[k].a):lang==='fr'?(CATS[k].f||CATS[k].e||CATS[k].a):(CATS[k].a||CATS[k].e))||k:(T[lang].cats[k]||'');
async function fetchCatalog(){
  const [pr,cr]=await Promise.all([fetch(COUNTER_DB+'/products.json?orderBy=%22published%22&equalTo=true'),fetch(COUNTER_DB+'/categories.json')]);
  if(!pr.ok)throw new Error('products '+pr.status);
  const pj=(await pr.json())||{}, cj=cr.ok?((await cr.json())||{}):{};
  const products=Object.entries(pj).map(([id,v])=>{const p={id,...v};if(p.plans&&!Array.isArray(p.plans))p.plans=Object.values(p.plans);return p}).sort((a,b)=>(a.order||0)-(b.order||0));
  const keys=Object.keys(cj).sort((a,b)=>(cj[a].order||0)-(cj[b].order||0));
  return {products,cats:keys.length?Object.fromEntries(keys.map(k=>[k,cj[k]])):null};
}
async function syncCatalog(hint){
  if(!COUNTER_DB)return;
  const fallback=()=>{if(loading){P=window.MINOX_PRODUCTS||[];loading=false;render()}};
  try{
    let v=hint;
    if(v===undefined){const r=await fetch(COUNTER_DB+'/meta/v.json');if(!r.ok)throw new Error('meta '+r.status);v=await r.json()}
    if(v==null)return fallback();                                  // database not set up yet: keep products.js
    const c=readCache();
    if(c&&c.v===v&&!loading)return;                                // nothing changed since the last visit
    const {products,cats}=await fetchCatalog();
    P=products;CATS=cats;loading=false;
    try{localStorage.setItem(CK,JSON.stringify({v,products,cats}))}catch(e){}
    render();
  }catch(e){fallback()}                                            // offline or unreachable: keep what is on screen
}
// Real time: the admin bumps meta/v on every change; a server-sent-events stream tells open pages instantly.
// If the stream is unavailable the page polls instead.
let es=null, poll=null;
function listen(){
  if(!COUNTER_DB||es||poll)return;
  if(!window.EventSource){poll=setInterval(()=>syncCatalog(),30000);return}
  es=new EventSource(COUNTER_DB+'/meta/v.json');
  es.addEventListener('put',e=>{let v;try{v=JSON.parse(e.data).data}catch(x){}syncCatalog(v)});
  es.onerror=()=>{if(es&&es.readyState===2){es.close();es=null;if(!poll)poll=setInterval(()=>syncCatalog(),30000)}};
}
function unlisten(){if(es){es.close();es=null}if(poll){clearInterval(poll);poll=null}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)unlisten();else{syncCatalog();listen()}});

// Image order: local file (img) -> brand icon from the site (dom) -> initials.
const fav=d=>'https://www.google.com/s2/favicons?domain='+encodeURIComponent(d)+'&sz=128';
window.imgErr=im=>{const d=im.dataset;if(d.d&&!d.s){d.s=1;im.classList.add('ico');im.src=fav(d.d)}else im.replaceWith(d.t)};

function grid(){
  const t=T[lang], s=q.trim().toLowerCase();
  const L=P.filter(p=>(cat==='all'||p.c===cat)&&p.n.toLowerCase().includes(s));
  $('#empty').hidden=L.length>0||loading;
  $('#grid').innerHTML=L.map(p=>{
    const i=P.indexOf(p), out=p.off||(p.stock!=null&&p.stock<=0);
    const stk=p.stock>0?`<p class="stk${p.stock<=3?' low':''}">${t.left.replace('{n}',p.stock)}</p>`:'';
    const has=p.plans&&p.plans.length;
    const nt=p.note?(p.note[lang]||p.note.e||p.note.a):'';
    const sel=has?`<select class="sel" aria-label="${t.plan}">${p.plans.map((x,j)=>`<option value="${j}">${esc(lbl(x))}</option>`).join('')}</select>`:'';
    const ini=p.n.slice(0,2).toUpperCase();
    const ph=(p.img||p.dom)?`<img src="${esc(p.img||fav(p.dom))}" class="${p.img?'':'ico'}" data-d="${esc(p.dom||'')}" data-s="${p.img?'':'1'}" data-t="${esc(ini)}" alt="" loading="lazy" onerror="imgErr(this)">`:esc(ini);
    const btn=out?`<button class="btn" type="button" disabled>${t.sold}</button>`:`<button class="btn solid" type="button">${t.addCart}</button>`;
    return `<article class="card" data-i="${i}"><div class="ph" aria-hidden="true">${ph}</div><div class="cb"><small>${esc(catName(p.c))}</small><h3>${esc(p.n)}</h3>${nt?`<p class="nt">${esc(nt)}</p>`:''}${sel}${stk}<div class="pr">${has?money(p.plans[0].p):(p.price?money(p.price):t.ask)}</div>${btn}</div></article>`;
  }).join('');
}

function render(){
  const t=T[lang], d=document.documentElement;
  d.lang=lang; d.dir=t.dir; d.dataset.theme=theme; document.title=PAGE==='home'?t.title:t.nav[PAGE==='products'?1:2]+' — MINOX';
  document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t[e.dataset.k]);
  $('#q').placeholder=t.search;
  document.querySelectorAll('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  $('#mailBtn').href='mailto:'+MAIL+'?subject='+encodeURIComponent(t.mailSubj);
  showVisits();
  botLabels();
  paintCount();if(!$('#cdr').hidden)paintDrawer();
  paintRequest();
  $('#themeBtn').textContent=theme==='dark'?'☀':'☾';
  const cur=norm(location.pathname.split('/').pop());
  $('#links').innerHTML=['index.html','products.html','faq.html','#contact'].map((h,i)=>`<a href="${h}"${norm(h)===cur?' aria-current="page"':''}>${t.nav[i]}</a>`).join('');
  if(cat!=='all'&&!P.some(p=>p.c===cat))cat='all';
  $('#chips').innerHTML=['all',...catKeys().filter(k=>P.some(p=>p.c===k))].map(k=>`<button type="button" class="chip${k===cat?' on':''}" data-c="${esc(k)}">${k==='all'?t.all:esc(catName(k))}</button>`).join('');
  $('#about3').innerHTML=t.ab.map(a=>`<div class="step"><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('');
  $('#steps').innerHTML=t.steps.map((s,i)=>`<div class="step"><b>${i+1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
  $('#faqList').innerHTML=t.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
  grid();
}

$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;render()});
$('#q').addEventListener('input',e=>{q=e.target.value;grid()});
$('#langs').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;lang=b.dataset.l;store('mx-lang',lang);render()});
$('#themeBtn').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';store('mx-theme',theme);render()});

$('#grid').addEventListener('change',e=>{
  if(!e.target.matches('.sel'))return;
  const c=e.target.closest('.card'), p=P[c.dataset.i];
  c.querySelector('.pr').textContent=money(p.plans[e.target.value].p);
});
// ---- Cart: add several products, see the final price, send everything as ONE WhatsApp order ----
const CART_KEY='mx-cart', MAXQ=10;
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cart=jget(CART_KEY,[]), last=jget('mx-last',null);          // last = the order just sent: {id, text}
const saveCart=()=>jset(CART_KEY,cart);
const setLast=v=>{last=v;jset('mx-last',v)};
const waUrl=text=>`https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
function cartTotal(){let sum=0,unpriced=0;cart.forEach(l=>{l.u==null?unpriced++:(sum+=l.u*l.q)});return {sum,unpriced}}
function paintCount(){const n=cart.reduce((a,l)=>a+l.q,0),e=$('#cartCount');e.textContent=n;e.hidden=!n}
let toastTimer;
function toast(m,withCart){const e=$('#toast');e.innerHTML=esc(m)+(withCart===false?'':` <button type="button" class="lnk" data-copen>${T[lang].cartT}</button>`);e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{e.hidden=true},2600)}
function addToCart(p,x){
  if(p.stock!=null&&cart.filter(l=>l.n===p.n).reduce((s,l)=>s+l.q,0)>=p.stock)return toast(T[lang].maxStock.replace('{n}',p.stock));
  const key=p.n+'|'+(x?(x.e||x.a):''), line=cart.find(l=>l.k===key);
  if(line){if(line.q<MAXQ)line.q++}
  else cart.push({k:key,n:p.n,l:x?{a:x.a,e:x.e,f:x.f}:null,u:x?x.p:(p.price||null),q:1});
  setLast(null);saveCart();paintCount();toast(T[lang].added);
}
// keep prices in line with the live catalog and drop products that are sold out or gone; returns how many were removed
function syncCart(){
  const before=cart.length, rem={};
  cart=cart.filter(l=>{
    const p=P.find(x=>x.n===l.n); if(!p)return !P.length;          // keep everything while the catalog is still loading
    if(p.off)return false;
    if(p.stock!=null){const r=rem[p.n]!=null?rem[p.n]:p.stock;if(r<=0)return false;l.q=Math.min(l.q,r);rem[p.n]=r-l.q}   // stock is shared by all plans of a product
    const pl=l.l&&p.plans?p.plans.find(x=>(x.e||x.a)===(l.l.e||l.l.a)):null;
    if(l.l&&!pl)return false;
    l.u=pl?pl.p:(p.price||null); return true;
  });
  saveCart();paintCount();return before-cart.length;
}
function paintCart(removed){
  const t=T[lang],{sum,unpriced}=cartTotal();
  $('#cdr').innerHTML=`<div class="ch"><b>${t.cartT}</b><button class="ib sm" data-cx type="button">${t.closeX}</button></div>
  <div class="ci">${removed?`<p class="mut" style="padding-top:14px">${t.changed}</p>`:''}${cart.length?cart.map((l,i)=>`<div class="cl"><div class="cm"><b>${esc(l.n)}</b>${l.l?`<span>${esc(lbl(l.l))}</span>`:''}<div class="cq"><button type="button" data-cq="${i}" data-d="-1" aria-label="−">−</button><span>${l.q}</span><button type="button" data-cq="${i}" data-d="1" aria-label="+">+</button><button type="button" class="rm" data-crm="${i}">${t.rm}</button></div></div><div class="cp">${l.u==null?t.ask:money(l.u*l.q)}</div></div>`).join(''):`<p class="empty">${t.cartEmpty}</p>`}</div>
  <div class="cf">${unpriced?`<p class="mut">${t.unpriced}</p>`:''}<div class="ct"><span>${t.finalPrice}</span><b>${money(sum)}</b></div><button class="btn solid" type="button" data-cgo ${cart.length?'':'disabled'}>${t.order}</button>${cart.length?`<button class="lnk" type="button" data-cclr>${t.clearCart}</button>`:''}</div>`;
}
// After ordering: the order ID and a real WhatsApp link. A real link works everywhere, even where a pop-up is blocked
// (Instagram and Facebook in-app browsers, some phones), so the customer can always finish the order.
function paintDone(){
  const t=T[lang];
  $('#cdr').innerHTML=`<div class="ch"><b>${t.sentT}</b><button class="ib sm" data-cx type="button">${t.closeX}</button></div>
  <div class="ci"><p style="margin-top:18px">${t.msg.id}: <b style="font-size:22px">${esc(last.id)}</b></p><p class="mut">${t.doneNote}</p></div>
  <div class="cf"><a class="btn solid" href="${esc(waUrl(last.text))}" target="_blank" rel="noopener">${t.sendWa}</a><button class="lnk" type="button" data-ccopy>${t.copyMsg}</button></div>`;
}
function paintDrawer(removed){(!cart.length&&last&&!removed)?paintDone():paintCart(removed)}
function openCart(){const removed=syncCart();paintDrawer(removed);$('#cdr').hidden=false;$('#cscrim').hidden=false;$('#toast').hidden=true}
function closeCart(){$('#cdr').hidden=true;$('#cscrim').hidden=true}
function openWa(url){   // best effort: open WhatsApp right away; the link in the drawer is the safety net
  try{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();a.remove()}catch(e){}
}
function checkout(){
  const removed=syncCart();
  if(!cart.length){paintCart(removed);return}                      // nothing left to order (products changed): say so instead of doing nothing
  const m=T[lang].msg, oid=rid('MNX'), {sum,unpriced}=cartTotal();
  const o={p:(cart[0].n+(cart.length>1?' +'+(cart.length-1):'')).slice(0,80),s:'new',items:cart.map(l=>{const it={p:l.n,q:l.q};if(l.l)it.l=l.l;if(l.u!=null)it.n=l.u;return it})};
  if(sum>0)o.n=sum;
  try{saveRec('orders',oid,o).catch(()=>{})}catch(e){}             // saving the order never blocks the WhatsApp message
  const lines=cart.map((l,i)=>`${i+1}. ${l.n}${l.l?' — '+lbl(l.l):''} × ${l.q} — ${l.u!=null?money(l.u*l.q):m.ask}`);
  const text=`${m.h}\n${m.id}: ${oid}\n\n${lines.join('\n')}\n\n${m.tot}: ${money(sum)}${unpriced?' + '+m.ask:''}`;
  setLast({id:oid,text});cart=[];saveCart();paintCount();
  paintDone();openWa(waUrl(text));
}
$('#grid').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b||b.disabled)return;
  const c=b.closest('.card'), p=P[c.dataset.i], s=c.querySelector('.sel');
  addToCart(p,p.plans&&p.plans.length?p.plans[s.value]:null);
});
document.addEventListener('click',e=>{
  const g=s=>e.target.closest&&e.target.closest(s);
  if(g('#cartBtn')||g('[data-copen]'))return openCart();
  if(g('[data-cx]')||g('#cscrim'))return closeCart();
  let el;
  if((el=g('[data-cq]'))){const l=cart[+el.dataset.cq],n=l.q+ +el.dataset.d,sp=P.find(x=>x.n===l.n),room=sp&&sp.stock!=null?sp.stock-cart.filter(c=>c.n===l.n).reduce((s,c)=>s+c.q,0):1/0;if(n>=1&&n<=MAXQ&&(+el.dataset.d<0||room>0))l.q=n;saveCart();paintCount();return paintCart()}
  if((el=g('[data-crm]'))){cart.splice(+el.dataset.crm,1);saveCart();paintCount();return paintDrawer()}
  if(g('[data-cclr]')){cart=[];saveCart();paintCount();return paintCart()}
  if(g('[data-cgo]'))return checkout();
  if(g('[data-ccopy]')&&last){
    const txt=last.text, fallback=()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(x){}ta.remove()};
    (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).catch(fallback);
    toast(T[lang].copied,false);
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#cdr').hidden)closeCart()});

// ---- "Can't find an app?" request form: saved in the database, e-mailed, and opened on WhatsApp at the same time ----
const RQ={ar:{h:'طلب منتج غير متوفر',app:'التطبيق / الخدمة',c:'التواصل',m:'ملاحظات'},en:{h:'Product request',app:'App / service',c:'Contact',m:'Notes'},fr:{h:'Demande de produit',app:'Application / service',c:'Contact',m:'Remarques'}};
let RQST={done:false,id:'',url:'',ok:false}, lastReq=0;
function paintRequest(){
  const t=T[lang],b=$('#reqBox');
  b.innerHTML=RQST.done
    ?`<div class="rq"><h2>${t.reqThanks}</h2><p class="mut">${t.reqThanksNote}</p><p>${t.reqId}: <b>${esc(RQST.id)}</b></p>${RQST.ok?'':`<p class="mut">${t.reqFail}</p>`}<div class="cta"><a class="btn solid" href="${esc(RQST.url)}" target="_blank" rel="noopener">${t.reqWa}</a><button class="btn" type="button" data-rqnew>${t.reqAnother}</button></div></div>`
    :`<div class="rq"><h2 id="reqTitle">${t.reqT}</h2><p class="mut">${t.reqSub}</p>
      <form id="reqForm" novalidate>
        <label>${t.reqName}<input class="input" name="app" maxlength="80" placeholder="${esc(t.reqPh)}" autocomplete="off" required></label>
        <label>${t.reqContact}<input class="input" name="contact" maxlength="120" placeholder="${esc(t.reqContactPh)}" autocomplete="off"></label>
        <label>${t.reqNote}<textarea class="input" name="note" maxlength="300" rows="3" placeholder="${esc(t.reqNotePh)}"></textarea></label>
        <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="err" id="reqErr" role="alert"></div>
        <button class="btn solid" id="reqGo" type="submit">${t.reqSend}</button>
      </form></div>`;
}
async function mailRequest(r){      // FormSubmit forwards the request to the store e-mail (the first one must be activated, see the notes)
  const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),8000);
  try{
    const body={_subject:`MINOX request ${r.id}: ${r.app}`,_template:'table',_captcha:'false',_honey:'',request_id:r.id,app:r.app,contact:r.contact||'-',notes:r.note||'-',language:lang};
    if(/^\S+@\S+\.\S+$/.test(r.contact))body.email=r.contact;      // lets you reply straight from Gmail
    const res=await fetch('https://formsubmit.co/ajax/'+((window.MINOX_CFG&&window.MINOX_CFG.requestEmail)||MAIL),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),signal:ctl.signal});
    const j=await res.json().catch(()=>({}));
    return res.ok&&(j.success===true||j.success==='true');
  }catch(e){return false}finally{clearTimeout(timer)}
}
async function sendRequest(f){
  const t=T[lang],err=$('#reqErr'); err.textContent='';
  if(f.website.value)return;                                       // honeypot: only bots fill this field
  const nm=f.app.value.trim().slice(0,80);
  if(!nm){err.textContent=t.reqNeed;f.app.focus();return}
  if(Date.now()-lastReq<20000){err.textContent=t.reqWait;return}
  lastReq=Date.now();
  const id=rid('RQ'),contact=f.contact.value.trim().slice(0,120),note=f.note.value.trim().slice(0,300),q=RQ[lang]||RQ.en;
  const url=waUrl([`${q.h} ${id}`,`${q.app}: ${nm}`,contact?`${q.c}: ${contact}`:'',note?`${q.m}: ${note}`:''].filter(Boolean).join('\n'));
  $('#reqGo').disabled=true;$('#reqGo').textContent=t.reqSending;
  openWa(url);                                                      // WhatsApp opens now; the customer only has to press Send there
  const rec={n:nm,s:'new',l:lang};if(contact)rec.c=contact;if(note)rec.m=note;
  const [saved,mailed]=await Promise.all([saveRec('requests',id,rec).catch(()=>false),mailRequest({id,app:nm,contact,note})]);
  RQST={done:true,id,url,ok:!!(saved||mailed)};paintRequest();
}
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='reqForm'){e.preventDefault();sendRequest(e.target)}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-rqnew]')){RQST={done:false,id:'',url:'',ok:false};paintRequest()}});

$('#waLink').href='https://wa.me/'+WA;
$('#faqWa').href='https://wa.me/'+WA;
$('#waLink').textContent=WA_SHOW;
$('#mailBtn').textContent=MAIL;
$('#mailLink').textContent=MAIL;$('#mailLink').href='mailto:'+MAIL;
$('#yr').textContent=new Date().getFullYear();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
/* ===== Support bot: rule based (no external AI), order lookup + problem tickets ===== */
const S={
 title:['مساعد MINOX','MINOX Assistant','Assistant MINOX'],
 hi:['مرحبًا! أنا مساعد MINOX. أتتبّع طلبك، أفتح تذكرة لمشكلة أو تعويض، وأعطيك الأسعار.','Hi! I am the MINOX assistant. I can track your order, open a ticket for a problem or compensation, and give you prices.','Bonjour\u00a0! Je suis l’assistant MINOX. Je peux suivre votre commande, ouvrir un ticket pour un problème ou une indemnisation, et vous donner les tarifs.'],
 help:['كيف أساعدك؟','How can I help?','Comment puis-je vous aider\u00a0?'],
 qTrack:['تتبّع طلبي','Track my order','Suivre ma commande'],
 qReport:['الإبلاغ عن مشكلة','Report a problem','Signaler un problème'],
 qPrices:['الأسعار','Prices','Tarifs'],
 qTicket:['تتبّع تذكرة','Track a ticket','Suivre un ticket'],
 qWa:['واتساب','WhatsApp','WhatsApp'],
 qMenu:['القائمة','Menu','Menu'],
 qNoId:['ليس لدي رقم','I have no ID','Je n’ai pas de numéro'],
 qSend:['إرسال على واتساب','Send on WhatsApp','Envoyer sur WhatsApp'],
 askOrder:['أرسل رقم طلبك، مثل MNX-AB12CD34.','Send your order ID, like MNX-AB12CD34.','Envoyez votre numéro de commande, par exemple MNX-AB12CD34.'],
 askOrder2:['أرسل رقم طلبك لنربط التذكرة به، أو اضغط «ليس لدي رقم».','Send your order ID so we can link the ticket to it, or tap “I have no ID”.','Envoyez votre numéro de commande pour y lier le ticket, ou appuyez sur «\u00a0Je n’ai pas de numéro\u00a0».'],
 askTicket:['أرسل رقم تذكرتك، مثل TK-AB12CD34.','Send your ticket ID, like TK-AB12CD34.','Envoyez votre numéro de ticket, par exemple TK-AB12CD34.'],
 badId:['هذا ليس رقمًا صحيحًا. الشكل: MNX-XXXXXXXX','That is not a valid ID. Format: MNX-XXXXXXXX','Ce numéro n’est pas valide. Format\u00a0: MNX-XXXXXXXX'],
 notFound:['لم أجد هذا الرقم على هذا الجهاز. تأكد منه، وإذا طلبت من جهاز آخر أرسل الرقم لنا على واتساب.','I could not find that ID on this device. Check it, and if you ordered from another device, send the ID to us on WhatsApp.','Numéro introuvable sur cet appareil. Vérifiez-le, et si vous avez commandé depuis un autre appareil, envoyez-nous le numéro sur WhatsApp.'],
 noDb:['هذه الخدمة غير متاحة الآن. راسلنا على واتساب.','This service is not available right now. Message us on WhatsApp.','Ce service n’est pas disponible pour le moment. Écrivez-nous sur WhatsApp.'],
 askType:['ما نوع المشكلة؟','What kind of problem is it?','Quel type de problème\u00a0?'],
 askMsg:['اشرح لنا ما حدث باختصار.','Tell us briefly what happened.','Expliquez-nous brièvement ce qui s’est passé.'],
 short:['اكتب وصفًا أطول قليلًا.','Please write a bit more.','Écrivez un peu plus, s’il vous plaît.'],
 fail:['تعذّر إرسال التذكرة. حاول لاحقًا أو راسلنا على واتساب.','The ticket could not be sent. Try again later or message us on WhatsApp.','Le ticket n’a pas pu être envoyé. Réessayez plus tard ou écrivez-nous sur WhatsApp.'],
 done:['تم إرسال تذكرتك ✅','Your ticket was submitted ✅','Votre ticket a été envoyé ✅'],
 keep:['احتفظ برقم التذكرة وأرسله لنا على واتساب لنردّ أسرع.','Keep the ticket ID and send it to us on WhatsApp so we reply faster.','Gardez le numéro du ticket et envoyez-le-nous sur WhatsApp pour une réponse plus rapide.'],
 askProd:['اختر منتجًا لأعطيك أسعاره.','Pick a product and I will show its prices.','Choisissez un produit pour voir ses tarifs.'],
 fallback:['لم أفهم تمامًا. اختر من الأزرار أو اكتب رقم طلبك أو تذكرتك.','I did not quite get that. Use the buttons, or type your order or ticket ID.','Je n’ai pas bien compris. Utilisez les boutons ou tapez votre numéro de commande ou de ticket.'],
 ph:['اكتب رسالتك…','Type your message…','Écrivez votre message…'],
 send:['إرسال','Send','Envoyer'],
 lID:['رقم الطلب','Order ID','N° de commande'], lTk:['رقم التذكرة','Ticket ID','N° de ticket'],
 lP:['المنتج','Product','Produit'], lPl:['الخطة','Plan','Formule'], lPr:['السعر','Price','Prix'],
 lD:['التاريخ','Date','Date'], lS:['حالة الطلب','Order status','Statut de la commande'], lTS:['حالة التذكرة','Ticket status','Statut du ticket'], lT:['النوع','Type','Type'],
 lM:['التفاصيل','Details','Détails'], lR:['ردّ الفريق','Our reply','Réponse de l’équipe'], lC:['التعويض','Compensation','Indemnisation'],
 askWant:['ماذا تريد أن نفعل؟','What would you like us to do?','Que souhaitez-vous que nous fassions\u00a0?'],
 w_replace:['استبدال المنتج','Replace the product','Remplacer le produit'],
 w_refund:['استرجاع المبلغ','Refund','Remboursement'],
 w_comp:['تعويض','Compensation','Indemnisation'],
 w_help:['مساعدة فقط','Help only','Juste de l’aide'],
 lW:['المطلوب','Requested','Demande'],
 confirm:['راجع تذكرتك قبل الإرسال:','Review your ticket before sending:','Vérifiez votre ticket avant l’envoi\u00a0:'],
 qConfirm:['تأكيد وإرسال','Confirm and send','Confirmer et envoyer'],
 qCancel:['إلغاء','Cancel','Annuler'],
 cancelled:['تم الإلغاء.','Cancelled.','Annulé.'],
 notFound2:['لم أجد هذا الرقم على هذا الجهاز. تأكد منه، أو تابع بدونه وسنتحقق عبر واتساب.','I could not find that ID on this device. Check it, or continue without it and we will verify on WhatsApp.','Numéro introuvable sur cet appareil. Vérifiez-le, ou continuez sans et nous vérifierons sur WhatsApp.'],
 qNoId2:['المتابعة بدون رقم','Continue without ID','Continuer sans numéro'],
 trackNote:['الحالة النهائية يؤكدها لك فريقنا على واتساب.','Our team confirms the final status on WhatsApp.','Notre équipe confirme le statut final sur WhatsApp.'],
 ticketNote:['سيردّ عليك فريقنا على واتساب.','Our team will reply on WhatsApp.','Notre équipe vous répondra sur WhatsApp.'],
 keepLocal:['أرسل التذكرة لنا على واتساب بالزر أدناه لتصلنا.','Send the ticket to us on WhatsApp with the button below so that we receive it.','Envoyez le ticket sur WhatsApp avec le bouton ci-dessous pour que nous le recevions.'],
 ty_access:['المنتج لا يعمل / مشكل في الدخول','Not working / access problem','Ne fonctionne pas / accès'],
 ty_late:['لم يصلني / تأخر','Not received / late','Non reçu / en retard'],
 ty_wrong:['منتج خاطئ','Wrong product','Mauvais produit'],
 ty_comp:['طلب تعويض أو استرجاع','Compensation or refund request','Demande d’indemnisation ou de remboursement'],
 ty_other:['مشكلة أخرى','Other problem','Autre problème']
};
const ST={new:['تم إنشاء الطلب','Created','Créée'],paid:['تم الدفع','Paid','Payée'],delivered:['تم التسليم','Delivered','Livrée'],cancelled:['ملغاة','Cancelled','Annulée'],
 open:['مفتوحة','Open','Ouvert'],review:['قيد المراجعة','Under review','En cours d’examen'],resolved:['تم الحل','Resolved','Résolu'],compensated:['تم التعويض','Compensated','Indemnisé'],rejected:['مرفوضة','Rejected','Refusé']};
const IDX={ar:0,en:1,fr:2}, TYPES=['access','late','wrong','comp','other'], WANTS=['replace','refund','comp','help'];
const tx=k=>S[k][IDX[lang]], stat=k=>(ST[k]||[k,k,k])[IDX[lang]];
const dbu=p=>COUNTER_DB+'/'+p+'.json';
const dget=async p=>{const r=await fetch(dbu(p));return r.ok?r.json():null};
const dput=(p,b,keep)=>fetch(dbu(p)+'?x-http-method-override=PUT',{method:'POST',body:JSON.stringify(b),keepalive:!!keep});
const rid=pre=>{const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return pre+'-'+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>c[x%32]).join('')};
const when=t=>t?new Date(t).toLocaleDateString(lang==='fr'?'fr-FR':'en-GB'):'';
const B={flow:null,ctx:{},wa:'',started:false};

// Orders and tickets are always saved on this device, so the bot works with no setup.
// When config.js has a Firebase db URL they are also shared, and you can manage them in support.html.
const ls=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}};
async function saveRec(kind,id,obj){
  const all=ls('mx-'+kind); all[id]={...obj,t:Date.now()};
  try{localStorage.setItem('mx-'+kind,JSON.stringify(all))}catch(e){}
  if(!COUNTER_DB)return false;
  try{return (await dput(kind+'/'+id,{...obj,t:{'.sv':'timestamp'}},true)).ok}catch(e){return false}
}
async function loadRec(kind,id){
  if(COUNTER_DB){try{const r=await dget(kind+'/'+id);if(r)return r}catch(e){}}
  return ls('mx-'+kind)[id]||null;
}

const orderText=o=>{const its=o.items?(Array.isArray(o.items)?o.items:Object.values(o.items)):null;
  return [...(its?its.map(i=>`• ${i.p}${i.l?' — '+lbl(i.l):''} × ${i.q}${i.n!=null?' — '+money(i.n*i.q):''}`):[`${tx('lP')}: ${o.p}`,o.l?`${tx('lPl')}: ${lbl(o.l)}`:'']),
    o.n?`${tx('lPr')}: ${money(o.n)}`:'',o.t?`${tx('lD')}: ${when(o.t)}`:'',`${tx('lS')}: ${stat(o.s)}`].filter(Boolean).join('\n')};
const ticketText=c=>[`${tx('lT')}: ${tx('ty_'+c.k)}`,c.w?`${tx('lW')}: ${tx('w_'+c.w)}`:'',c.o?`${tx('lID')}: ${c.o}`:'',c.os?orderText(c.os):'',`${tx('lM')}: ${c.m}`].filter(Boolean).join('\n');
const say=(t,w)=>{const m=document.createElement('div');m.className='msg '+(w||'b');m.textContent=t;$('#botM').append(m);$('#botM').scrollTop=1e9};
const quick=a=>{$('#botQ').innerHTML=a.map(([k,l])=>`<button type="button" class="chip" data-q="${esc(k)}">${esc(l)}</button>`).join('')};
const menu=()=>{B.flow=null;quick([['track',tx('qTrack')],['report',tx('qReport')],['prices',tx('qPrices')],['ticket',tx('qTicket')],['wa',tx('qWa')]])};
const menuOnly=()=>quick([['menu',tx('qMenu')]]);

// Tracking: ask for the order ID, or for the ticket ID.
const startTrack=()=>{B.flow='order';say(tx('askOrder'));menuOnly()};
const startTicket=()=>{B.flow='ticket';say(tx('askTicket'));menuOnly()};
// Problem report, in stages: 1 type, 2 order ID, 3 what happened, 4 what you want, 5 review and send.
const startReport=()=>{B.ctx={};B.flow='type';say(tx('askType'));quick(TYPES.map(k=>['t:'+k,tx('ty_'+k)]).concat([['menu',tx('qMenu')]]))};
const askRid=()=>{B.flow='rid';say(tx('askOrder2'));quick([['noid',tx('qNoId')],['menu',tx('qMenu')]])};
const askDesc=()=>{B.flow='desc';say(tx('askMsg'))};
const askWant=()=>{B.flow='want';say(tx('askWant'));quick(WANTS.map(k=>['w:'+k,tx('w_'+k)]))};
const review=()=>{B.flow='confirm';say(tx('confirm')+'\n'+ticketText(B.ctx));quick([['ok',tx('qConfirm')],['cancel',tx('qCancel')]])};

function priceOf(p){
  const has=p.plans&&p.plans.length;
  say([p.n,p.note?(p.note[lang]||p.note.e||p.note.a):'',has?p.plans.map(x=>`• ${lbl(x)} — ${money(x.p)}`).join('\n'):T[lang].ask].filter(Boolean).join('\n'));
  quick([['wa',tx('qWa')],['prices',tx('qPrices')],['menu',tx('qMenu')]]);
}
async function showOrder(id){
  const o=await loadRec('orders',id);
  if(!o){say(tx('notFound'));return menuOnly()}
  B.flow=null;say(`${tx('lID')}: ${id}\n`+orderText(o)+(COUNTER_DB?'':'\n\n'+tx('trackNote')));
  quick([['report',tx('qReport')],['menu',tx('qMenu')]]);
}
async function showTicket(id){
  const t=await loadRec('tickets',id);
  if(!t){say(tx('notFound'));return menuOnly()}
  B.flow=null;
  let s=`${tx('lTk')}: ${id}\n${tx('lT')}: ${S['ty_'+t.k]?tx('ty_'+t.k):t.k}\n${tx('lTS')}: ${stat(t.s)}`;
  if(t.w)s+=`\n${tx('lW')}: ${S['w_'+t.w]?tx('w_'+t.w):t.w}`;
  if(t.o)s+=`\n${tx('lID')}: ${t.o}`;
  if(t.os)s+='\n'+orderText(t.os);
  s+=`\n${tx('lM')}: ${t.m}`;
  if(t.r)s+=`\n\n${tx('lR')}: ${t.r}`;
  if(t.c)s+=`\n${tx('lC')}: ${t.c}`;
  if(!COUNTER_DB)s+='\n\n'+tx('ticketNote');
  say(s);menu();
}
async function pickOrder(id){
  const o=await loadRec('orders',id);
  if(!o){say(tx('notFound2'));return quick([['noid',tx('qNoId2')],['menu',tx('qMenu')]])}
  B.ctx.o=id;B.ctx.os=o;say(orderText(o));askDesc();
}
async function submit(){
  const c=B.ctx,id=rid('TK'),body={o:c.o||'',k:c.k,w:c.w,m:c.m,s:'open'};
  if(c.os)body.os=c.os;
  const shared=await saveRec('tickets',id,body);
  B.flow=null;
  B.wa=['MINOX',`${tx('lTk')}: ${id}`,ticketText(c)].join('\n');
  say(`${tx('done')}\n${tx('lTk')}: ${id}\n${shared?tx('keep'):tx('keepLocal')}`);
  quick([['sendwa',tx('qSend')],['menu',tx('qMenu')]]);
}
function intent(text){
  const l=text.toLowerCase(), has=(...w)=>w.some(x=>l.includes(x));
  if(has('مشكل','تعويض','استرجاع','لا يعمل','ما يخدم','problem','problème','probleme','refund','compensat','remboursement','indemn'))return startReport();
  if(has('تذكرة','ticket'))return startTicket();
  if(has('تتبع','تتبّع','طلبي','طلبيتي','رقم الطلب','track','my order','order id','suivi','suivre','ma commande'))return startTrack();
  const p=P.find(x=>{const w=x.n.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ')[0];return w&&l.includes(w)});
  if(p)return priceOf(p);
  if(has('سعر','أسعار','ثمن','بشحال','price','prix','tarif','combien','cost'))return act('prices');
  say(tx('fallback'));menu();
}
async function handle(raw){
  const text=raw.trim(); if(!text)return;
  say(text,'u');$('#botQ').innerHTML='';
  if(B.flow==='desc'){
    if(text.length<5){say(tx('short'));return}
    B.ctx.m=text.slice(0,800);
    if(B.ctx.k==='comp'){B.ctx.w='comp';return review()}
    return askWant();
  }
  const m=text.toUpperCase().match(/\b(MNX|TK)-[A-Z0-9]{8}\b/), id=m&&m[0];
  if(id){
    if(id[0]==='T')return showTicket(id);
    return B.flow==='rid'?pickOrder(id):showOrder(id);
  }
  if(['order','ticket','rid'].includes(B.flow)){
    say(tx('badId'));
    return B.flow==='rid'?quick([['noid',tx('qNoId')],['menu',tx('qMenu')]]):menuOnly();
  }
  intent(text);
}
function act(k){
  if(k==='menu'){say(tx('help'));return menu()}
  if(k==='track')return startTrack();
  if(k==='report')return startReport();
  if(k==='ticket')return startTicket();
  if(k==='prices'){say(tx('askProd'));return quick(P.map((p,i)=>['p:'+i,p.n]).concat([['menu',tx('qMenu')]]))}
  if(k.startsWith('p:'))return priceOf(P[+k.slice(2)]);
  if(k.startsWith('t:')){B.ctx={k:k.slice(2)};return askRid()}
  if(k==='noid'){B.ctx.o='';B.ctx.os=null;return askDesc()}
  if(k.startsWith('w:')){B.ctx.w=k.slice(2);return review()}
  if(k==='ok')return submit();
  if(k==='cancel'){say(tx('cancelled'));return menu()}
}
function botLabels(){
  $('#botT').textContent=tx('title');$('#botI').placeholder=tx('ph');$('#botS').textContent=tx('send');$('#botFab').setAttribute('aria-label',tx('title'));
}
$('#botF').addEventListener('submit',e=>{e.preventDefault();const i=$('#botI'),v=i.value;i.value='';handle(v)});
$('#botQ').addEventListener('click',e=>{
  const b=e.target.closest('[data-q]'); if(!b)return;
  const k=b.dataset.q;
  if(k==='wa')return void window.open('https://wa.me/'+WA,'_blank','noopener');
  if(k==='sendwa')return void window.open(`https://wa.me/${WA}?text=${encodeURIComponent(B.wa)}`,'_blank','noopener');
  say(b.textContent,'u');$('#botQ').innerHTML='';act(k);
});
$('#botFab').addEventListener('click',()=>{
  const b=$('#bot'); b.hidden=!b.hidden;
  if(!b.hidden){if(!B.started){B.started=true;say(tx('hi'));menu()}$('#botI').focus()}
});
$('#botX').addEventListener('click',()=>{$('#bot').hidden=true});

// Social links (set in config.js). An icon shows only when its link is a real http(s) address.
const SOCIAL={
  instagram:{label:'Instagram',svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>'},
  facebook:{label:'Facebook',svg:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>'}
};
{
  const links=(window.MINOX_CFG&&window.MINOX_CFG.social)||{};
  const html=Object.keys(SOCIAL).filter(k=>/^https?:\/\//i.test(links[k]||'')).map(k=>`<a href="${esc(links[k])}" target="_blank" rel="noopener" aria-label="${SOCIAL[k].label}" title="${SOCIAL[k].label}">${SOCIAL[k].svg}</a>`).join('');
  $('#social').innerHTML=html; $('#socialCol').hidden=!html;
}
render();
visits();
syncCatalog();
listen();
setInterval(()=>syncCatalog(),300000);   // safety net in case a live event was missed
})();
