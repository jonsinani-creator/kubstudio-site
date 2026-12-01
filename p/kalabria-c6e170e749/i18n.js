/* Kalabria Residences: English, Albanian, Macedonian. Shared by index.html and tour.html. */
(function(){
const D={
en:{
 'lang.name':'English',
 'nav.res':'Residences','nav.place':'The place','nav.book':'Book a viewing','logo.sub':'Residences · Pristina',
 'hero.h1':'Travertine, bronze and the hills of Pristina',
 'hero.p':"Forty-five homes in two blocks above a street of shops. Pick a floor on the building to see what's free.",
 'hero.pm':'Forty-five homes in two blocks above a street of shops. Tap a floor on the building, or choose one below.',
 'time':'Time of day','t0':'Daylight','t1':'Afternoon','t2':'Golden hour','t3':'Dusk','t4':'Blue hour','t5':'Night',
 'blk.floors':'Block {b} · {n} floors',
 'res.h2':'Residences','res.lead':'One, two and three-bedroom homes, each with its own loggia. Open any one to walk through it.',
 'stat.avail':'available now','stat.from':'starting price',
 'f.any':'Any size','f.b1':'1 bedroom','f.b2':'2 bedrooms','f.b3':'3 bedrooms','f.both':'Both blocks','f.blk':'Block {b}','f.sold':'Show sold',
 'count.1':'1 home','count.n':'{n} homes','none':'No homes match. Try another size or block.',
 'place.h2':'A garden between two blocks','place.lead':'The blocks stand on one glass base of shops. Above it, a private roof terrace opens onto a landscaped courtyard, closed to cars.',
 'p1.b':'Roof terrace','p1.s':'Loungers, planters and birch trees, for residents only',
 'p2.b':'Courtyard garden','p2.s':'Lawns, sculpted seating and a play area',
 'p3.b':'Shops below','p3.s':'A covered passage of cafés and daily shops',
 'p4.b':'Underground parking','p4.s':'Lift access from the car park and private storage',
 'n1':'plot in Kalabria','n2':'of the plot kept green','n3':'homes in two blocks','n4':'floor to floor',
 'visit.h2':'Book a private viewing','visit.lead':"Tell us which home you'd like to see and how to reach you. The sales suite is open Monday to Saturday in Kalabria, Pristina.",
 'visit.note':'Demonstration site: availability and prices are illustrative; interiors and 3D plans are visualisations. Apartment areas are approximate, measured from the architectural plans.',
 'fm.name':'Full name','fm.phone':'Phone','fm.email':'Email','fm.res':'Residence','fm.send':'Request a viewing','fm.unsure':'Not sure yet',
 'fm.thanks':'Thank you, {n}.','fm.for':' for {h}','fm.done':"Your request{p} is noted. On the live site it goes straight to the sales team, who call back within a working day. This demo doesn't send anything.",
 'footer':'Kalabria Residences · interactive sales site by KUB. Studio, Pristina',
 'floor.title':'Block {b} · Level {f}','floor.avail':'{a} of 3 available','floor.down':'Floor below','floor.up':'Floor above','back.bldg':'Back to the building',
 'show.draw':'Show drawing','show.3d':'Show 3D plan','st.available':'Available','st.reserved':'Reserved','st.sold':'Sold','floor.hint':'Click a home to step inside','floor.hintm':'Tap a home to step inside',
 'tip.g':'Shops and lobby','tip.gs':'Cafés, daily shops and both residential entrances','tip.av':'{a} of 3 available · from {p}','tip.sold':'Fully sold',
 'chip.free':'{a} free','chip.sold':'sold',
 'home':'Home {id}','T1':'One-bedroom','T2':'Two-bedroom','T3':'Three-bedroom','about':'about {a} m²','blklvl':'Block {b}, level {f}','sub':'Block {b} · Level {f} · {t}',
 'back.plan':'← Floor plan','drag':'Drag to look around','sp.area':'Area','sp.beds':'Bedrooms','sp.baths':'Baths','sp.loggia':'Loggia',
 'rooms':'Rooms','walk':'Walk through · tap a number on the plan','layout3d':'3D layout','ask':'Ask about this home',
 'tour':'360° tour','tour.sub':'Step inside every room','vr':'VR ready','tour.open':'Open the 360° tour',
 'm.plan':'Plan','m.ask':'Ask','m.building':'Building','m.homes':'Homes','m.visit':'Visit',
 'r.living':'Living room','r.main':'Main bedroom','r.second':'Second bedroom','r.third':'Third bedroom','r.livdin':'Living and dining','r.kitchen':'Kitchen','r.bed':'Bedroom','r.bath':'Bathroom','r.balcony':'Balcony','r.kitdin':'Kitchen and dining','r.loggia':'Loggia','r.hall':'Hall',
 'tr.back':'← Back','tr.title':'Two-bedroom · 88 m²','tr.sub':'Kalabria Residences · Block A · 360° tour','tr.vr':'Enter VR','tr.vrnote':"VR headset? Open this page in the Meta Quest browser.",
 'tr.help':'Drag to look around. Click a circle to walk into the next room, or pick a room below.','tr.helpm':'Drag to look around. Tap a circle to walk into the next room, or pick a room below.','tr.load':'Loading the apartment…'
},
sq:{
 'lang.name':'Shqip',
 'nav.res':'Banesat','nav.place':'Vendi','nav.book':'Rezervo një vizitë','logo.sub':'Rezidenca · Prishtinë',
 'hero.h1':'Travertin, bronz dhe kodrat e Prishtinës',
 'hero.p':'Dyzet e pesë banesa në dy blloqe mbi një rrugë me dyqane. Zgjidhni një kat në ndërtesë për të parë çfarë është e lirë.',
 'hero.pm':'Dyzet e pesë banesa në dy blloqe mbi një rrugë me dyqane. Prekni një kat në ndërtesë ose zgjidhni një më poshtë.',
 'time':'Koha e ditës','t0':'Ditë','t1':'Pasdite','t2':'Ora e artë','t3':'Muzg','t4':'Ora blu','t5':'Natë',
 'blk.floors':'Blloku {b} · {n} kate',
 'res.h2':'Banesat','res.lead':'Banesa me një, dy dhe tre dhoma gjumi, secila me lozhën e vet. Hapni cilëndo për ta vizituar.',
 'stat.avail':'të lira tani','stat.from':'çmimi fillestar',
 'f.any':'Çdo madhësi','f.b1':'1 dhomë gjumi','f.b2':'2 dhoma gjumi','f.b3':'3 dhoma gjumi','f.both':'Të dy blloqet','f.blk':'Blloku {b}','f.sold':'Shfaq të shiturat',
 'count.1':'1 banesë','count.n':'{n} banesa','none':'Asnjë banesë nuk përputhet. Provoni një madhësi ose bllok tjetër.',
 'place.h2':'Një kopsht mes dy blloqeve','place.lead':'Blloqet qëndrojnë mbi një bazë xhami me dyqane. Mbi të, një tarracë private në kulm hapet drejt një oborri të gjelbëruar, pa makina.',
 'p1.b':'Tarraca në kulm','p1.s':'Shezllone, vazo me bimë dhe mështekna, vetëm për banorët',
 'p2.b':'Kopshti i oborrit','p2.s':'Lëndina, ulëse skulpturore dhe kënd lojërash',
 'p3.b':'Dyqanet poshtë','p3.s':'Një kalim i mbuluar me kafene dhe dyqane ditore',
 'p4.b':'Parkim nëntokësor','p4.s':'Qasje me ashensor nga garazhi dhe depo private',
 'n1':'parcelë në Kalabria','n2':'e parcelës mbetet e gjelbër','n3':'banesa në dy blloqe','n4':'lartësia kat më kat',
 'visit.h2':'Rezervoni një vizitë private','visit.lead':"Na tregoni cilën banesë dëshironi të shihni dhe si t'ju kontaktojmë. Zyra e shitjes është e hapur nga e hëna deri të shtunën në Kalabria, Prishtinë.",
 'visit.note':'Faqe demonstruese: disponueshmëria dhe çmimet janë ilustruese; interiorët dhe planet 3D janë vizualizime. Sipërfaqet e banesave janë të përafërta, të matura nga planet arkitektonike.',
 'fm.name':'Emri i plotë','fm.phone':'Telefoni','fm.email':'Email','fm.res':'Banesa','fm.send':'Kërko vizitë','fm.unsure':'Ende nuk e di',
 'fm.thanks':'Faleminderit, {n}.','fm.for':' për {h}','fm.done':'Kërkesa juaj{p} u regjistrua. Në faqen reale ajo shkon direkt te ekipi i shitjes, i cili ju thërret brenda një dite pune. Ky demo nuk dërgon asgjë.',
 'footer':'Kalabria Residences · faqe interaktive shitjeje nga KUB. Studio, Prishtinë',
 'floor.title':'Blloku {b} · Kati {f}','floor.avail':'{a} nga 3 të lira','floor.down':'Kati poshtë','floor.up':'Kati sipër','back.bldg':'Kthehu te ndërtesa',
 'show.draw':'Shfaq vizatimin','show.3d':'Shfaq planin 3D','st.available':'E lirë','st.reserved':'E rezervuar','st.sold':'E shitur','floor.hint':'Klikoni një banesë për të hyrë','floor.hintm':'Prekni një banesë për të hyrë',
 'tip.g':'Dyqanet dhe holli','tip.gs':'Kafene, dyqane ditore dhe të dyja hyrjet e banimit','tip.av':'{a} nga 3 të lira · nga {p}','tip.sold':'Plotësisht e shitur',
 'chip.free':'{a} të lira','chip.sold':'shitur',
 'home':'Banesa {id}','T1':'Me një dhomë gjumi','T2':'Me dy dhoma gjumi','T3':'Me tre dhoma gjumi','about':'rreth {a} m²','blklvl':'Blloku {b}, kati {f}','sub':'Blloku {b} · Kati {f} · {t}',
 'back.plan':'← Plani i katit','drag':'Tërhiqni për të parë përreth','sp.area':'Sipërfaqja','sp.beds':'Dhoma gjumi','sp.baths':'Banjo','sp.loggia':'Lozha',
 'rooms':'Dhomat','walk':'Ecni brenda · prekni një numër në plan','layout3d':'Plani 3D','ask':'Pyetni për këtë banesë',
 'tour':'Tur 360°','tour.sub':'Hyni në çdo dhomë','vr':'Gati për VR','tour.open':'Hapni turin 360°',
 'm.plan':'Plani','m.ask':'Pyet','m.building':'Ndërtesa','m.homes':'Banesat','m.visit':'Vizita',
 'r.living':'Dhoma e ndenjes','r.main':'Dhoma kryesore e gjumit','r.second':'Dhoma e dytë e gjumit','r.third':'Dhoma e tretë e gjumit','r.livdin':'Ndenja dhe ngrënia','r.kitchen':'Kuzhina','r.bed':'Dhoma e gjumit','r.bath':'Banjo','r.balcony':'Ballkoni','r.kitdin':'Kuzhina dhe ngrënia','r.loggia':'Lozha','r.hall':'Korridori',
 'tr.back':'← Kthehu','tr.title':'Me dy dhoma gjumi · 88 m²','tr.sub':'Kalabria Residences · Blloku A · tur 360°','tr.vr':'Hyr në VR','tr.vrnote':'Keni syze VR? Hapeni këtë faqe në shfletuesin e Meta Quest.',
 'tr.help':'Tërhiqni për të parë përreth. Klikoni një rreth për të kaluar në dhomën tjetër, ose zgjidhni një dhomë më poshtë.','tr.helpm':'Tërhiqni për të parë përreth. Prekni një rreth për të kaluar në dhomën tjetër, ose zgjidhni një dhomë më poshtë.','tr.load':'Po ngarkohet banesa…'
},
mk:{
 'lang.name':'Македонски',
 'nav.res':'Станови','nav.place':'Локацијата','nav.book':'Закажи разгледување','logo.sub':'Резиденции · Приштина',
 'hero.h1':'Травертин, бронза и ридовите на Приштина',
 'hero.p':'Четириесет и пет станови во два блока над улица со продавници. Изберете кат на зградата за да видите што е слободно.',
 'hero.pm':'Четириесет и пет станови во два блока над улица со продавници. Допрете кат на зградата или изберете подолу.',
 'time':'Време од денот','t0':'Ден','t1':'Попладне','t2':'Златен час','t3':'Самрак','t4':'Син час','t5':'Ноќ',
 'blk.floors':'Блок {b} · {n} ката',
 'res.h2':'Станови','res.lead':'Станови со една, две и три спални, секој со своја лоѓија. Отворете кој било за да го разгледате.',
 'stat.avail':'слободни сега','stat.from':'почетна цена',
 'f.any':'Секоја големина','f.b1':'1 спална','f.b2':'2 спални','f.b3':'3 спални','f.both':'Двата блока','f.blk':'Блок {b}','f.sold':'Прикажи продадени',
 'count.1':'1 стан','count.n':'{n} станови','none':'Нема станови што одговараат. Пробајте друга големина или блок.',
 'place.h2':'Градина меѓу два блока','place.lead':'Блоковите стојат на заедничка стаклена основа со продавници. Над неа, приватна тераса на покривот се отвора кон уреден внатрешен двор, без автомобили.',
 'p1.b':'Тераса на покривот','p1.s':'Лежалки, саксии и брези, само за станарите',
 'p2.b':'Градина во дворот','p2.s':'Тревници, скулптурални клупи и детско катче',
 'p3.b':'Продавници долу','p3.s':'Покриен премин со кафулиња и продавници',
 'p4.b':'Подземен паркинг','p4.s':'Пристап со лифт од гаражата и приватни остави',
 'n1':'парцела во Калабрија','n2':'од парцелата останува зеленило','n3':'станови во два блока','n4':'висина од кат до кат',
 'visit.h2':'Закажете приватно разгледување','visit.lead':'Кажете ни кој стан сакате да го видите и како да ве контактираме. Продажната канцеларија работи од понеделник до сабота во Калабрија, Приштина.',
 'visit.note':'Демонстративна страница: достапноста и цените се илустративни; ентериерите и 3D плановите се визуелизации. Површините на становите се приближни, измерени од архитектонските планови.',
 'fm.name':'Име и презиме','fm.phone':'Телефон','fm.email':'Е-пошта','fm.res':'Стан','fm.send':'Побарај разгледување','fm.unsure':'Сè уште не знам',
 'fm.thanks':'Ви благодариме, {n}.','fm.for':' за {h}','fm.done':'Вашето барање{p} е забележано. На вистинската страница тоа оди директно до продажниот тим, кој ве повикува во рок од еден работен ден. Оваа демо верзија не испраќа ништо.',
 'footer':'Kalabria Residences · интерактивна продажна страница од KUB. Studio, Приштина',
 'floor.title':'Блок {b} · Кат {f}','floor.avail':'{a} од 3 слободни','floor.down':'Кат подолу','floor.up':'Кат погоре','back.bldg':'Назад кон зградата',
 'show.draw':'Прикажи цртеж','show.3d':'Прикажи 3D план','st.available':'Слободен','st.reserved':'Резервиран','st.sold':'Продаден','floor.hint':'Кликнете на стан за да влезете','floor.hintm':'Допрете стан за да влезете',
 'tip.g':'Продавници и лоби','tip.gs':'Кафулиња, продавници и двата влеза за станарите','tip.av':'{a} од 3 слободни · од {p}','tip.sold':'Целосно продаден',
 'chip.free':'{a} слоб.','chip.sold':'продаден',
 'home':'Стан {id}','T1':'Со една спална','T2':'Со две спални','T3':'Со три спални','about':'околу {a} m²','blklvl':'Блок {b}, кат {f}','sub':'Блок {b} · Кат {f} · {t}',
 'back.plan':'← План на катот','drag':'Влечете за да разгледате','sp.area':'Површина','sp.beds':'Спални','sp.baths':'Бањи','sp.loggia':'Лоѓија',
 'rooms':'Простории','walk':'Прошетка · допрете број на планот','layout3d':'3D распоред','ask':'Прашајте за овој стан',
 'tour':'360° тура','tour.sub':'Влезете во секоја просторија','vr':'Подготвено за VR','tour.open':'Отворете ја 360° турата',
 'm.plan':'План','m.ask':'Прашај','m.building':'Зграда','m.homes':'Станови','m.visit':'Посета',
 'r.living':'Дневна соба','r.main':'Главна спална','r.second':'Втора спална','r.third':'Трета спална','r.livdin':'Дневна и трпезарија','r.kitchen':'Кујна','r.bed':'Спална','r.bath':'Бања','r.balcony':'Балкон','r.kitdin':'Кујна и трпезарија','r.loggia':'Лоѓија','r.hall':'Ходник',
 'tr.back':'← Назад','tr.title':'Со две спални · 88 m²','tr.sub':'Kalabria Residences · Блок A · 360° тура','tr.vr':'Влез во VR','tr.vrnote':'Имате VR очила? Отворете ја страницата во прелистувачот на Meta Quest.',
 'tr.help':'Влечете за да разгледате. Кликнете на круг за да преминете во следната просторија или изберете просторија подолу.','tr.helpm':'Влечете за да разгледате. Допрете круг за да преминете во следната просторија или изберете просторија подолу.','tr.load':'Се вчитува станот…'
}};
const LANGS=['en','sq','mk'];
function pick(){let l=null;try{l=new URLSearchParams(location.search).get('lang')}catch(e){}
 if(!LANGS.includes(l)){try{l=localStorage.getItem('kal_lang')}catch(e){}}
 if(!LANGS.includes(l)){const n=(navigator.language||'').slice(0,2);l=n==='sq'?'sq':n==='mk'?'mk':'en'}
 return l}
const L=pick();try{localStorage.setItem('kal_lang',L)}catch(e){}
function t(k,v){let s=(D[L]&&D[L][k])??D.en[k]??k;if(v)for(const[a,b]of Object.entries(v))s=s.split('{'+a+'}').join(b);return s}
function apply(root){(root||document).querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 (root||document).querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.documentElement.lang=L}
function set(l){if(!LANGS.includes(l)||l===L)return;try{localStorage.setItem('kal_lang',l)}catch(e){}
 const u=new URL(location.href);u.searchParams.set('lang',l);location.href=u.toString()}
function switcher(){const w=document.createElement('div');w.className='langs';w.setAttribute('role','group');w.setAttribute('aria-label','Language');
 for(const l of LANGS){const b=document.createElement('button');b.type='button';b.textContent=l.toUpperCase();b.title=D[l]['lang.name'];b.setAttribute('aria-pressed',l===L);if(l===L)b.className='on';b.onclick=()=>set(l);w.appendChild(b)}return w}
window.I18N={t,apply,set,switcher,lang:L,withLang:h=>{const [p,hash]=h.split('#');return p+(p.includes('?')?'&':'?')+'lang='+L+(hash?'#'+hash:'')}};
})();
