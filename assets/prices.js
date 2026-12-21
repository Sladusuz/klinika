/* Narxlar (so'm). Narxni o'zgartirish: shu yerdagi raqamni almashtiring. null — "so'rov bo'yicha".
   Manba: LOR prays-listi, UZI narxlar varag'i va kosmetologiya plakati.
   Element: [id, narx, belgi, {c:'usd' — dollarda, from:1 — «...dan», u:'zone'|'pc'|'u' — birlik}]; narx [min, max] bo'lsa — oraliq. */
window.PRICE_DATA = [
  { id: 'lor', icon: 'ear', note: '+20%', groups: [
    { items: [['l1', 150000], ['l2', 100000], ['l3', 75000], ['l4', 150000], ['l5', 60000], ['l6', 60000], ['l7', 50000], ['l8', 250000], ['l9', 60000], ['l10', 500000], ['l11', 500000], ['l12', 500000], ['l13', 750000], ['l14', 50000], ['l15', 100000], ['l16', 150000], ['l17', 250000], ['l18', 50000], ['l19', 400000], ['l20', 400000], ['l21', 400000], ['l22', 60000], ['l23', 3500000], ['l24', 1000000], ['l25', 1000000], ['l26', 1500000], ['l27', 1200000], ['l28', 500000], ['l29', 50000], ['l30', 100000], ['l31', 200000], ['l32', 100000], ['l33', 150000]] }
  ] },
  { id: 'uzi', icon: 'wave', groups: [
    { g: 'abd', items: [['u1', 150000], ['u2', 90000], ['u3', 70000], ['u11', 90000], ['u12', 100000], ['u13', 150000], ['u14', 150000], ['u15', 175000], ['u16', 200000], ['u33', 150000]] },
    { g: 'gl', items: [['u4', 70000], ['u5', 150000], ['u6', 70000], ['u7', 130000], ['u34', 100000], ['u35', 90000], ['u10', 90000], ['u8', 70000]] },
    { g: 'gyn', items: [['u9', 150000], ['u17', 90000], ['u18', 90000], ['u19', 150000], ['u20', 150000], ['u21', 175000], ['u22', 250000], ['u23', 220000], ['u24', 300000], ['u25', 150000]] },
    { g: 'dop', items: [['u26', 150000], ['u27', 125000], ['u28', 300000], ['u29', 300000], ['u30', 250000], ['u31', 250000], ['u32', 80000]] },
    { g: 'heart', items: [['u36', 350000], ['u37', null], ['u38', null], ['u39', null], ['u40', null], ['u41', null]] }
  ] },
  { id: 'kos', icon: 'spark', groups: [
    { g: 'kface', items: [['k1', 600000], ['k2', 600000], ['k3', 400000], ['k4', 400000]] },
    { g: 'kplasma', items: [['k5', 400000, null, { u: 'zone' }], ['k6', 400000, null, { u: 'zone' }]] },
    { g: 'kmeso', items: [['k7', 600000, null, { from: 1 }], ['k8', 600000, null, { from: 1 }]] },
    { g: 'kcont', items: [['k9', [100, 200], null, { c: 'usd' }], ['k10', 5, null, { c: 'usd', u: 'pc' }], ['k11', [8, 12], null, { c: 'usd', u: 'pc' }], ['k12', 30, null, { c: 'usd', u: 'pc' }]] },
    { g: 'kextra', items: [['k13', [30000, 100000], null, { u: 'pc' }], ['k14', 3, null, { c: 'usd', u: 'u' }], ['k15', [150, 200], null, { c: 'usd' }], ['k16', 300000], ['k17', 800000]] }
  ] },
  { id: 'proc', icon: 'zap', groups: [
    { items: [['p1', 40000], ['p2', 80000], ['p3', 60000], ['p4', 30000], ['p5', 30000], ['p6', 50000], ['p7', 20000]] }
  ] }
];

