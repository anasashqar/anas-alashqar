import { render } from 'preact';
import { useState } from 'preact/hooks';
import { TatreezStar } from './components/Motifs';
import { DonateDialog, ShareDialog, Lightbox, type LightboxState } from './components/Shared';
import { SITE, ARCHIVE_POSTS } from './data/profile';
import { SETTINGS } from './data/settings';
import { CAMPAIGN } from './data/campaign';
import { budget } from './data/budget';
import './styles/main.css';
import './styles/notebook.css';

const query = new URLSearchParams(location.search);
const en = query.get('lang') === 'en';
const t = (ar: string, english: string) => en ? english : ar;
const lang = en ? '?lang=en' : '';
const home = '/' + lang;
const support = '/support' + lang;
const link = (id:string, label?:string) => {
  const links = ARCHIVE_POSTS.find(p=>p.id===id)?.links;
  return (links?.find(l=>l.label===label) || links?.[0])?.url;
};
const wa = (message:string) => SITE.contact.whatsappUrl+'?text='+encodeURIComponent(message);
const teaching='/media/support/students/coach-sim.webp';
const navHome = [['#work','مشاريعي','Projects'],['#mentoring','التدريب','Teaching'],['#about','عنّي','About'],['#contact','تواصل معي','Contact']];
const navSupport = [['#proof','تجاربنا','Our work'],['#give','طرق الدعم','Ways to help'],['#budget','الاحتياجات','Budget']];
function Arrow({out=false}:{out?:boolean}) {
 return <svg class="nb-arrow" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={out?'M19 19 5 5m0 12V5h12':'M21 12H3m8 8-8-8 8-8'}/></svg>
}
function Header({campaign}:{campaign:boolean}){
 const [open,toggle]=useState(false);
 const url=new URL(location.href);
 if(en) url.searchParams.delete('lang'); else url.searchParams.set('lang','en');
 return <header class="nb-head"><div class="nb-width nb-row">
 <a href={home} class="nb-brand"><TatreezStar size={38}/>{t('أنس الأشقر','Anas Alashqar')}</a>
 <nav id="nb-nav" class={open?'expanded':''}>{(campaign?navSupport:navHome).map(([href,ar,english])=><a key={href} onClick={()=>toggle(false)} href={href}>{t(ar,english)}</a>)}</nav>
 <div class="nb-tools"><a href={url.href} lang={en?'ar':'en'}>{t('EN','عربي')}</a>
 <a class="nb-head-link" href={campaign?home:support}>{campaign?t('عن أنس','About Anas'):t('ادعم نبراس','Support Nibras')}<Arrow/></a>
 <button type="button" class="nb-menu" aria-expanded={open} aria-controls="nb-nav" aria-label={t('القائمة','Menu')} onClick={()=>toggle(!open)}>{open?'×':'☰'}</button></div>
 </div></header>
}
const work=[
 {id:'cedare-2026',photo:'gal-cedare-hall',name:t('نقاء','Naqaa'),label:t('جائزة سيداري للابتكار البيئي','CEDARE Environmental Innovation Award'),
 text:t('كيف بتقدر شاحنة جمع النفايات توصل للأحياء مع الطرق المسكّرة وقلّة الوقود؟ صمّمت «نقاء» لمساعدة البلديات في غزة على اختيار مسارات أقصر. فاز المشروع بالمركز الأول عربيًا.','I designed Naqaa to help municipalities in Gaza plan shorter waste collection routes around blocked roads and fuel shortages. It took first place in the Arab region.'),source:t('خبر جامعة الأزهر','University announcement')},
 {id:'watersync-intl-2026',photo:'gal-watersync-cover',name:t('ماء عادل','WaterSync'),label:t('المركز الثاني دوليًا','Second place internationally'),
 text:t('اشتغلنا على خريطة تساعد المؤسسات تشوف وين الاحتياج للمياه أكبر ووين في تداخل بالتوزيع. بدأت الفكرة في هاكاثون، وبعده طوّرنا نموذجًا أوليًا لمسابقة إعمار غزة.','Our team built a map to help relief groups identify gaps and overlaps in water distribution. We took it from a hackathon idea to a prototype for Gaza’s reconstruction competition.'),source:t('صفحة الفائزين','Competition results')},
 {id:'tfp-2026',photo:'gal-tfp-device',name:t('إنذار مبكّر','Early warning'),label:t('المركز الثالث في هاكاثون غزة','Third place at the Gaza Hackathon'),
 text:t('أشرفت على فريق سجى وسنا في تطوير نموذج يرصد الميل والاهتزاز في المباني المتضررة. وصلنا الحساسات بصفحة ويب عشان نتابع تغيّر القراءات أثناء التجربة.','I mentored Saja and Sana as they prototyped a tilt and vibration monitor for damaged buildings. We connected the sensors to a web page to track changes during testing.'),source:t('عن تجربة الفريق','Team story')}
];
function Intro({campaign}:{campaign:boolean}){
 return <section class="nb-width nb-intro">
 <div class="nb-copy">
 <div class="nb-kicker"><svg width="18" height="21" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 22Q2 13 2 9a8 8 0 1 1 16 0q0 4-8 13Z"/><circle cx="10" cy="9" r="2.8"/></svg>{campaign?t('فريق نبراس، غزة','Team Nibras, Gaza'):t('غزة، فلسطين','Gaza, Palestine')}</div>
 {campaign?<><h1>{t('من شاشة اللابتوب','From a simulation')}<br/><em>{t('لأول عربة بإيدينا','to our first robot')}</em></h1>
 <p>{t('على الشاشة، قدرنا نخلّي السيارة توقف عند ممرّ المشاة. هسّا بدنا نركّب عربة حقيقية ونجرّب الكود على محرّك وحسّاس. ساعدنا نوفّر القطع لثلاثة طلاب في الصف الثامن.','We programmed a simulated car to stop at a crossing. Help three eighth graders in Gaza test the same code with real motors and sensors.')}</p>
 <div class="nb-actions"><a class="nb-button" href="#give">{t('كيف بقدر أساعد؟','Ways to help')}<Arrow/></a><a class="nb-link" href="#budget">{t('شو بنحتاج؟','See our needs')}</a></div></>:<>
 <h1>{t('أهلًا، أنا','Hi, I’m')}<br/><em>{t('أنس الأشقر','Anas Alashqar')}</em></h1>
 <p>{t('بدرس هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. بحب أركّب الدوائر وأكتب الكود، ومن أيام المدرسة وأنا بشارك اللي بتعلّمه مع طلاب أصغر منّي.','I study Computer Systems Engineering at Al-Azhar University in Gaza. I build circuits, write software and teach younger students what I learn along the way.')}</p>
 <div class="nb-actions"><a class="nb-button" href="#work">{t('شوف مشاريعي','See my projects')}<Arrow/></a><a class="nb-link" href="#contact">{t('تواصل معي','Get in touch')}</a></div></>}
 </div>
 <div class="nb-photo"><figure><img fetchpriority="high" src={teaching} width="1080" height="850" alt={t('أنس يشرح برمجة السيارة على شاشة اللابتوب','Anas teaching with a car simulation on a laptop')}/><figcaption>{t('من تدريب فريق نبراس في غزة','Coaching Team Nibras in Gaza')}<span>2026</span></figcaption></figure><div class="nb-thread" aria-hidden="true">{[1,2,3].map(n=><TatreezStar key={n} size={28}/>)}</div></div>
 </section>
}
function Portfolio(){
 return <>
 <section id="work" class="nb-band"><div class="nb-width">
 <h2>{t('مشاريع شاركت فيها','Selected projects')}</h2>
 <div class="nb-work">{work.map(w=><article key={w.id}>
 <img src={'/media/'+w.photo+'.webp'} alt={w.name} loading="lazy"/>
 <small>{w.label}</small><h3>{w.name}</h3><p>{w.text}</p>
 <a class="nb-source" target="_blank" rel="noopener noreferrer" href={link(w.id)}>{w.source} <Arrow out/></a></article>)}</div></div></section>
 <section id="mentoring" class="nb-width nb-duo">
 <figure><img loading="lazy" src="/media/support/sim.webp" alt={t('محاكاة سيارة عند ممرّ المشاة','Simulated pedestrian crossing')}/></figure>
 <div><div class="nb-kicker">{t('التدريب','Teaching')}</div>
 <h2>{t('من تجربتي مع سنا لفريق نبراس','Learning with my sister')}</h2>
 <p>{t('وأنا لسه في المدرسة، تابعت مع أختي سنا مشروعها لفرز النفايات بالذكاء الاصطناعي. حصل فريقها على المركز الثاني عالميًا في مسابقة Codeavour.','While I was still at school, I helped my sister Sana train an AI model to sort waste. Her team took second place worldwide in Codeavour.')} <a class="nb-link" href={link('codeavour-2022','خبر بلدية غزة')} target="_blank" rel="noreferrer">{t('خبر بلدية غزة','Read the story')}</a></p>
 <p>{t('اليوم بدرّب ٣ طلاب من الصف الثامن في مدرسة أوائل وقادة. بنتناوب على لابتوب واحد، وكل واحد فينا بجرّب وبشرح للباقي شو عمل. تأهّل فريقنا نبراس للمشاركة في تحدّي علوم المستقبل على مستوى الوطن العربي.','Today I coach three eighth graders at Awael wa Qada School. We share a laptop and take turns explaining what we tried. Our team, Nibras, qualified for the regional Future Science Challenge.')}</p>
 <a class="nb-button" href={support}>{t('تعرّف على فريق نبراس','Meet Team Nibras')}<Arrow/></a></div></section>
 <section id="about" class="nb-width nb-bio"><img width="150" height="150" loading="lazy" src="/media/anas-portrait.webp" alt={t('أنس الأشقر','Anas Alashqar')}/><div>
 <h2>{t('شوي عنّي','A little about me')}</h2>
 <p>{t('أنا أنس يوسف الأشقر، من غزة. في المدرسة كنت أشارك في مسابقات الرياضيات والروبوت. خلّصت التوجيهي العلمي بمعدل 97.9٪، ومن المحطات الغالية عليّ مشاركتي في سرد القرآن الكريم ضمن «صفوة الحفاظ ٢».','My name is Anas Yousef Alashqar. I grew up in Gaza taking part in math and robotics competitions. I graduated from the science track with 97.9%. A particularly meaningful experience for me was reciting the Quran from memory at Safwat Al-Huffaz 2.')}</p>
 </div></section></>
}
function Budget(){
 return <section class="nb-band" id="budget"><div class="nb-width nb-budget">
 <div><div class="nb-kicker">{t('أولويتنا','First priority')}</div><h2>{t('نجهّز عربة واحدة للتدريب','One rover to start')}</h2>
 <p>{t('بنقدر نبدأ بمتحكّم، حسّاس، هيكل بعجلات ومحركات، ودائرة تشغيل مع مصدر طاقة مناسب. إذا عندك قطعة مستعملة بحالة منيحة، ابعتلي نوعها أو صورتها قبل ما تشتري أو تبعت أي إشي.','Our first build needs a controller, sensor, chassis, motors, wheels, driver and suitable power supply. A used part in good condition can help. Send me a photo or model number before buying or shipping anything.')}</p>
 <a class="nb-source" href={wa(t('السلام عليكم أنس، عندي قطعة ممكن تفيد فريق نبراس، ممكن نتأكد إنها بتناسبكم؟','Hi Anas, I have a part for Nibras. Can we check compatibility?'))}>{t('اعرض قطعة عبر واتساب','Offer a part via WhatsApp')} <Arrow out/></a></div>
 <div class="nb-cost">
 <h3>{t('ميزانية التدريب والمشروع','Estimated budget')}</h3>
 <p>{t('هاي تقديراتنا للخطة الكاملة حتى مارس 2027 حسب الأسعار اللي لقيناها في غزة. بنقدر نبدأ بجزء من القطع.','Our estimates cover the full plan through March 2027, based on local prices in Gaza. We can start with just some of the parts.')}</p>
 {budget.map((b,i)=>b.k==='table' && b.total?<div key={i}>{[...b.rows,b.total].map(([title,value])=><div class="nb-sum" key={title[1]}><span>{t(...title)}</span><bdi dir="ltr">{t(...value)}</bdi></div>)}</div>:
 <details key={i}><summary>{b.k==='parts'?t(...b.h):t(...b.head[0])}</summary>
 {b.k==='parts'?<><table><thead><tr><th>{t('القطعة','Item')}</th><th>{t('العدد','Qty')}</th><th>{t('الإجمالي بالشيكل','Total ILS')}</th></tr></thead>
 <tbody>{b.rows.map(r=><tr key={r.n[1]}><td>{t(...r.n)}</td><td>{r.q}</td><td>{r.ils*r.q}</td></tr>)}</tbody></table></>:b.rows.map(([label,value])=><div class="nb-sum" key={label[1]}><span>{t(...label)}</span><bdi dir="ltr">{t(...value)}</bdi></div>)}</details>)}
 {SETTINGS.raised>0&&<p>{t('المبلغ المجموع','Raised')} <bdi dir="ltr">${SETTINGS.raised} / ${CAMPAIGN.goal}</bdi></p>}
 </div></div></section>
}
function Campaign(){
 const [dialog,set]=useState(query.has('donate')?'donate':'');
 const [zoom,show]=useState<LightboxState|null>(null);
 const samples=[
 {src:'/media/support/sim.webp',title:t('محاكاة ممرّ المشاة','Simulating a crosswalk')},
 {src:'/media/support/c-motor.webp',title:t('التحكّم بالمحرّك','Motor control')},
 {src:'/media/support/ai-classifier.webp',title:t('تدريب النموذج على الصور','Training an image classifier')}];
 const ask=wa(t('السلام عليكم أنس، بقدر أوصلك بحد ممكن يساعد في تجهيز عربة نبراس. شو القطع اللي لسه محتاجينها؟','Hi Anas, I can introduce you to someone who may help Nibras. Which parts are still needed?'));
 return <>
 <section class="nb-band" id="proof"><div class="nb-width">
 <div class="nb-story"><div><div class="nb-kicker">{t('تحدّي علوم المستقبل','Future Science Challenge')}</div>
 <h2>{t('شو عملنا بلابتوب واحد؟','What we did with one laptop')}</h2></div>
 <div><p>{t('أنا أنس الأشقر، طالب هندسة في جامعة الأزهر بغزة. بدرّب ٣ طلاب من مدرسة أوائل وقادة بشكل تطوعي. خلال ١٨ ساعة تدريب جرّبنا توصيل الدوائر على المحاكي، ودرّبنا نموذج يميّز إشارات المرور، وبرمجنا سيارة تتوقف لما يمرّ قدامها شخص.','I’m Anas, an engineering student at Al-Azhar University in Gaza. I volunteer as a coach for three students at Awael wa Qada School. In 18 hours of training we simulated circuits, trained an image classifier on road signs and programmed a car to stop for pedestrians.')}</p>
 <p>{t('تأهّلنا للمشاركة على مستوى الوطن العربي، وآخر موعد لتسليم المشروع ١٧ مارس ٢٠٢٧. عشان نكمل لازم نبني نموذج عملي. لما تدمّر بيتنا فقدت العدّة اللي كنت بجمّعها من أيام المدرسة، وحتى اللابتوب اللي بنشتغل عليه مستعيره.','We qualified for the regional competition and need a working prototype by 17 March 2027. When our home was destroyed, I lost the tools I had collected since school. Even the laptop we use is borrowed.')}</p>
 <a class="nb-source" href="https://hamdanfsc.com/" target="_blank" rel="noreferrer">{t('موقع المسابقة','Visit the competition website')}<Arrow out/></a></div></div>
 <div class="nb-samples">{samples.map((s,index)=><button key={s.src} type="button" onClick={()=>show({items:samples,index})}><img src={s.src} loading="lazy" alt=""/><span>{s.title} <b aria-hidden="true">＋</b></span></button>)}</div>
 </div></section>
 <section id="give" class="nb-width nb-give">
 <h2>{t('كيف ممكن تساعدنا؟','How you can help')}</h2><div class="nb-options">
 <div><h3>{t('عندك قطعة؟','Have a spare part?')}</h3><p>{t('شوف قائمة القطع واحكيلنا شو متوفّر عندك، حتى لو قطعة واحدة.','Check the list and let us know what you have, even if it’s a single part.')}</p><a class="nb-button" href="#budget">{t('شوف القائمة','See the list')}<Arrow/></a></div>
 <div><h3>{t('حابب تساهم بالمصاريف؟','Help cover costs')}</h3><p>{t('اختار المبلغ واحكي معي على واتساب. بوضّحلك طريقة التحويل واسم المستلم قبل أي دفعة.','Choose an amount to discuss on WhatsApp. I’ll explain the transfer method and recipient before any payment.')}</p><button class="nb-button" onClick={()=>set('donate')}>{t('اختار مساهمتك','Choose an amount')}<Arrow/></button></div>
 <div><h3>{t('بتعرف حد بقدر يساعد؟','Know someone?')}</h3><p>{t('إذا بتعرف محل إلكترونيات أو مدرّب عنده أدوات زيادة، شاركه الصفحة أو وصّلنا ببعض.','Pass this page to an electronics shop or a coach with spare tools, or introduce us.')}</p><div class="nb-actions"><button class="nb-button" onClick={()=>set('share')}>{t('شارك الصفحة','Share')}<Arrow/></button><a class="nb-link" href={ask}>{t('وصّلنا','Introduce us')}</a></div></div>
 </div></section>
 <Budget/>
 {dialog==='donate'&&<DonateDialog en={en} remind onClose={()=>set('')}/>}
 {dialog==='share'&&<ShareDialog en={en} url={SETTINGS.pageUrl+lang} heading={t('فريق نبراس','Team Nibras')} text={t('ساعد فريق نبراس في غزة يركّب أول عربة روبوت للتدريب','Help Team Nibras in Gaza build a first robot rover')} card={{image:teaching,name:t('فريق نبراس','Team Nibras'),sub:t('ثلاثة طلاب ومدرّبهم في غزة','Three students and their coach in Gaza')}} onClose={()=>set('')}/>}
 {zoom&&<Lightbox en={en} state={zoom} onChange={show}/>}</>
}
function Contact(){
 const c=SITE.contact;
 return <footer id="contact" class="nb-contact"><div class="nb-width"><div><TatreezStar size={42}/><h2>{t('تواصل معي','Get in touch')}</h2>
 <a dir="ltr" href={'mailto:'+c.email}>{c.email}</a></div><div class="nb-social">
 {[[c.whatsappUrl,t('واتساب','WhatsApp')],[c.linkedinUrl,'LinkedIn'],[c.githubUrl,'GitHub']].map(([href,label])=><a href={href} key={href} target="_blank" rel="noreferrer">{label} <Arrow out/></a>)}</div></div></footer>
}
export function mount(campaign:boolean){
 document.documentElement.dir=en?'ltr':'rtl';
 document.documentElement.lang=en?'en':'ar';
 if(en) document.title=campaign?'Team Nibras | Support robotics training in Gaza':'Anas Alashqar | Gaza, Palestine';
 render(<div class={'notebook'+(campaign?' nb-campaign':'')}><Header campaign={campaign}/><main><Intro campaign={campaign}/>{campaign?<Campaign/>:<Portfolio/>}</main><Contact/></div>,document.getElementById('app')!);
 const anchors: Record<string,string> = {desk:'proof',start:'proof',build:'budget',who:'contact'};
 const hash = location.hash.slice(1);
 if(hash) requestAnimationFrame(()=>document.getElementById(campaign ? anchors[hash] || hash : hash)?.scrollIntoView());
}
