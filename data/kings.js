/* التاريخ يروي — موسوعة الملوك والسلالات
   كل ملك: dynasty، name، reign، place، intro، body، known{yes,no}، src — بالعربي والإنجليزي. */
window.DYNASTIES = [
  { id: 'egypt', ar: 'مصر القديمة', en: 'Ancient Egypt', span: { ar: 'نحو ٣١٠٠ – ٣٠ ق.م', en: 'c. 3100 – 30 BCE' }, region: { ar: 'وادي النيل', en: 'The Nile valley' } },
  { id: 'mesopotamia', ar: 'بلاد الرافدين', en: 'Mesopotamia', span: { ar: 'نحو ٣٥٠٠ – ٥٣٩ ق.م', en: 'c. 3500 – 539 BCE' }, region: { ar: 'بين النهرين', en: 'Between the rivers' } },
  { id: 'persia', ar: 'بلاد فارس', en: 'Persia', span: { ar: '٥٥٠ ق.م – ٦٥١ م', en: '550 BCE – 651 CE' }, region: { ar: 'الهضبة الإيرانية', en: 'The Iranian plateau' } },
  { id: 'rome', ar: 'رومة', en: 'Rome', span: { ar: '٧٥٣ ق.م – ٤٧٦ م', en: '753 BCE – 476 CE' }, region: { ar: 'إيطاليا والمتوسط', en: 'Italy and the Mediterranean' } },
  { id: 'byzantium', ar: 'بيزنطة', en: 'Byzantium', span: { ar: '٣٣٠ – ١٤٥٣ م', en: '330 – 1453 CE' }, region: { ar: 'القسطنطينية والأناضول', en: 'Constantinople and Anatolia' } },
  { id: 'islamic', ar: 'الدول الإسلامية', en: 'Islamic states', span: { ar: '١١ هـ – ١٣٤٢ هـ', en: '11 AH – 1342 AH' }, region: { ar: 'من المدينة إلى إستانبول', en: 'From Medina to Istanbul' } },
  { id: 'ottomans', ar: 'العثمانيون', en: 'The Ottomans', span: { ar: '١٢٩٩ – ١٩٢٤ م', en: '1299 – 1924 CE' }, region: { ar: 'الأناضول والبلقان والعرب', en: 'Anatolia, the Balkans, the Arab lands' } },
  { id: 'china', ar: 'الصين', en: 'China', span: { ar: '٢٢١ ق.م – ١٩١٢ م', en: '221 BCE – 1912 CE' }, region: { ar: 'شرق آسيا', en: 'East Asia' } },
  { id: 'europe', ar: 'أوروبا', en: 'Europe', span: { ar: '٤٨١ – ١٩١٤ م', en: '481 – 1914 CE' }, region: { ar: 'القارة الأوروبية', en: 'The European continent' } }
];

