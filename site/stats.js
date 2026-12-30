// VATRA — statistici pe aplicație, calculate în pagină din fișierele de date publicate. Apache-2.0 — Alexio.
(() => {
  const KEYS = ['title', 'app', 'items', 'countries', 'counties', 'updated', 'auto', 'reports', 'total', 'apps', 'note'];
  const RAW = {
    ro: 'Statistici|Aplicație|Elemente|Țări|Județe|Actualizat|Actualizare automată la|Raportări|Elemente în total|Aplicații|Cifrele se citesc direct din datele publicate. Intervalele sunt cele programate; serverele pot întârzia.',
    en: 'Statistics|App|Items|Countries|Counties|Updated|Automatic update every|Reports|Items in total|Apps|Figures are read directly from the published data. Intervals are the scheduled ones; servers may run late.',
    fr: 'Statistiques|Application|Éléments|Pays|Départements|Mis à jour|Mise à jour automatique toutes les|Signalements|Éléments au total|Applications|Les chiffres viennent des données publiées. Les intervalles sont ceux prévus ; les serveurs peuvent avoir du retard.',
    it: 'Statistiche|App|Elementi|Paesi|Distretti|Aggiornato|Aggiornamento automatico ogni|Segnalazioni|Elementi in totale|App|I dati sono letti dai file pubblicati. Gli intervalli sono quelli programmati; i server possono ritardare.',
    es: 'Estadísticas|Aplicación|Elementos|Países|Provincias|Actualizado|Actualización automática cada|Avisos|Elementos en total|Aplicaciones|Las cifras se leen de los datos publicados. Los intervalos son los programados; los servidores pueden retrasarse.',
    pt: 'Estatísticas|Aplicação|Elementos|Países|Distritos|Atualizado|Atualização automática a cada|Alertas|Elementos no total|Aplicações|Os números vêm dos dados publicados. Os intervalos são os programados; os servidores podem atrasar-se.',
    de: 'Statistiken|App|Einträge|Länder|Kreise|Aktualisiert|Automatische Aktualisierung alle|Meldungen|Einträge insgesamt|Apps|Die Zahlen stammen direkt aus den veröffentlichten Daten. Die Intervalle sind geplant; Server können sich verspäten.',
    hu: 'Statisztika|Alkalmazás|Elemek|Országok|Megyék|Frissítve|Automatikus frissítés ennyi időnként|Bejelentések|Összes elem|Alkalmazások|A számok a közzétett adatokból származnak. Az időközök ütemezettek; a kiszolgálók késhetnek.',
    uk: 'Статистика|Застосунок|Елементи|Країни|Повіти|Оновлено|Автоматичне оновлення кожні|Повідомлення|Усього елементів|Застосунки|Цифри зчитуються з опублікованих даних. Інтервали заплановані; сервери можуть запізнюватися.',
    ru: 'Статистика|Приложение|Объекты|Страны|Уезды|Обновлено|Автообновление каждые|Сообщения|Всего объектов|Приложения|Цифры берутся из опубликованных данных. Интервалы плановые; серверы могут запаздывать.',
    bg: 'Статистика|Приложение|Обекти|Държави|Окръзи|Обновено|Автоматично обновяване на всеки|Сигнали|Общо обекти|Приложения|Числата се четат от публикуваните данни. Интервалите са планирани; сървърите може да закъсняват.',
    sr: 'Статистика|Апликација|Ставке|Државе|Окрузи|Ажурирано|Аутоматско ажурирање на сваких|Пријаве|Укупно ставки|Апликације|Бројке се читају из објављених података. Интервали су планирани; сервери могу каснити.',
    mk: 'Статистика|Апликација|Ставки|Држави|Окрузи|Ажурирано|Автоматско ажурирање на секои|Пријави|Вкупно ставки|Апликации|Бројките се читаат од објавените податоци. Интервалите се планирани; серверите може да доцнат.',
    pl: 'Statystyki|Aplikacja|Elementy|Kraje|Okręgi|Zaktualizowano|Automatyczna aktualizacja co|Zgłoszenia|Elementy łącznie|Aplikacje|Liczby pochodzą z opublikowanych danych. Odstępy są planowane; serwery mogą się spóźniać.',
    cs: 'Statistiky|Aplikace|Položky|Země|Župy|Aktualizováno|Automatická aktualizace každých|Hlášení|Položek celkem|Aplikace|Čísla se čtou přímo ze zveřejněných dat. Intervaly jsou plánované; servery se mohou opozdit.',
    sk: 'Štatistiky|Aplikácia|Položky|Krajiny|Župy|Aktualizované|Automatická aktualizácia každých|Hlásenia|Položiek spolu|Aplikácie|Čísla sa čítajú zo zverejnených údajov. Intervaly sú plánované; servery môžu meškať.',
    hr: 'Statistika|Aplikacija|Stavke|Države|Županije|Ažurirano|Automatsko ažuriranje svakih|Prijave|Ukupno stavki|Aplikacije|Brojke se čitaju iz objavljenih podataka. Intervali su planirani; poslužitelji mogu kasniti.',
    sq: 'Statistika|Aplikacioni|Elemente|Shtete|Qarqe|Përditësuar|Përditësim automatik çdo|Raportime|Elemente gjithsej|Aplikacione|Shifrat lexohen nga të dhënat e publikuara. Intervalet janë të planifikuara; serverët mund të vonohen.',
    el: 'Στατιστικά|Εφαρμογή|Στοιχεία|Χώρες|Νομοί|Ενημερώθηκε|Αυτόματη ενημέρωση κάθε|Αναφορές|Σύνολο στοιχείων|Εφαρμογές|Οι αριθμοί διαβάζονται από τα δημοσιευμένα δεδομένα. Τα διαστήματα είναι προγραμματισμένα· οι διακομιστές μπορεί να καθυστερούν.',
    hy: 'Վիճակագրություն|Հավելված|Տարրեր|Երկրներ|Գավառներ|Թարմացվել է|Ինքնաշխատ թարմացում յուրաքանչյուր|Հաղորդումներ|Ընդամենը տարրեր|Հավելվածներ|Թվերը կարդացվում են հրապարակված տվյալներից։ Պարբերականությունը ծրագրված է, սերվերները կարող են ուշանալ։',
    tr: 'İstatistikler|Uygulama|Öğeler|Ülkeler|İller|Güncellendi|Otomatik güncelleme aralığı|Bildirimler|Toplam öğe|Uygulamalar|Sayılar yayımlanan verilerden okunur. Aralıklar planlanandır; sunucular gecikebilir.',
    crh: 'Statistika|Programma|Unsurlar|Memleketler|Vilâyetler|Yañartıldı|Avtomatik yañartuv aralığı|Haberler|Umumiy unsur|Programmalar|Sayılar derc etilgen malümattan oquna. Aralıqlar planlaştırılğan; serverler keçikip ola.',
    rmy: 'Statistika|Aplikacia|Elementură|Thema|Județură|Nevărime|Korkoro nevărimos sako|Phenimata|Sa e elementură|Aplikacii|E gina lile si andar e publikime dătură. E vrămja si planime; e servera šaj aven palal.',
    rue: 'Статістіка|Апліка́ція|Елементы|Країны|Жупы|Обновлено|Автоматічне обновліня каждых|Голошіня|Елементів вшыткых|Аплікації|Чісла ся чітають з опублікованых дат. Інтервалы суть плановы; серверы можуть мешкати.',
    yi: 'סטאַטיסטיק|אַפּ|עלעמענטן|לענדער|קרייזן|דערהייַנטיקט|אויטאָמאַטיש יעדע|מעלדונגען|עלעמענטן אין גאַנצן|אַפּס|די צאָלן קומען פֿון די פֿאַרעפֿנטלעכטע דאַטן. די אינטערוואַלן זענען געפּלאַנט; סערווערס קענען זיך פֿאַרשפּעטיקן.',
    eo: 'Statistikoj|Aplikaĵo|Elementoj|Landoj|Distriktoj|Ĝisdatigita|Aŭtomata ĝisdatigo ĉiun|Raportoj|Elementoj entute|Aplikaĵoj|La ciferoj legiĝas el la publikigitaj datumoj. La intervaloj estas planitaj; serviloj povas malfrui.',
    la: 'Numeri|Programma|Res|Civitates|Comitatus|Renovatum|Renovatio automatica quoque|Nuntii|Res omnino|Programmata|Numeri ex datis editis leguntur. Intervalla constituta sunt; servitores morari possunt.',
    ja: '統計|アプリ|件数|国|県|更新日時|自動更新の間隔|報告|総件数|アプリ数|数値は公開データから直接読み取ります。間隔は予定値で、サーバーが遅れる場合があります。',
    ko: '통계|앱|항목|국가|주|업데이트|자동 업데이트 주기|신고|전체 항목|앱|수치는 공개된 데이터에서 직접 읽습니다. 주기는 예정 값이며 서버가 늦을 수 있습니다.',
    zh: '统计|应用|条目|国家|县|更新时间|自动更新间隔|报告|条目总数|应用数|数字直接读取自已发布的数据。间隔为计划值，服务器可能延迟。'
  };
  const T = Object.fromEntries(Object.entries(RAW).map(([l, s]) => [l, Object.fromEntries(s.split('|').map((v, i) => [KEYS[i], v]))]));
  for (const [l, a] of Object.entries({"da":["Statistik","App","Elementer","Lande","Amter","Opdateret","Automatisk opdatering hver","Indberetninger","Elementer i alt","Apps","Tallene læses direkte fra de offentliggjorte data. Intervallerne er de planlagte; servere kan være forsinkede."],"nl":["Statistieken","App","Items","Landen","Provincies","Bijgewerkt","Automatische update elke","Meldingen","Items in totaal","Apps","De cijfers komen rechtstreeks uit de gepubliceerde gegevens. De intervallen zijn gepland; servers kunnen later zijn."],"et":["Statistika","Rakendus","Kirjeid","Riike","Maakondi","Uuendatud","Automaatne uuendus iga","Teated","Kirjeid kokku","Rakendusi","Arvud loetakse otse avaldatud andmetest. Intervallid on plaanilised; serverid võivad hilineda."],"fi":["Tilastot","Sovellus","Kohteita","Maita","Maakuntia","Päivitetty","Automaattinen päivitys joka","Ilmoitukset","Kohteita yhteensä","Sovelluksia","Luvut luetaan suoraan julkaistuista tiedoista. Välit ovat suunniteltuja; palvelimet voivat myöhästyä."],"ga":["Staitisticí","Aip","Míreanna","Tíortha","Contaetha","Nuashonraithe","Nuashonrú uathoibríoch gach","Tuairiscí","Míreanna san iomlán","Aipeanna","Léitear na figiúirí go díreach ó na sonraí foilsithe. Is iad na heatraimh na cinn atá sceidealta; d’fhéadfadh freastalaithe a bheith mall."],"lv":["Statistika","Lietotne","Objekti","Valstis","Apriņķi","Atjaunināts","Automātiska atjaunināšana ik pēc","Ziņojumi","Objekti kopā","Lietotnes","Skaitļi tiek nolasīti tieši no publicētajiem datiem. Intervāli ir plānotie; serveri var kavēties."],"lt":["Statistika","Programėlė","Objektai","Šalys","Apskritys","Atnaujinta","Automatinis atnaujinimas kas","Pranešimai","Iš viso objektų","Programėlės","Skaičiai skaitomi tiesiai iš paskelbtų duomenų. Intervalai – suplanuoti; serveriai gali vėluoti."],"mt":["Statistika","App","Elementi","Pajjiżi","Kontej","Aġġornat","Aġġornament awtomatiku kull","Rapporti","Elementi b’kollox","Apps","Iċ-ċifri jinqraw direttament mid-data ppubblikata. L-intervalli huma dawk ippjanati; is-servers jistgħu jdumu."],"sl":["Statistika","Aplikacija","Elementi","Države","Okrožja","Posodobljeno","Samodejna posodobitev vsakih","Sporočila","Skupaj elementov","Aplikacije","Številke se berejo neposredno iz objavljenih podatkov. Intervali so načrtovani; strežniki lahko zamujajo."],"sv":["Statistik","App","Objekt","Länder","Län","Uppdaterad","Automatisk uppdatering var","Rapporter","Objekt totalt","Appar","Siffrorna läses direkt från publicerade data. Intervallen är de planerade; servrar kan vara sena."],"ar":["الإحصاءات","التطبيق","العناصر","الدول","المقاطعات","آخر تحديث","تحديث تلقائي كل","البلاغات","مجموع العناصر","التطبيقات","تُقرأ الأرقام مباشرة من البيانات المنشورة. الفواصل هي المجدولة؛ وقد تتأخر الخوادم."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"id":["Statistik","Aplikasi","Item","Negara","Kabupaten","Diperbarui","Pembaruan otomatis setiap","Laporan","Total item","Aplikasi","Angka dibaca langsung dari data yang diterbitkan. Intervalnya sesuai jadwal; server bisa terlambat."],"hi":["आँकड़े","ऐप","प्रविष्टियाँ","देश","ज़िले","अद्यतन","स्वचालित अद्यतन हर","सूचनाएँ","कुल प्रविष्टियाँ","ऐप","आँकड़े सीधे प्रकाशित डेटा से पढ़े जाते हैं। अंतराल निर्धारित समय के हैं; सर्वर देर से चल सकते हैं।"]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"fa":["آمار","برنامه","موارد","کشورها","شهرستان‌ها","به‌روزشده","به‌روزرسانی خودکار هر","گزارش‌ها","مجموع موارد","برنامه‌ها","ارقام مستقیم از داده‌های منتشرشده خوانده می‌شوند. بازه‌ها طبق برنامه‌اند؛ سرورها ممکن است دیرتر اجرا شوند."],"ur":["اعداد و شمار","ایپ","اندراجات","ممالک","اضلاع","تازہ کاری","خودکار تازہ کاری ہر","اطلاعات","کل اندراجات","ایپس","اعداد براہِ راست شائع شدہ ڈیٹا سے پڑھے جاتے ہیں۔ وقفے طے شدہ ہیں؛ سرور دیر سے چل سکتے ہیں۔"]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"he":["סטטיסטיקה","יישום","פריטים","מדינות","מחוזות","עודכן","עדכון אוטומטי כל","דיווחים","סך הפריטים","יישומים","הנתונים נקראים ישירות מהמידע שפורסם. המרווחים הם המתוכננים; השרתים עלולים לאחר."],"sw":["Takwimu","Programu","Vipengee","Nchi","Kaunti","Ilisasishwa","Usasishaji otomatiki kila","Ripoti","Vipengee kwa jumla","Programu","Takwimu zinasomwa moja kwa moja kutoka data iliyochapishwa. Vipindi ni vilivyopangwa; seva zinaweza kuchelewa."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"bn":["পরিসংখ্যান","অ্যাপ","ভুক্তি","দেশ","জেলা","হালনাগাদ","স্বয়ংক্রিয় হালনাগাদ প্রতি","প্রতিবেদন","মোট ভুক্তি","অ্যাপ","সংখ্যাগুলো সরাসরি প্রকাশিত তথ্য থেকে পড়া হয়। বিরতিগুলো নির্ধারিত সূচির; সার্ভার দেরিতে চলতে পারে।"],"vi":["Thống kê","Ứng dụng","Mục","Quốc gia","Hạt","Cập nhật","Tự động cập nhật mỗi","Báo cáo","Tổng số mục","Ứng dụng","Số liệu được đọc trực tiếp từ dữ liệu đã công bố. Chu kỳ là theo lịch; máy chủ có thể chạy trễ."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"th":["สถิติ","แอป","รายการ","ประเทศ","จังหวัด","อัปเดตเมื่อ","อัปเดตอัตโนมัติทุก","รายงาน","รายการทั้งหมด","แอป","ตัวเลขอ่านตรงจากข้อมูลที่เผยแพร่ ช่วงเวลาเป็นไปตามกำหนด เซิร์ฟเวอร์อาจทำงานล่าช้า"],"ms":["Statistik","Aplikasi","Entri","Negara","Daerah","Dikemas kini","Kemas kini automatik setiap","Laporan","Jumlah entri","Aplikasi","Angka dibaca terus daripada data yang diterbitkan. Selang masa ialah jadual yang ditetapkan; pelayan mungkin lewat."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"ta":["புள்ளிவிவரங்கள்","செயலி","பதிவுருக்கள்","நாடுகள்","மாவட்டங்கள்","புதுப்பிக்கப்பட்டது","தானியங்கிப் புதுப்பிப்பு ஒவ்வொரு","அறிக்கைகள்","மொத்தப் பதிவுருக்கள்","செயலிகள்","எண்கள் வெளியிடப்பட்ட தரவிலிருந்து நேரடியாகப் படிக்கப்படுகின்றன. இடைவெளிகள் திட்டமிட்டவை; சேவையகம் தாமதமாகலாம்."],"ca":["Estadístiques","Aplicació","Entrades","Països","Districtes","Actualitzat","Actualització automàtica cada","Avisos","Entrades en total","Aplicacions","Les xifres es llegeixen directament de les dades publicades. Els intervals són els programats; el servidor pot anar amb retard."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  for (const [l, a] of Object.entries({"nb":["Statistikk","App","Elementer","Land","Fylker","Oppdatert","Automatisk oppdatering hver","Rapporter","Elementer totalt","Apper","Tallene leses direkte fra de publiserte dataene. Intervallene er de planlagte; serverne kan være forsinket."],"tl":["Estadistika","App","Mga item","Mga bansa","Mga county","Na-update","Awtomatikong update bawat","Mga ulat","Kabuuang bilang ng item","Mga app","Direktang binabasa ang mga bilang mula sa nailathalang datos. Ang mga pagitan ay ang nakaiskedyul; maaaring mahuli ang mga server."],"mr":["आकडेवारी","ॲप","घटक","देश","जिल्हे","अद्ययावत","आपोआप अद्यतन दर","नोंदी","एकूण घटक","ॲप्स","आकडे थेट प्रकाशित डेटामधून वाचले जातात. दिलेले कालांतर नियोजित आहेत; सर्व्हरना उशीर होऊ शकतो."],"te":["గణాంకాలు","యాప్","అంశాలు","దేశాలు","కౌంటీలు","నవీకరించినది","స్వయంచాలక నవీకరణ వ్యవధి","నివేదికలు","మొత్తం అంశాలు","యాప్‌లు","సంఖ్యలు ప్రచురిత డేటా నుండి నేరుగా చదవబడతాయి. వ్యవధులు షెడ్యూల్ ప్రకారం ఉన్నవి; సర్వర్లు ఆలస్యం కావచ్చు."]})) T[l] = Object.fromEntries(a.map((v, i) => [KEYS[i], v]));
  const D = 'https://chiuta.ro/vatra-date/';
  // ore între actualizările programate (vatra-date/modules/*.json și fluxurile LIBER/TRONUL)
  const H20 = ['cismeaua', 'farmacia', 'defibrilatorul', 'priza', 'rampa', 'scutul', 'primarul'];
  const json = async u => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const sum = a => a.reduce((s, x) => s + x, 0);
  async function vatra(id) {
    const [i, rep] = await Promise.all([json(D + id + '/index.json'), json(D + id + '/reports.json').catch(() => null)]);
    const f = Object.values(i.files);
    return { n: sum(f.map(x => x.n)), countries: f.length ? 1 : 0, counties: f.length, at: i.at, every: id === 'ieri' ? [[30, 'day']] : [[H20.includes(id) ? 20 : 72, 'hour']],
      reports: rep ? Object.keys(rep.points ?? {}).length + (rep.added?.length ?? 0) : null };
  }
  async function liber() {
    const base = 'https://liber.fediverse.ro/app/osm/';
    const [ro, world] = await Promise.all([json(base + 'index.json'), json(base + 'eu/index.json')]);
    const f = Object.values(ro.files);
    // România pe județe (zilnic), restul lumii pe plăci (lunar), locurile libere la 15 minute
    return { n: sum(f.map(x => x.n)) + sum(Object.values(world.tiles).map(x => x[0])), countries: '🌍', counties: f.length, at: Math.max(...f.map(x => x.at)), every: [[15, 'minute'], [1, 'day'], [1, 'month']], reports: null };
  }
  async function tronul() {
    const base = 'https://tronul.fediverse.ro/app/';
    const [i, rep] = await Promise.all([json(base + 'osm/index.json'), json(base + 'reports.json').catch(() => null)]);
    const f = Object.values(i.files);
    return { n: i.total, countries: new Set(f.map(x => x.cc).filter(Boolean)).size, counties: f.filter(x => x.cc === 'RO').length, at: i.at, every: [[1, 'hour'], [8, 'hour'], [1, 'day']],
      reports: rep ? Object.keys(rep.toilets ?? {}).length + (rep.added?.length ?? 0) : null };
  }
  const apps = [...LAYERS.map(l => [l.id, l.icon, l.name]), ['primarul', '🏛️', 'PRIMARUL'], ['ieri', '📜', 'IERI ȘI AZI']];
  const rows = new Map();
  const box = document.getElementById('stats');
  const el = (tag, text, parent) => { const e = document.createElement(tag); if (text != null) e.textContent = text; parent?.append(e); return e; };
  function draw() {
    const lang = document.documentElement.lang || 'ro', t = T[lang] ?? T.en;
    const num = n => n == null ? '—' : typeof n === 'number' ? n.toLocaleString(lang) : n;
    const unit = ([n, u]) => new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'long' }).format(n);
    const got = [...rows.values()].filter(Boolean);
    const wrap = el('div'); wrap.className = 'wrap';
    el('h2', t.title, wrap);
    const top = el('div', null, wrap); top.className = 'st-top';
    for (const [value, label] of [[sum(got.map(r => r.n)), t.total], [apps.length, t.apps], [sum(got.map(r => r.reports ?? 0)), t.reports]]) { const d = el('div', null, top); el('b', num(value), d); el('span', label, d); }
    const scroll = el('div', null, wrap); scroll.className = 'st-scroll';
    const table = el('table', null, scroll), head = el('tr', null, el('thead', null, table)), body = el('tbody', null, table);
    for (const k of ['app', 'items', 'countries', 'counties', 'updated', 'auto', 'reports']) el('th', t[k], head).scope = 'col';
    for (const [id, icon, name] of [...apps].sort((a, b) => (rows.get(b[0])?.n ?? -1) - (rows.get(a[0])?.n ?? -1))) {
      const r = rows.get(id), tr = el('tr', null, body);
      const th = el('th', null, tr); th.scope = 'row';
      const a = el('a', `${icon} ${name}`, th); a.href = `https://${id}.fediverse.ro/`;
      el('td', r === undefined ? '…' : num(r?.n), tr);
      el('td', num(r?.countries), tr);
      el('td', r ? `${r.counties}/42` : '—', tr);
      el('td', r ? new Date(r.at).toLocaleString(lang, { dateStyle: 'short', timeStyle: 'short' }) : '—', tr);
      el('td', r ? r.every.map(unit).join(' · ') : '—', tr);
      el('td', num(r?.reports), tr);
    }
    el('p', t.note, wrap).className = 'st-note';
    box.replaceChildren(wrap);
  }
  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  let timer;
  const later = () => { clearTimeout(timer); timer = setTimeout(draw, 150); };
  for (const [id] of apps) (id === 'liber' ? liber() : id === 'tronul' ? tronul() : vatra(id)).then(r => rows.set(id, r), () => rows.set(id, null)).then(later);
})();