window.PRICE_I18N = {
  uz: {
    cur: "so'm", ask: "So'rov bo'yicha", search: 'Xizmat qidirish…', none: 'Hech narsa topilmadi', book: 'Qabulga yozilish', call: "Qo'ng'iroq qilish",
    foot: "Narxlar so'mda ko'rsatilgan. Aniq summa qabulda tasdiqlanadi.", nonres: 'Norezidentlar uchun narxlarga +20% qo\'shiladi.',
    fromPre: '', fromSuf: 'dan', unit: { zone: '1 zona', pc: '1 dona', u: '1 birlik' }, usd: "Ayrim narxlar AQSh dollarida ($) ko'rsatilgan.",
    tabs: { lor: 'LOR xizmatlari', uzi: 'UZI', kos: 'Kosmetologiya', proc: 'Muolajalar' },
    groups: { abd: "Qorin bo'shlig'i va siydik yo'llari", gl: "Bezlar va yumshoq to'qimalar", gyn: 'Ginekologiya va homiladorlik', dop: 'Doppler va neyrosonografiya', heart: 'Yurak (exokardiografiya)', kface: 'Yuz parvarishi', kplasma: 'Plazmolifting', kmeso: 'Mezoterapiya', kcont: 'Kontur plastika', kextra: "Qo'shimcha xizmatlar" },
    n: {
      l1: 'LOR shifokor konsultatsiyasi', l2: 'Takroriy konsultatsiya (14 kun ichida)', l3: 'Quloqni yuvish (bir tomon)', l4: 'Quloqlarni yuvish (ikki tomon)', l5: 'Tomoqni yuvish', l6: 'Burunni yuvish', l7: 'Tomoqqa dori surtish', l8: 'Eshitish nayini kateterizatsiya qilish', l9: 'Politser bo\'yicha puflash', l10: 'Gaymor bo\'shlig\'i punksiyasi', l11: 'Gaymor bo\'shlig\'i punksiyasi (kateter o\'rnatish bilan)', l12: 'Peshona bo\'shlig\'i punksiyasi (Ustyanov usulida)', l13: 'Peshona bo\'shlig\'i punksiyasi (kateter o\'rnatish bilan)', l14: 'Choklarni olib tashlash', l15: 'Operatsiyadan keyin burun va quloqqa ishlov berish', l16: 'Tampon qo\'yish', l17: 'Gubkali tampon qo\'yish', l18: 'Tamponni olib tashlash', l19: 'Hiqildoqdan yot jismni olib tashlash', l20: 'Burun bo\'shlig\'idan yot jismni olib tashlash', l21: 'Quloqdan yot jismni olib tashlash', l22: 'Burun dushi', l23: 'Burun suyaklarini joyiga qo\'yish (repozitsiya)', l24: 'Paratonzillyar abssessni ochish', l25: 'Burun va quloq furunkulini ochish', l26: 'Ateromani ochish', l27: 'Otogematomani ochish', l28: 'Otogematomani ochish (chok qo\'yish bilan)', l29: 'Limfotrop in\'eksiya (bir tomon)', l30: 'Limfotrop in\'eksiya (ikki tomon)', l31: 'Traxeostoma naychasini tozalash (sanatsiya)', l32: 'LOR a\'zolari endoskopiyasi', l33: 'Endonazal blokada',
      k1: 'Yuzni tozalash', k2: 'Sariq piling', k3: 'Barcha mavsumiy pilinglar', k4: 'Karboksiterapiya', k5: 'Plazmolifting (yuz, bo\'yin, qo\'l panjalari)', k6: 'Soch o\'sishini rag\'batlantirish (plazmolifting)', k7: 'Mezoterapiya', k8: 'Biorevitalizatsiya', k9: 'Fillerlar', k10: 'Mono iplar', k11: 'Skryu iplar', k12: 'Kog iplar', k13: 'Papillomalarni olib tashlash', k14: 'Botoks', k15: 'Giperhidroz (terlashga qarshi in\'eksiya)', k16: 'Tatuajni olib tashlash', k17: 'Qosh biotexnikasi',
      u1: 'Buyraklar UZI', u2: 'Taloq UZI', u3: 'Buyrak usti bezlari UZI', u4: "So'lak bezlari UZI", u5: 'Sut bezlari UZI', u6: 'Ayirsimon (timus) bez UZI', u7: 'Qalqonsimon bez UZI', u8: 'Qov simfizi UZI', u9: 'Bachadon va ortiqlari UZI', u10: "Plevra bo'shlig'i UZI",
      u11: 'Oshqozon osti bezi UZI', u12: "Jigar va o't pufagi UZI", u13: 'Buyrak va siydik pufagi UZI', u14: 'Prostata va siydik pufagi UZI', u15: 'Siydik-tanosil tizimi UZI (buyrak, siydik pufagi, prostata)', u16: "Oshqozon-ichak a'zolari UZI (jigar, o't pufagi, oshqozon osti bezi, taloq)",
      u17: 'Follikulometriya (transvaginal)', u18: 'Follikulometriya (transabdominal)', u19: 'Homila UZI — 1-trimestr (12 haftagacha)', u20: 'Homila UZI — 1-trimestr (egizak)', u21: 'Homila UZI — 2-trimestr (12–24 hafta)', u22: 'Homila UZI — 2-trimestr (egizak)', u23: 'Homila UZI — 3-trimestr (24 haftadan)', u24: 'Homila UZI — 3-trimestr (egizak)', u25: 'Homila skrining UZI (11–13 hafta)',
      u26: 'Neyrosonografiya va dopplerografiya', u27: 'Neyrosonografiya', u28: 'Homila dopplerografiyasi (20 haftadan)', u29: "Bo'yin tomirlari dopplerografiyasi (BTS)", u30: 'Qo\'l tomirlari dopplerografiyasi', u31: 'Oyoq tomirlari dopplerografiyasi', u32: 'Qorin aortasi dopplerografiyasi',
      u33: 'Buyrak tomirlari UZI', u34: 'Limfa tugunlari UZI (1 zona)', u35: "Yumshoq to'qimalar UZI", u36: 'Yurak UZI (exokardiografiya)', u37: 'Transezofageal exokardiografiya', u38: 'Stress-exokardiografiya (dori bilan)', u39: 'Stress-exokardiografiya (jismoniy yuklama bilan)', u40: 'Exokardiografiya + treadmill', u41: 'Exokardiografiya uchun disk',
      p1: 'Kapelnitsa', p2: 'Kapelnitsa — 2 ta', p3: 'Kapelnitsa (dorilar bilan)', p4: 'Inyeksiya (tomir ichiga)', p5: 'Inyeksiya (mushak orasiga)', p6: 'Ingalyatsiya (dorilar bilan)', p7: "Qon bosimini o'lchash"
    }
  },
  ru: {
    cur: 'сум', ask: 'По запросу', search: 'Найти услугу…', none: 'Ничего не найдено', book: 'Записаться на приём', call: 'Позвонить',
    foot: 'Цены указаны в сумах. Точная стоимость подтверждается на приёме.', nonres: 'Для нерезидентов к ценам добавляется +20%.',
    fromPre: 'от', fromSuf: '', unit: { zone: '1 зона', pc: '1 шт.', u: '1 ед.' }, usd: 'Некоторые цены указаны в долларах США ($).',
    tabs: { lor: 'ЛОР-услуги', uzi: 'УЗИ', kos: 'Косметология', proc: 'Процедуры' },
    groups: { abd: 'Брюшная полость и мочевыводящие пути', gl: 'Железы и мягкие ткани', gyn: 'Гинекология и беременность', dop: 'Допплерография и нейросонография', heart: 'Сердце (эхокардиография)', kface: 'Уход за лицом', kplasma: 'Плазмолифтинг', kmeso: 'Мезотерапия', kcont: 'Контурная пластика', kextra: 'Дополнительные услуги' },
    n: {
      l1: 'Консультация ЛОР-врача', l2: 'Повторная консультация (в течение 14 дней)', l3: 'Промывание уха (одна сторона)', l4: 'Промывание ушей (обе стороны)', l5: 'Промывание горла', l6: 'Промывание носа', l7: 'Смазывание горла', l8: 'Катетеризация слуховой трубы', l9: 'Продувание по Политцеру', l10: 'Пункция гайморовой пазухи', l11: 'Пункция гайморовой пазухи с установкой катетера', l12: 'Пункция лобной пазухи по Устьянову', l13: 'Пункция лобной пазухи с установкой катетера', l14: 'Снятие швов', l15: 'Обработка носа и уха после операции', l16: 'Установка тампона', l17: 'Установка тампона с губкой', l18: 'Удаление тампона', l19: 'Извлечение инородного тела из гортани', l20: 'Извлечение инородного тела из полости носа', l21: 'Извлечение инородного тела из уха', l22: 'Носовой душ', l23: 'Репозиция костей носа', l24: 'Вскрытие паратонзиллярного абсцесса', l25: 'Вскрытие фурункула носа и уха', l26: 'Вскрытие атеромы', l27: 'Вскрытие отогематомы', l28: 'Вскрытие отогематомы с наложением швов', l29: 'Лимфотропная инъекция (одна сторона)', l30: 'Лимфотропная инъекция (обе стороны)', l31: 'Санация трахеостомической трубки', l32: 'Эндоскопия ЛОР-органов', l33: 'Эндоназальная блокада',
      k1: 'Чистка лица', k2: 'Жёлтый пилинг', k3: 'Все сезонные пилинги', k4: 'Карбокситерапия', k5: 'Плазмолифтинг (лицо, шея, кисти рук)', k6: 'Стимуляция роста волос (плазмолифтинг)', k7: 'Мезотерапия', k8: 'Биоревитализация', k9: 'Филлеры', k10: 'Мононити', k11: 'Нити-скрю', k12: 'Нити-коги', k13: 'Удаление папиллом', k14: 'Ботокс', k15: 'Гипергидроз (инъекции против потливости)', k16: 'Удаление татуажа', k17: 'Биотехника бровей',
      u1: 'УЗИ почек', u2: 'УЗИ селезёнки', u3: 'УЗИ надпочечников', u4: 'УЗИ слюнных желёз', u5: 'УЗИ молочных желёз', u6: 'УЗИ вилочковой железы', u7: 'УЗИ щитовидной железы', u8: 'УЗИ лобкового симфиза', u9: 'УЗИ матки и придатков', u10: 'УЗИ плевральной полости',
      u11: 'УЗИ поджелудочной железы', u12: 'УЗИ печени и желчного пузыря', u13: 'УЗИ почек и мочевого пузыря', u14: 'УЗИ предстательной железы и мочевого пузыря', u15: 'УЗИ МПС (почки, мочевой пузырь, предстательная железа)', u16: 'УЗИ ЖКТ (печень, желчный пузырь, поджелудочная железа, селезёнка)',
      u17: 'Фолликулометрия (трансвагинально)', u18: 'Фолликулометрия (трансабдоминально)', u19: 'УЗИ плода — 1 триместр (до 12 недель)', u20: 'УЗИ плода — 1 триместр (двойня)', u21: 'УЗИ плода — 2 триместр (с 12 до 24 недель)', u22: 'УЗИ плода — 2 триместр (двойня)', u23: 'УЗИ плода — 3 триместр (с 24 недель)', u24: 'УЗИ плода — 3 триместр (двойня)', u25: 'УЗИ скрининг плода (11–13 недель)',
      u26: 'Нейросонография и допплерография', u27: 'Нейросонография', u28: 'Допплерография плода (с 20 недель)', u29: 'Допплерография сосудов шеи (БЦС)', u30: 'Допплерография сосудов верхних конечностей', u31: 'Допплерография сосудов нижних конечностей', u32: 'Допплерография брюшной аорты',
      u33: 'УЗИ сосудов почек', u34: 'УЗИ лимфоузлов (1 зона)', u35: 'УЗИ мягких тканей', u36: 'УЗИ сердца (эхокардиография)', u37: 'Транспищеводная эхокардиография', u38: 'Стресс-эхокардиография (медикаментозная)', u39: 'Стресс-эхокардиография (с физической нагрузкой)', u40: 'Эхокардиография + тредмил', u41: 'Диск для эхокардиографии',
      p1: 'Капельница', p2: 'Капельница — 2 шт.', p3: 'Капельница (с лекарствами)', p4: 'Инъекция внутривенная (в/в)', p5: 'Инъекция внутримышечная (в/м)', p6: 'Ингаляция (с лекарствами)', p7: 'Измерение артериального давления'
    }
  },
  en: {
    cur: 'UZS', ask: 'On request', search: 'Search a service…', none: 'Nothing found', book: 'Book an appointment', call: 'Call us',
    foot: 'Prices are in UZS. The exact amount is confirmed at the clinic.', nonres: 'Non-residents: +20% is added to the prices.',
    fromPre: 'from', fromSuf: '', unit: { zone: '1 zone', pc: '1 pc', u: '1 unit' }, usd: 'Some prices are shown in US dollars ($).',
    tabs: { lor: 'ENT services', uzi: 'Ultrasound', kos: 'Cosmetology', proc: 'Procedures' },
    groups: { abd: 'Abdomen & urinary tract', gl: 'Glands & soft tissue', gyn: 'Gynecology & pregnancy', dop: 'Doppler & neurosonography', heart: 'Heart (echocardiography)', kface: 'Facial care', kplasma: 'Plasmolifting', kmeso: 'Mesotherapy', kcont: 'Contouring & threads', kextra: 'Additional services' },
    n: {
      l1: 'ENT doctor consultation', l2: 'Follow-up consultation (within 14 days)', l3: 'Ear irrigation (one side)', l4: 'Ear irrigation (both sides)', l5: 'Throat irrigation', l6: 'Nasal irrigation', l7: 'Throat medication application', l8: 'Eustachian tube catheterization', l9: 'Politzer inflation', l10: 'Maxillary sinus puncture', l11: 'Maxillary sinus puncture with catheter placement', l12: 'Frontal sinus puncture (Ustyanov method)', l13: 'Frontal sinus puncture with catheter placement', l14: 'Suture removal', l15: 'Post-operative nose and ear care', l16: 'Nasal packing', l17: 'Nasal packing with hemostatic sponge', l18: 'Packing removal', l19: 'Foreign body removal from the larynx', l20: 'Foreign body removal from the nasal cavity', l21: 'Foreign body removal from the ear', l22: 'Nasal douche', l23: 'Nasal bone reduction', l24: 'Peritonsillar abscess drainage', l25: 'Nose and ear furuncle drainage', l26: 'Atheroma opening', l27: 'Othematoma drainage', l28: 'Othematoma drainage with sutures', l29: 'Lymphotropic injection (one side)', l30: 'Lymphotropic injection (both sides)', l31: 'Tracheostomy tube sanitation', l32: 'ENT endoscopy', l33: 'Endonasal block',
      k1: 'Facial cleansing', k2: 'Yellow peel', k3: 'Seasonal peels (all types)', k4: 'Carboxytherapy', k5: 'Plasmolifting (face, neck, hands)', k6: 'Hair growth stimulation (plasmolifting)', k7: 'Mesotherapy', k8: 'Biorevitalization', k9: 'Dermal fillers', k10: 'Mono threads', k11: 'Screw threads', k12: 'Cog threads', k13: 'Papilloma removal', k14: 'Botox', k15: 'Hyperhidrosis (anti-sweat injections)', k16: 'Permanent make-up removal', k17: 'Brow biotechnique',
      u1: 'Kidney ultrasound', u2: 'Spleen ultrasound', u3: 'Adrenal gland ultrasound', u4: 'Salivary gland ultrasound', u5: 'Breast ultrasound', u6: 'Thymus ultrasound', u7: 'Thyroid ultrasound', u8: 'Pubic symphysis ultrasound', u9: 'Uterus and adnexa ultrasound', u10: 'Pleural cavity ultrasound',
      u11: 'Pancreas ultrasound', u12: 'Liver and gallbladder ultrasound', u13: 'Kidney and bladder ultrasound', u14: 'Prostate and bladder ultrasound', u15: 'Urinary system ultrasound (kidneys, bladder, prostate)', u16: 'Abdominal ultrasound (liver, gallbladder, pancreas, spleen)',
      u17: 'Folliculometry (transvaginal)', u18: 'Folliculometry (transabdominal)', u19: 'Fetal ultrasound — 1st trimester (up to 12 weeks)', u20: 'Fetal ultrasound — 1st trimester (twins)', u21: 'Fetal ultrasound — 2nd trimester (12–24 weeks)', u22: 'Fetal ultrasound — 2nd trimester (twins)', u23: 'Fetal ultrasound — 3rd trimester (from 24 weeks)', u24: 'Fetal ultrasound — 3rd trimester (twins)', u25: 'Fetal screening ultrasound (11–13 weeks)',
      u26: 'Neurosonography and Doppler', u27: 'Neurosonography', u28: 'Fetal Doppler (from 20 weeks)', u29: 'Neck vessels Doppler (brachiocephalic)', u30: 'Upper limb vessels Doppler', u31: 'Lower limb vessels Doppler', u32: 'Abdominal aorta Doppler',
      u33: 'Renal vessels ultrasound', u34: 'Lymph node ultrasound (1 zone)', u35: 'Soft tissue ultrasound', u36: 'Heart ultrasound (echocardiography)', u37: 'Transesophageal echocardiography', u38: 'Stress echocardiography (pharmacological)', u39: 'Stress echocardiography (exercise)', u40: 'Echocardiography + treadmill', u41: 'Echocardiography disc',
      p1: 'IV drip', p2: 'IV drip — 2 bags', p3: 'IV drip (with medication)', p4: 'Intravenous injection', p5: 'Intramuscular injection', p6: 'Inhalation (with medication)', p7: 'Blood pressure measurement'
    }
  },
  kk: {
    cur: 'сум', ask: 'Сұраныс бойынша', search: 'Қызметті іздеу…', none: 'Ештеңе табылмады', book: 'Қабылдауға жазылу', call: 'Қоңырау шалу',
    foot: 'Бағалар сұмен көрсетілген. Нақты соманы қабылдауда растайды.', nonres: 'Резидент еместерге бағаларға +20% қосылады.',
    fromPre: '', fromSuf: ' бастап', unit: { zone: '1 аймақ', pc: '1 дана', u: '1 бірлік' }, usd: 'Кейбір бағалар АҚШ долларымен ($) көрсетілген.',
    tabs: { lor: 'ЛОР қызметтері', uzi: 'УЗИ', kos: 'Косметология', proc: 'Емшаралар' },
    groups: { abd: 'Құрсақ қуысы және несеп жолдары', gl: 'Бездер және жұмсақ тіндер', gyn: 'Гинекология және жүктілік', dop: 'Допплерография және нейросонография', heart: 'Жүрек (эхокардиография)', kface: 'Бет күтімі', kplasma: 'Плазмолифтинг', kmeso: 'Мезотерапия', kcont: 'Контурлық пластика', kextra: 'Қосымша қызметтер' },
    n: {
      l1: 'ЛОР дәрігер консультациясы', l2: 'Қайталама консультация (14 күн ішінде)', l3: 'Құлақты жуу (бір жағы)', l4: 'Құлақтарды жуу (екі жағы)', l5: 'Тамақты жуу', l6: 'Мұрынды жуу', l7: 'Тамаққа дәрі жағу', l8: 'Есту түтігін катетеризациялау', l9: 'Политцер бойынша үрлеу', l10: 'Гайморов қуысын пункциялау', l11: 'Гайморов қуысын пункциялау (катетер орнатумен)', l12: 'Маңдай қуысын пункциялау (Устьянов әдісімен)', l13: 'Маңдай қуысын пункциялау (катетер орнатумен)', l14: 'Тігістерді алу', l15: 'Операциядан кейін мұрын мен құлақты өңдеу', l16: 'Тампон қою', l17: 'Губкамен тампон қою', l18: 'Тампонды алу', l19: 'Көмейден бөгде затты алу', l20: 'Мұрын қуысынан бөгде затты алу', l21: 'Құлақтан бөгде затты алу', l22: 'Мұрын душы', l23: 'Мұрын сүйектерін репозициялау', l24: 'Паратонзиллярлық абсцесті ашу', l25: 'Мұрын мен құлақ фурункулін ашу', l26: 'Атероманы ашу', l27: 'Отогематоманы ашу', l28: 'Отогематоманы ашу (тігіс салумен)', l29: 'Лимфотропты инъекция (бір жағы)', l30: 'Лимфотропты инъекция (екі жағы)', l31: 'Трахеостомалық түтікті санациялау', l32: 'ЛОР ағзаларының эндоскопиясы', l33: 'Эндоназальды блокада',
      k1: 'Бетті тазалау', k2: 'Сары пилинг', k3: 'Барлық маусымдық пилингтер', k4: 'Карбокситерапия', k5: 'Плазмолифтинг (бет, мойын, қол басы)', k6: 'Шаш өсуін ынталандыру (плазмолифтинг)', k7: 'Мезотерапия', k8: 'Биоревитализация', k9: 'Филлерлер', k10: 'Моно жіптер', k11: 'Скрю жіптер', k12: 'Ког жіптер', k13: 'Папилломаларды алып тастау', k14: 'Ботокс', k15: 'Гипергидроз (терлеуге қарсы инъекция)', k16: 'Татуажды кетіру', k17: 'Қас биотехникасы',
      u1: 'Бүйрек УЗИ', u2: 'Көкбауыр УЗИ', u3: 'Бүйрек үсті безі УЗИ', u4: 'Сілекей бездері УЗИ', u5: 'Сүт бездері УЗИ', u6: 'Айырша безі УЗИ', u7: 'Қалқанша безі УЗИ', u8: 'Қасаға симфизі УЗИ', u9: 'Жатыр және қосалқылары УЗИ', u10: 'Плевра қуысы УЗИ',
      u11: 'Ұйқы безі УЗИ', u12: 'Бауыр және өт қабы УЗИ', u13: 'Бүйрек және қуық УЗИ', u14: 'Қуықасты безі және қуық УЗИ', u15: 'Несеп жүйесі УЗИ (бүйрек, қуық, қуықасты безі)', u16: 'Асқазан-ішек мүшелері УЗИ (бауыр, өт қабы, ұйқы безі, көкбауыр)',
      u17: 'Фолликулометрия (трансвагиналды)', u18: 'Фолликулометрия (трансабдоминалды)', u19: 'Ұрық УЗИ — 1-триместр (12 аптаға дейін)', u20: 'Ұрық УЗИ — 1-триместр (егіз)', u21: 'Ұрық УЗИ — 2-триместр (12–24 апта)', u22: 'Ұрық УЗИ — 2-триместр (егіз)', u23: 'Ұрық УЗИ — 3-триместр (24 аптадан)', u24: 'Ұрық УЗИ — 3-триместр (егіз)', u25: 'Ұрық скрининг УЗИ (11–13 апта)',
      u26: 'Нейросонография және допплерография', u27: 'Нейросонография', u28: 'Ұрық допплерографиясы (20 аптадан)', u29: 'Мойын тамырлары допплерографиясы (БЦС)', u30: 'Қол тамырлары допплерографиясы', u31: 'Аяқ тамырлары допплерографиясы', u32: 'Құрсақ қолқасы допплерографиясы',
      u33: 'Бүйрек тамырлары УЗИ', u34: 'Лимфа түйіндері УЗИ (1 аймақ)', u35: 'Жұмсақ тіндер УЗИ', u36: 'Жүрек УЗИ (эхокардиография)', u37: 'Трансэзофагеалды эхокардиография', u38: 'Стресс-эхокардиография (дәрілік)', u39: 'Стресс-эхокардиография (дене жүктемесімен)', u40: 'Эхокардиография + тредмил', u41: 'Эхокардиография дискісі',
      p1: 'Тамшылатқыш (капельница)', p2: 'Тамшылатқыш — 2 дана', p3: 'Тамшылатқыш (дәрімен)', p4: 'Көктамырға инъекция', p5: 'Бұлшықетке инъекция', p6: 'Ингаляция (дәрімен)', p7: 'Қан қысымын өлшеу'
    }
  }
};

