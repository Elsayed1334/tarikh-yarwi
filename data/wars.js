/* التاريخ يروي — ملف الحروب الكبرى
   كل حرب: parties، years، place، cause، result، body، known، src — بالعربي والإنجليزي. */
window.WARS = [
  {
    id: 'w-kadesh',
    name: { ar: 'معركة قادش', en: 'The Battle of Kadesh' },
    years: { ar: '١٢٧٤ ق.م', en: '1274 BCE' },
    place: { ar: 'قادش على نهر العاصي، في سوريا اليوم', en: 'Kadesh on the Orontes river, in present-day Syria' },
    parties: {
      ar: ['مصر بقيادة رمسيس الثاني', 'الإمبراطورية الحيثية بقيادة مواتالي الثاني'],
      en: ['Egypt under Ramesses II', 'The Hittite empire under Muwatalli II']
    },
    cause: {
      ar: 'صراع على النفوذ في بلاد الشام بين القوتين العظميين في الشرق القديم، بعد أن أصبحت قادش نقطة مواجهة.',
      en: 'A struggle for influence in the Levant between the two great powers of the ancient Near East, with Kadesh as the point of confrontation.'
    },
    result: {
      ar: 'لم تُحسم المعركة عسكريًا، وقدمها رمسيس في نقوشه انتصارًا. وبعد سنوات، نحو ١٢٥٩ ق.م، وُقّعت معاهدة سلام بين الطرفين، وهي أقدم معاهدة محفوظة بنصها.',
      en: 'The battle was not militarily decided, and Ramesses presented it as a victory in his inscriptions. Years later, around 1259 BCE, a peace treaty was concluded, the oldest surviving with its text.'
    },
    body: {
      ar: [
        'الجيشان التقيا قرب قادش، والحيثيون نصبوا كمينًا. المصادر المصرية تصف موقفًا حرجًا لرمسيس ثم نجاته بهجوم شخصي في قلب المعركة، والمصادر الحيثية تصف المعركة كنتيجة غير حاسمة للطرفين.',
        'أهمية قادش ليست في عدد القتلى، بل في أنها أنتجت أول معاهدة سلام معروفة، وفي أنها نموذج على أن النقوش الرسمية والدعاية قد تسبق الوقائع. قراءة المعركة تحتاج مقارنة روايات الطرفين، وهذه هي طريقة البحث الحديثة.'
      ],
      en: [
        'The two armies met near Kadesh, and the Hittites set an ambush. Egyptian sources describe Ramesses in a critical position and then surviving through a personal charge into the fighting, while Hittite sources describe an inconclusive result for both sides.',
        'Kadesh matters less for its casualties than because it produced the earliest known peace treaty, and because it is an example of official inscriptions and propaganda outrunning events. Reading the battle means comparing both sides\u2019 accounts, which is the modern method.'
      ]
    },
    known: {
      ar: { yes: ['وقعت نحو ١٢٧٤ ق.م بين مصر والحيثيين.', 'انتهت دون حسم عسكري واضح.', 'أعقبتها معاهدة نحو ١٢٥٩ ق.م، وهي أقدم معاهدة سلام محفوظة.'], no: ['أن رمسيس انتصر انتصارًا حاسمًا: النقوش الحيثية تخالف ذلك.', 'أن أعداد الجيشين معروفة بدقة.', 'أن المعركة أنهت الصراع فورًا: استمرت المواجهة سنوات بعدها.'] },
      en: { yes: ['It was fought around 1274 BCE between Egypt and the Hittites.', 'It ended without a clear military decision.', 'It was followed by a treaty around 1259 BCE, the oldest surviving peace treaty.'], no: ['That Ramesses won a decisive victory: Hittite records disagree.', 'That the army sizes are known precisely.', 'That the battle ended the conflict at once: confrontation continued for years.'] }
    },
    src: {
      ar: ['Kenneth Kitchen, Pharaoh Triumphant, 1982.', 'Encyclopaedia Britannica, «Battle of Kadesh».'],
      en: ['Kenneth Kitchen, Pharaoh Triumphant, 1982.', 'Encyclopaedia Britannica, \u00abBattle of Kadesh\u00bb.']
    },
    tags: { ar: ['مصر', 'الحيثيون', 'معاهدات'], en: ['Egypt', 'Hittites', 'Treaties'] }
  },
  {
    id: 'w-yarmouk',
    name: { ar: 'معركة اليرموك', en: 'The Battle of Yarmouk' },
    years: { ar: '١٥ هـ / ٦٣٦ م', en: '15 AH / 636 CE' },
    place: { ar: 'نهر اليرموك، جنوب سوريا اليوم', en: 'The Yarmouk river, in present-day southern Syria' },
    parties: {
      ar: ['المسلمون بقيادة خالد بن الوليد في مرحلة من المعركة', 'البيزنطيون بقيادة فاهان'],
      en: ['The Muslims, commanded at one stage by Khalid ibn al-Walid', 'The Byzantines under Vahan']
    },
    cause: {
      ar: 'بداية التوسع خارج الجزيرة العربية بعد وفاة النبي ﷺ، ودخول جيوش المسلمين إلى الشام العراق، فجمع البيزنطيون جيشًا لاستعادة المواقع.',
      en: 'The start of expansion beyond Arabia after the Prophet\u2019s death, with Muslim armies entering Syria and Iraq, leading the Byzantines to gather an army to recover the ground.'
    },
    result: {
      ar: 'انسحاب بيزنطي من معظم سوريا، وسقوط دمشق وحمص ثم بيت المقدس بالصلح، وبداية حكم إسلامي دام قرونًا في المنطقة.',
      en: 'A Byzantine withdrawal from most of Syria, the fall of Damascus and Homs and then Jerusalem by agreement, and the start of centuries of Islamic rule in the region.'
    },
    body: {
      ar: [
        'المصادر تذكر أعدادًا بيزنطية ضخمة تصل إلى مئات الآلاف، وهي أرقام يعتبرها معظم المؤرخين مبالغًا فيها. المتفق عليه أن الجيش البيزنطي كان أكبر، وأن المسلمين اعتمدوا على الحركة السريعة والتنظيم واستغلال الأرض.',
        'الخطة اعتمدت على استدراج البيزنطيين إلى سهل تحيط به الوديان، ثم تطويقهم. النتيجة كانت هزيمة بيزنطية كبيرة، وفتحت الطريق لسقوط مدن الشام واحدة بعد أخرى. وتبقى تفاصيل المعركة في المصادر مكتوبة بعد أجيال، فتُقرأ بحذر.'
      ],
      en: [
        'The sources give very large Byzantine numbers reaching hundreds of thousands, figures most historians consider inflated. What is agreed is that the Byzantine army was larger, and that the Muslims relied on speed, organisation and use of the terrain.',
        'The plan drew the Byzantines onto a plain enclosed by valleys and then enveloped them. The result was a major Byzantine defeat that opened the way for the cities of Syria to fall one after another. The details of the battle were written generations later and need careful reading.'
      ]
    },
    known: {
      ar: { yes: ['وقعت سنة ١٥ هـ / ٦٣٦ م في جنوب سوريا.', 'الجيش البيزنطي كان أكبر، والأرقام في المصادر مبالغ فيها.', 'أدت إلى انسحاب بيزنطي من معظم سوريا.'], no: ['أن أعداد المشاركين معروفة بدقة.', 'أن كل سوريا صارت مسلمة في يوم واحد.', 'أن المعركة كانت كتلة رجال بلا تكتيك.'] },
      en: { yes: ['It was fought in 15 AH / 636 CE in southern Syria.', 'The Byzantine army was larger, and the numbers in the sources are inflated.', 'It led to a Byzantine withdrawal from most of Syria.'], no: ['That the numbers of participants are known precisely.', 'That all of Syria became Muslim in a day.', 'That the battle was a mass of men without tactics.'] }
    },
    src: {
      ar: ['الطبري، تاريخ الرسل والملوك.', 'Walter Kaegi, Byzantium and the Early Islamic Conquests, Cambridge University Press, 1992.'],
      en: ['Al-Tabari, Tarikh al-Rusul wa-l-Muluk.', 'Walter Kaegi, Byzantium and the Early Islamic Conquests, Cambridge University Press, 1992.']
    },
    tags: { ar: ['الشام', 'البيزنطيون'], en: ['Syria', 'Byzantines'] }
  },
  {
    id: 'w-hattin',
    name: { ar: 'معركة حطين', en: 'The Battle of Hattin' },
    years: { ar: '٥٨٣ هـ / ١١٨٧ م', en: '583 AH / 1187 CE' },
    place: { ar: 'قرون حطين قرب طبريا، فلسطين', en: 'The Horns of Hattin near Tiberias, Palestine' },
    parties: {
      ar: ['الأيوبيون بقيادة صلاح الدين', 'مملكة بيت المقدس الصليبية بقيادة غي دي لوزينيان'],
      en: ['The Ayyubids under Saladin', 'The crusader kingdom of Jerusalem under Guy of Lusignan']
    },
    cause: {
      ar: 'هجمات قوات المملكة الصليبية على قوافل ومدن إسلامية، بعد توحيد صلاح الدين مصر والشام وجعله المواجهة ممكنة.',
      en: 'Attacks by the kingdom\u2019s forces on Muslim caravans and towns, after Saladin had united Egypt and Syria and made confrontation possible.'
    },
    result: {
      ar: 'هزيمة صليبية ساحقة وأسر الملك وعدد من القادة، ثم استعادة مدن الساحل والقدس في أكتوبر ١١٨٧ م.',
      en: 'A crushing crusader defeat with the king and several leaders captured, then the recovery of the coastal cities and Jerusalem in October 1187.'
    },
    body: {
      ar: [
        'المعركة جرت في يوم صيف حار. الخطة الإسلامية اعتمدت على استدراج الصليبيين إلى أرض بلا ماء، وإشعال حرائق في الأعشاب لإضافة العطش والدخان، ثم التطويق. الجيش الصليبي وصل منهكًا، فلم يكن بحاجة إلى هزيمة بقدر ما كان بحاجة إلى حصار.',
        'بعد حطين سقطت مدن كثيرة في أسابيع، ودخل صلاح الدين القدس بأمان مقابل فدية لا بمذبحة. لكن المعركة لم تُنهِ الوجود الصليبي: بقيت إمارات ساحلية وجاءت الحملة الثالثة، وانتهى الأمر بصلح الرملة ١١٩٢ م.'
      ],
      en: [
        'The battle was fought on a hot summer day. The Muslim plan drew the crusaders onto waterless ground, set fires in the grass to add thirst and smoke, and then encircled them. The crusader army arrived exhausted, needing not a defeat so much as a siege.',
        'After Hattin many cities fell within weeks, and Saladin entered Jerusalem under terms and ransom rather than massacre. But the battle did not end the crusader presence: coastal principalities remained, the Third Crusade came, and matters ended with the Treaty of Ramla in 1192.'
      ]
    },
    known: {
      ar: { yes: ['وقعت في ٤ يوليو ١١٨٧ م قرب طبريا.', 'أُسر الملك غي دي لوزينيان وعدد من القادة.', 'القدس استُعيدت في ٢ أكتوبر ١١٨٧ م.'], no: ['أن أعداد الجيشين معروفة بدقة.', 'أن المعركة أنهت الوجود الصليبي نهائيًا.', 'أن دخول القدس كان مذبحة: المصادر تذكر فدية وأمانًا.'] },
      en: { yes: ['It was fought on 4 July 1187 near Tiberias.', 'King Guy of Lusignan and several leaders were captured.', 'Jerusalem was recovered on 2 October 1187.'], no: ['That the army sizes are known precisely.', 'That the battle ended the crusader presence for good.', 'That the entry into Jerusalem was a massacre: the sources describe ransom and terms.'] }
    },
    src: {
      ar: ['ابن الأثير، الكامل في التاريخ.', 'Hannes Möhring, Saladin: The Sultan and His Times, Johns Hopkins University Press, 2008.'],
      en: ['Ibn al-Athir, al-Kamil fi al-Tarikh.', 'Hannes Möhring, Saladin: The Sultan and His Times, Johns Hopkins University Press, 2008.']
    },
    tags: { ar: ['صلاح الدين', 'الحملات الصليبية'], en: ['Saladin', 'Crusades'] }
  },
  {
    id: 'w-1453',
    name: { ar: 'فتح القسطنطينية', en: 'The conquest of Constantinople' },
    years: { ar: '٨٥٧ هـ / ١٤٥٣ م', en: '857 AH / 1453 CE' },
    place: { ar: 'القسطنطينية (إستانبول)', en: 'Constantinople (Istanbul)' },
    parties: {
      ar: ['العثمانيون بقيادة محمد الثاني', 'البيزنطيون بقيادة قسطنطين الحادي عشر، مع جنويين'],
      en: ['The Ottomans under Mehmed II', 'The Byzantines under Constantine XI, with Genoese forces']
    },
    cause: {
      ar: 'سعي عثماني لإنهاء دولة بيزنطية ضعيفة تسيطر على ممر استراتيجي، مع تحضير عسكري بدأ قبل سنوات: قلعة روملي حصار ومدافع ضخمة.',
      en: 'An Ottoman aim to end a weakened Byzantine state holding a strategic passage, with military preparation begun years earlier: the Rumeli Hisari fortress and huge cannon.'
    },
    result: {
      ar: 'سقوط المدينة في ٢٩ مايو ١٤٥٣ م ومقتل الإمبراطور، ونهاية الإمبراطورية البيزنطية، واتخاذ المدينة عاصمة عثمانية.',
      en: 'The city fell on 29 May 1453 and the emperor died, ending the Byzantine empire, and the city became the Ottoman capital.'
    },
    body: {
      ar: [
        'الحصار استمر ٥٣ يومًا. العثمانيون ضربوا الأسوار بالمدافع، وتجاوزوا السلسلة التي أغلقت القرن الذهبي بنقل سفن عبر البر على ألواح مدهونة. الدفاع صمد طويلًا، لكن الأعداد والمدفعية والاستمرار حسمت الأمر.',
        'الروايات الشعبية عن «باب غير مغلق» أو «خيانة» تفاصيل رمزية في مصادر متأخرة. أسباب السقوط الحقيقية عسكرية واقتصادية وسياسية: مدفعية جديدة، وحصار بحري، وانقسام العالم المسيحي، وجيش منظم أكبر من الدفاعات المتاحة.'
      ],
      en: [
        'The siege lasted 53 days. The Ottomans battered the walls with cannon and bypassed the chain closing the Golden Horn by moving ships overland on greased planks. The defence held a long time, but numbers, artillery and persistence decided it.',
        'Popular tales of an unlocked gate or a betrayal are symbolic details in later sources. The real causes were military, economic and political: new artillery, a naval blockade, the division of the Christian world, and an organised army larger than the available defences.'
      ]
    },
    known: {
      ar: { yes: ['الحصار ٥٣ يومًا وسقطت المدينة في ٢٩ مايو ١٤٥٣ م.', 'المدفعية الكبيرة ونقل السفن عبر البر من عوامل الحسم.', 'محمد الثاني اتخذها عاصمة وحوّل آيا صوفيا إلى مسجد.'], no: ['أن السقوط كان بسبب باب متروك مفتوح.', 'أن المدينة دُمّرت كلها: بقيت مؤسسات وكنائس وأُقرّ نظام الذمة.', 'أن العالم المسيحي كان موحدًا في الدفاع عنها.'] },
      en: { yes: ['The siege lasted 53 days and the city fell on 29 May 1453.', 'Heavy artillery and moving ships overland were decisive factors.', 'Mehmed II made it his capital and converted Hagia Sophia into a mosque.'], no: ['That the fall was caused by a gate left open.', 'That the city was entirely destroyed: institutions and churches remained under a dhimma arrangement.', 'That the Christian world was united in its defence.'] }
    },
    src: {
      ar: ['Steven Runciman, The Fall of Constantinople 1453, Cambridge University Press, 1965.', 'Encyclopaedia Britannica, «Fall of Constantinople».'],
      en: ['Steven Runciman, The Fall of Constantinople 1453, Cambridge University Press, 1965.', 'Encyclopaedia Britannica, \u00abFall of Constantinople\u00bb.']
    },
    tags: { ar: ['العثمانيون', 'بيزنطة'], en: ['Ottomans', 'Byzantium'] }
  }
];