window.KINGS = [
  {
    id: 'k-egy-01', dyn: 'egypt',
    name: { ar: 'نارمر (مينا)', en: 'Narmer (Menes)' },
    reign: { ar: 'نحو ٣١٠٠ ق.م', en: 'c. 3100 BCE' },
    place: { ar: 'أبيدوس ومنف', en: 'Abydos and Memphis' },
    intro: {
      ar: 'أول من يُنسب إليه توحيد مصر العليا والسفلى في دولة واحدة، واسمه محفور على لوحة من الحجر تُعد من أهم وثائق التاريخ المصري.',
      en: 'The ruler credited with uniting Upper and Lower Egypt into one state, and whose name is carved on a stone palette that counts among the most important documents of Egyptian history.'
    },
    body: {
      ar: [
        'نارمر، الذي يعرفه بعض المصادر باسم مينا، حكم في نهاية الألفية الرابعة قبل الميلاد. لوحة نارمر، المكتشفة في هيراكونبوليس سنة ١٨٩٨، تُصوّره بتاج الجنوب وهو يضرب أسيرًا، وبتاج الشمال في الوجه الآخر، وهو ما يُقرأ تقليديًا كإعلان توحيد الوجهين.',
        'المقابر الملكية في أبيدوس، ومنها مقبرة نارمر، كشفت عن أختام وعلامات تشير إلى وجود إدارة مركزية في ذلك العصر المبكر: مخازن، وموظفون، وتجارة مع الشام. أي أن التوحيد لم يكن حدثًا عسكريًا فقط، بل بناء نظام.',
        'وما لا يعرفه أحد بدقة هو تفاصيل التوحيد نفسه: هل كان حربًا واحدة، أم سلسلة ضمّ استمرت أجيالًا؟ النقوش تعطي رموزًا، والحفريات تعطي طبقات، والتفسير يبقى محل نقاش بين علماء المصريات.'
      ],
      en: [
        'Narmer, whom some sources call Menes, ruled at the end of the fourth millennium BCE. The Narmer Palette, found at Hierakonpolis in 1898, shows him in the southern crown striking a captive, and in the northern crown on the other face, traditionally read as a declaration of the unification of the two lands.',
        'The royal tombs at Abydos, including Narmer\u2019s, revealed sealings and marks pointing to a central administration at that early date: storehouses, officials and trade with the Levant. Unification was not only a military event but the building of a system.',
        'What nobody knows precisely is how the unification itself happened: one war, or a process of annexation over generations? Inscriptions give symbols, excavation gives layers, and interpretation remains debated among Egyptologists.'
      ]
    },
    known: {
      ar: { yes: ['نارمر حكم نحو ٣١٠٠ ق.م، ولوحته من هيراكونبوليس.', 'مقبرته في أبيدوس كشفت عن إدارة مركزية وتجارة.', 'لوحة نارمر تُصوّره بتاجي الوجهين.'], no: ['أن تفاصيل التوحيد معروفة يقينًا: النقوش رموز لا سجل.', 'أنه أول ملك في مصر مطلقًا: سبقه حكام من عصر ما قبل الأسرات.', 'أن «مينا» و«نارمر» شخص واحد بلا خلاف بين الباحثين.'] },
      en: { yes: ['Narmer ruled around 3100 BCE, and his palette comes from Hierakonpolis.', 'His tomb at Abydos revealed central administration and trade.', 'The palette shows him in the crowns of both lands.'], no: ['That the details of unification are known with certainty: inscriptions are symbols, not a record.', 'That he was the first ruler of Egypt at all: predynastic rulers preceded him.', 'That Menes and Narmer are certainly the same person.'] }
    },
    src: {
      ar: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, Oxford University Press, 2000.', 'Encyclopaedia Britannica, «Narmer».'],
      en: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, Oxford University Press, 2000.', 'Encyclopaedia Britannica, \u00abNarmer\u00bb.']
    },
    tags: { ar: ['توحيد', 'أبيدوس'], en: ['Unification', 'Abydos'] }
  },
  {
    id: 'k-egy-02', dyn: 'egypt',
    name: { ar: 'زوسر', en: 'Djoser' },
    reign: { ar: 'نحو ٢٦٥٠ ق.م', en: 'c. 2650 BCE' },
    place: { ar: 'سقارة', en: 'Saqqara' },
    intro: {
      ar: 'صاحب أول بناء حجري ضخم في التاريخ: الهرم المدرّج في سقارة، الذي صممه وزيره إمحوتب.',
      en: 'The ruler behind the first monumental stone building in history: the Step Pyramid at Saqqara, designed by his minister Imhotep.'
    },
    body: {
      ar: [
        'زوسر من الأسرة الثالثة، وحكم في منتصف الألفية الثالثة قبل الميلاد. مجمع سقارة الجنزي الذي بناه لم يكن مقبرة فقط، بل مدينة شعائرية كاملة: سور، وساحات، ومقاصير، وهرم مدرّج من ست مصاطب فوق بعضها.',
        'أهمية المجمع أنه أول استخدام واسع للحجر في البناء الملكي بدل الطوب اللبن. هذا التحول التقني هو الذي فتح الطريق لكل ما جاء بعده، حتى الأهرامات الكبرى في الجيزة.',
        'إمحوتب، المهندس والوزير، صار في العصور المتأخرة يُعبد كإله للطب والحكمة، وهي شهرة نادرة لشخص غير ملكي. أما تفاصيل حكم زوسر الإداري فتبقى أقل وضوحًا من آثاره.'
      ],
      en: [
        'Djoser was a Third Dynasty king who ruled in the middle of the third millennium BCE. The funerary complex he built at Saqqara was not only a tomb but a complete ritual city: an enclosure wall, courtyards, chapels, and a stepped pyramid of six mastabas stacked on one another.',
        'The complex matters because it is the first wide use of stone in royal building instead of mudbrick. That technical shift opened the way for everything that followed, up to the great pyramids at Giza.',
        'Imhotep, the minister and architect, came to be worshipped in later periods as a god of medicine and wisdom, a rare fame for a non-royal person. The administrative detail of Djoser\u2019s reign remains far less clear than his monuments.'
      ]
    },
    known: {
      ar: { yes: ['الهرم المدرّج في سقارة من عهده، وتصميمه يُنسب لإمحوتب.', 'المجمع أول استخدام واسع للحجر في البناء الملكي.', 'إمحوتب عُبد لاحقًا كإله للطب والحكمة.'], no: ['أن زوسر هو أول من بنى هرمًا مطلقًا: قبله مقابر ملكية أخرى.', 'أن كل تفاصيل إدارته معروفة.', 'أن إمحوتب كان طبيبًا بالمعنى الحديث: الصفة لاحقة ومتأخرة.'] },
      en: { yes: ['The Step Pyramid at Saqqara is from his reign and is attributed to Imhotep.', 'The complex is the first wide use of stone in royal building.', 'Imhotep was later worshipped as a god of medicine and wisdom.'], no: ['That Djoser built the first pyramid at all: earlier royal tombs exist.', 'That every detail of his administration is known.', 'That Imhotep was a physician in the modern sense: the label is later.'] }
    },
    src: {
      ar: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Encyclopaedia Britannica, «Djoser».'],
      en: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Encyclopaedia Britannica, \u00abDjoser\u00bb.']
    },
    tags: { ar: ['سقارة', 'عمارة'], en: ['Saqqara', 'Architecture'] }
  },
  {
    id: 'k-egy-03', dyn: 'egypt',
    name: { ar: 'خوفو', en: 'Khufu' },
    reign: { ar: 'نحو ٢٥٨٩ – ٢٥٦٦ ق.م', en: 'c. 2589\u20132566 BCE' },
    place: { ar: 'الجيزة', en: 'Giza' },
    intro: {
      ar: 'باني الهرم الأكبر، أكثر ملك مصري ارتبط اسمه ببناء واحد، وأقلهم معرفةً عنه شخصيًا.',
      en: 'The builder of the Great Pyramid, the Egyptian king most tied to a single construction and among the least known personally.'
    },
    body: {
      ar: [
        'خوفو من الأسرة الرابعة، والهرم الأكبر في الجيزة منسوب إليه بلا خلاف. لكن ما نعرفه عن حكمه نفسه قليل: تمثال صغير من العاج عُثر عليه في أبيدوس هو من الصور القليلة المؤكدة له، بارتفاع يقارب سبعة سنتيمترات.',
        'برديات وادي الجرف، المكتشفة سنة ٢٠١٣، غيّرت الصورة: سجلات فرق عمل ونقل حجر جيري من طرة، وتذكر «الفرقة» وتنظيم العمل. ومعها مقابر العمال ومخابز «قرية العمال» جنوب شرق الجيزة، وهي أدلة على عمل منظم لا على سخرة عشوائية.',
        'أما الصورة الشعبية عن طاغية يستهلك شعبه، فمصدرها هيرودوت بعد أكثر من ألفي سنة، وتكررت في الأدب ثم في السينما. الآثار لا تنفي الشدة، لكنها لا تسند الصورة التي بُنيت عليها.'
      ],
      en: [
        'Khufu was a Fourth Dynasty king, and the Great Pyramid at Giza is attributed to him without dispute. What we know of his reign itself is little: a small ivory statuette found at Abydos, about seven centimetres tall, is among the few confirmed images of him.',
        'The Wadi al-Jarf papyri, found in 2013, changed the picture: records of work gangs and the transport of limestone from Tura, naming the gang and the organisation of labour. Alongside them, workers\u2019 tombs and bakeries at the workers\u2019 village south-east of Giza are evidence of organised work rather than random slavery.',
        'The popular image of a tyrant consuming his people comes from Herodotus more than two thousand years later, and was repeated in literature and then cinema. The archaeology does not deny harshness, but it does not support the picture built on it.'
      ]
    },
    known: {
      ar: { yes: ['الهرم الأكبر منسوب إليه، وبُني في القرن السادس والعشرين ق.م.', 'برديات وادي الجرف (٢٠١٣) وثائق إدارية من عهده.', 'مقابر العمال ومخابزهم تدل على تنظيم ورعاية.'], no: ['أن مئات الآلاف من العبيد بنوه: هذا خبر هيرودوت لا نتيجة حفرية.', 'أن صورته الشخصية معروفة: التماثيل المؤكدة له نادرة وصغيرة.', 'أن طريقة رفع الكتل معروفة بالتفصيل: التقنيات العامة واضحة والتفاصيل محل بحث.'] },
      en: { yes: ['The Great Pyramid is attributed to him and was built in the twenty-sixth century BCE.', 'The Wadi al-Jarf papyri (2013) are administrative records from his reign.', 'Workers\u2019 tombs and bakeries show organisation and care.'], no: ['That hundreds of thousands of slaves built it: that is Herodotus, not excavation.', 'That his personal appearance is known: confirmed images of him are rare and small.', 'That the method of raising blocks is known in detail: the general techniques are clear, the details are debated.'] }
    },
    src: {
      ar: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Pierre Tallet, Les papyrus de la mer Rouge, 2017.', 'Encyclopaedia Britannica, «Khufu».'],
      en: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Pierre Tallet, Les papyrus de la mer Rouge, 2017.', 'Encyclopaedia Britannica, \u00abKhufu\u00bb.']
    },
    tags: { ar: ['الجيزة', 'الهرم الأكبر'], en: ['Giza', 'Great Pyramid'] }
  },
  {
    id: 'k-egy-04', dyn: 'egypt',
    name: { ar: 'حتشبسوت', en: 'Hatshepsut' },
    reign: { ar: 'نحو ١٤٧٩ – ١٤٥٨ ق.م', en: 'c. 1479\u20131458 BCE' },
    place: { ar: 'طيبة (الأقصر)', en: 'Thebes (Luxor)' },
    intro: {
      ar: 'امرأة حكمت مصر أكثر من عشرين سنة بلقب «ملك» وزيّه، وأرسلت أسطولًا تجاريًا إلى بلاد بونت.',
      en: 'A woman who ruled Egypt for more than twenty years under the title and dress of king, and sent a trading fleet to the land of Punt.'
    },
    body: {
      ar: [
        'حتشبسوت ابنة تحتمس الأول وزوجة تحتمس الثاني، صارت وصية على تحتمس الثالث ثم تولت الحكم فعليًا. النقوش تصورها بالزي الملكي الكامل واللحية المستعارة، وهو ما يُفهم كنوع من الشرعية الرسمية لا كخداع.',
        'من أعمالها رحلة إلى بلاد بونت وُثّقت على جدران معبدها في الدير البحري، وعادت بحمولات من اللبان والذهب والحيوانات. وأقامت مسلّتين، ورمّمت معابد، وعملت في الكرنك.',
        'بعد موتها أُزيلت صورها وأسماؤها من بعض النقوش في عهد تحتمس الثالث. التفسير الشعبي يقول «انتقام»، لكن الباحثين يرون حملة على ذاكرة نهاية الأسرة أو سياسة رسمية أوسع، لا خصومة شخصية مؤكدة.'
      ],
      en: [
        'Hatshepsut was the daughter of Thutmose I and wife of Thutmose II. She became regent for Thutmose III and then took rule herself. Reliefs show her in full royal dress with the false beard, understood as a form of official legitimacy rather than deception.',
        'Her works include an expedition to Punt recorded on the walls of her temple at Deir el-Bahri, returning with cargoes of frankincense, gold and animals. She raised obelisks, restored temples and worked at Karnak.',
        'After her death her images and names were removed from some inscriptions under Thutmose III. The popular explanation is revenge, but researchers see a campaign against the memory of the dynasty\u2019s end or a broader official policy, not a confirmed personal feud.'
      ]
    },
    known: {
      ar: { yes: ['حكمت نحو ١٤٧٩–١٤٥٨ ق.م وصُورت بالزي الملكي الكامل.', 'أرسلت رحلة إلى بونت ووثّقتها في الدير البحري.', 'أُزيلت صورها من بعض النقوش في عهد تحتمس الثالث.'], no: ['أن تحتمس الثالث ثأر منها شخصيًا بشكل مؤكد.', 'أنها حكمت بلا معارضة داخلية.', 'أن موقع بونت محدد بيقين: الترجيحات تتراوح بين القرن الأفريقي واليمن.'] },
      en: { yes: ['She ruled about 1479\u20131458 BCE and was shown in full royal dress.', 'She sent an expedition to Punt, recorded at Deir el-Bahri.', 'Her images were removed from some inscriptions under Thutmose III.'], no: ['That Thutmose III certainly took personal revenge on her.', 'That she ruled without internal opposition.', 'That the location of Punt is known with certainty: candidates range from the Horn of Africa to Yemen.'] }
    },
    src: {
      ar: ['Joyce Tyldesley, Hatchepsut: The Female Pharaoh, Penguin, 1996.', 'Encyclopaedia Britannica, «Hatshepsut».'],
      en: ['Joyce Tyldesley, Hatchepsut: The Female Pharaoh, Penguin, 1996.', 'Encyclopaedia Britannica, \u00abHatshepsut\u00bb.']
    },
    tags: { ar: ['ملكات', 'الدير البحري'], en: ['Queens', 'Deir el-Bahri'] }
  },
  {
    id: 'k-egy-05', dyn: 'egypt',
    name: { ar: 'رمسيس الثاني', en: 'Ramesses II' },
    reign: { ar: '١٢٧٩ – ١٢١٣ ق.م', en: '1279\u20131213 BCE' },
    place: { ar: 'بر رعمسيس وأبوسمبل', en: 'Pi-Ramesses and Abu Simbel' },
    intro: {
      ar: 'أطول ملوك مصر حكمًا وأكثرهم بناءً للآثار، وصاحب أول معاهدة سلام معروفة في التاريخ.',
      en: 'The longest-reigning and most prolific builder among Egyptian kings, and the ruler behind the earliest known peace treaty.'
    },
    body: {
      ar: [
        'رمسيس الثاني حكم نحو ٦٦ سنة، وترك آثارًا في كل مكان: معابد الكرنك والأقصر، والرامسيوم، وأبوسمبل المنحوت في الصخر، وعاصمته الجديدة بر رعمسيس في الدلتا.',
        'في معركة قادش (١٢٧٤ ق.م) ضد الحيثيين تعرّض لكمين، ونجا بصعوبة، وقدّم المعركة في نقوشه انتصارًا كاملًا. وبعد سنوات، نحو ١٢٥٩ ق.م، وقّع معاة معاهدة مع الملك الحيثي هاتوسيلي الثالث، وهي أقدم معاهدة سلام محفوظة بنصها.',
        'أسلوبه في الدعاية السياسية كان جزءًا من الحكم: نقل عواصم، وبناء بكميات هائلة، ونحت اسمه على آثار أسلافه. وهو نموذج مبكر على أن الصورة الرسمية قد تسبق الوقائع، وأن قراءة النقوش تحتاج مقارنة بمصادر الطرف الآخر.'
      ],
      en: [
        'Ramesses II reigned about 66 years and left monuments everywhere: the temples of Karnak and Luxor, the Ramesseum, Abu Simbel carved in rock, and his new capital Pi-Ramesses in the Delta.',
        'At the Battle of Kadesh (1274 BCE) against the Hittites he was ambushed, barely escaped, and presented the battle in his inscriptions as a complete victory. Years later, around 1259 BCE, he concluded a treaty with the Hittite king Hattusili III, the oldest surviving peace treaty with its text.',
        'His style of political display was part of governing: moving capitals, building at enormous scale, and carving his name on his predecessors\u2019 monuments. He is an early example of official image outrunning events, and of why inscriptions need reading against the other side\u2019s records.'
      ]
    },
    known: {
      ar: { yes: ['حكم نحو ٦٦ سنة (١٢٧٩–١٢١٣ ق.م).', 'معركة قادش ١٢٧٤ ق.م، ومعاهدة مع هاتوسيلي الثالث نحو ١٢٥٩ ق.م.', 'بنى أبوسمبل والرامسيوم وعاصمته في الدلتا.'], no: ['أنه انتصر في قادش نصرًا حاسمًا: النقوش الحيثية تصف الأمر بشكل مختلف.', 'أن كل بناء باسمه بناه هو: نحت أسماءه على آثار أسلافه موثق.', 'أن عدد أبنائه المذكور في الروايات دقيق.'] },
      en: { yes: ['He reigned about 66 years (1279\u20131213 BCE).', 'Kadesh was in 1274 BCE, and the treaty with Hattusili III around 1259 BCE.', 'He built Abu Simbel, the Ramesseum and his Delta capital.'], no: ['That he won a decisive victory at Kadesh: Hittite records describe it differently.', 'That every monument bearing his name was built by him: re-carving predecessors\u2019 work is documented.', 'That the number of his children given in popular accounts is accurate.'] }
    },
    src: {
      ar: ['Kenneth Kitchen, Pharaoh Triumphant: The Life and Times of Ramesses II, 1982.', 'Encyclopaedia Britannica, «Ramses II».'],
      en: ['Kenneth Kitchen, Pharaoh Triumphant: The Life and Times of Ramesses II, 1982.', 'Encyclopaedia Britannica, \u00abRamses II\u00bb.']
    },
    tags: { ar: ['قادش', 'أبوسمبل'], en: ['Kadesh', 'Abu Simbel'] }
  },
  {
    id: 'k-egy-06', dyn: 'egypt',
    name: { ar: 'كليوباترا السابعة', en: 'Cleopatra VII' },
    reign: { ar: '٥١ – ٣٠ ق.م', en: '51\u201330 BCE' },
    place: { ar: 'الإسكندرية', en: 'Alexandria' },
    intro: {
      ar: 'آخر ملوك مصر البطالمة، وسياسية حاولت أن تحفظ مملكة صغيرة بين إمبراطوريات كبيرة.',
      en: 'The last of the Ptolemaic rulers of Egypt, a politician who tried to preserve a small kingdom among great empires.'
    },
    body: {
      ar: [
        'كليوباترا من الأسرة البطلمية المقدونية، لا من المصريين القدماء كما يُظن شائعًا. حكمت من ٥١ ق.م، وعرفت بلغات عدة بحسب المصادر القديمة، وأدارت صراعًا داخليًا على العرش ثم صراعًا أكبر مع رومة.',
        'تحالفت مع يوليوس قيصر، ثم مع أنطونيوس. وبعد الهزيمة في أكتيفيوم سنة ٣١ ق.م دخل أوكتافيوس مصر سنة ٣٠ ق.م، ومات أنطونيوس، وماتت هي بعد ذلك، وصارت مصر ولاية رومانية.',
        'رواية الأفعى السامة الشهيرة ترد عند بلوتارخوس وديو كاسيوس، وليست مؤكدة. وصورتها في المصادر الرومانية متأثرة بالدعاية ضد أنطونيوس، وهو ما يجعل قراءتها كسيرة شخصية أمرًا يحتاج حذرًا.'
      ],
      en: [
        'Cleopatra was of the Macedonian Ptolemaic dynasty, not an ancient Egyptian as is often assumed. She ruled from 51 BCE, spoke several languages according to ancient sources, and managed an internal struggle for the throne and then a larger struggle with Rome.',
        'She allied with Julius Caesar, then with Antony. After defeat at Actium in 31 BCE Octavian entered Egypt in 30 BCE, Antony died, she died soon after, and Egypt became a Roman province.',
        'The famous snake story appears in Plutarch and Cassius Dio and is unconfirmed. Her image in Roman sources is shaped by propaganda against Antony, which makes reading it as a personal biography something that needs caution.'
      ]
    },
    known: {
      ar: { yes: ['حكمت مصر ٥١–٣٠ ق.م، وهي من البطالمة المقدونيين.', 'تحالفت مع قيصر ثم أنطونيوس، وهُزما في أكتيفيوم ٣١ ق.م.', 'مصر صارت ولاية رومانية سنة ٣٠ ق.م.'], no: ['أنها مصرية الأصل.', 'أن موتها بالأفعى مؤكد علميًا.', 'أن صورتها في المصادر الرومانية محايدة.'] },
      en: { yes: ['She ruled Egypt 51\u201330 BCE and was of the Macedonian Ptolemies.', 'She allied with Caesar then Antony, and they were defeated at Actium in 31 BCE.', 'Egypt became a Roman province in 30 BCE.'], no: ['That she was Egyptian by origin.', 'That her death by snake is scientifically established.', 'That her image in Roman sources is neutral.'] }
    },
    src: {
      ar: ['Stacy Schiff, Cleopatra: A Life, Little, Brown, 2010.', 'Encyclopaedia Britannica, «Cleopatra VII».'],
      en: ['Stacy Schiff, Cleopatra: A Life, Little, Brown, 2010.', 'Encyclopaedia Britannica, \u00abCleopatra VII\u00bb.']
    },
    tags: { ar: ['البطالمة', 'الإسكندرية'], en: ['Ptolemies', 'Alexandria'] }
  }
];