/* Kosmetologlar: rasm, telefon va 4 tildagi ma'lumot (kosmetologiya bo'limi) */
window.COSMO_TEAM = [
 {
  "n": "Malika",
  "ph": "+998909840575",
  "v": "+998 90 984 05 75",
  "img": "/assets/img/kos-malika.jpg",
  "yrs": "15",
  "cl": "10 000+",
  "t": {
   "uz": {
    "name": "Sharipova Malika Miridoyatovna",
    "role": "Inyeksion kosmetolog",
    "f": [
     "Tibbiy ma'lumotga ega",
     "Inyeksion kosmetologiya yo'nalishi",
     "10 000 dan ortiq mamnun mijoz",
     "Ko'plab shogirdlar tayyorlagan"
    ],
    "call": "Malikaga qo'ng'iroq qilish"
   },
   "ru": {
    "name": "Шарипова Малика Миридоятовна",
    "role": "Косметолог-инъекционист",
    "f": [
     "Медицинское образование",
     "Инъекционная косметология",
     "Более 10 000 довольных клиентов",
     "Подготовила много учеников"
    ],
    "call": "Позвонить Малике"
   },
   "en": {
    "name": "Malika Sharipova",
    "role": "Injectable cosmetologist",
    "f": [
     "Medical education",
     "Injectable cosmetology",
     "10,000+ happy clients",
     "Has trained many students"
    ],
    "call": "Call Malika"
   },
   "kk": {
    "name": "Шарипова Малика Миридоятовна",
    "role": "Инъекциялық косметолог",
    "f": [
     "Медициналық білімі бар",
     "Инъекциялық косметология",
     "10 000-нан астам риза клиент",
     "Көптеген шәкірт дайындаған"
    ],
    "call": "Маликаға қоңырау шалу"
   }
  }
 },
 {
  "n": "Durdona",
  "ph": "+998909938383",
  "v": "+998 90 938 38 83",
  "img": "/assets/img/kos-durdona.jpg",
  "yrs": "6",
  "cl": "1000+",
  "t": {
   "uz": {
    "name": "Xusanova Durdona Ixmatovna",
    "role": "Kosmetolog",
    "f": [
     "Kosmetologiyada 6 yil",
     "Go'zallik sohasida 9 yildan beri",
     "1000 dan ortiq mamnun mijoz"
    ],
    "call": "Durdonaga qo'ng'iroq qilish"
   },
   "ru": {
    "name": "Хусанова Дурдона Ихматовна",
    "role": "Косметолог",
    "f": [
     "6 лет в косметологии",
     "9 лет в бьюти-сфере",
     "Более 1000 довольных клиентов"
    ],
    "call": "Позвонить Дурдоне"
   },
   "en": {
    "name": "Durdona Khusanova",
    "role": "Cosmetologist",
    "f": [
     "6 years in cosmetology",
     "9 years in the beauty industry",
     "1,000+ happy clients"
    ],
    "call": "Call Durdona"
   },
   "kk": {
    "name": "Хусанова Дурдона Ихматовна",
    "role": "Косметолог",
    "f": [
     "Косметологияда 6 жыл",
     "Сұлулық саласында 9 жыл",
     "1000-нан астам риза клиент"
    ],
    "call": "Дурдонаға қоңырау шалу"
   }
  }
 }
];
