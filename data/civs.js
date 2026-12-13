/* التاريخ يروي — موسوعة الحضارات
   كل حضارة: span، region، rise، achievements، fall، known، src — بالعربي والإنجليزي. */
window.CIVS = [
  {
    id: 'c-egypt',
    name: { ar: 'الحضارة المصرية القديمة', en: 'Ancient Egyptian civilisation' },
    span: { ar: 'نحو ٣١٠٠ ق.م – ٣٠ ق.م', en: 'c. 3100 BCE \u2013 30 BCE' },
    region: { ar: 'وادي النيل', en: 'The Nile valley' },
    intro: {
      ar: 'حضارة قامت على نهر واحد، واستمرت نحو ثلاثة آلاف سنة، وتركت أضخم آثار حجرية صنعها الإنسان القديم.',
      en: 'A civilisation built on one river that lasted some three thousand years and left the largest stone monuments of the ancient world.'
    },
    rise: {
      ar: 'قامت على الزراعة المروية بعد تنظيم فيضان النيل، وبتوحيد الوجهين في دولة مركزية واحدة حول ٣١٠٠ ق.م، ظهرت الكتابة الهيروغليفية والإدارة والمخازن والجيش.',
      en: 'It grew from irrigated farming after the Nile flood was organised, and with the unification of the two lands into one central state around 3100 BCE came hieroglyphic writing, administration, storehouses and an army.'
    },
    achievements: {
      ar: [
        'الهيروغليفية ونظام كتابة كامل، وبرديات طبية ورياضية.',
        'الأهرامات والمعابد والمقابر المنحوتة، وهندسة دقيقة في التوجيه والبناء.',
        'تقويم سنوي قائم على النيل، وطب جراحي موثق في برديات.',
        'إدارة دولة مركزية بمخازن وضرائب وتجارة خارجية.'
      ],
      en: [
        'Hieroglyphs and a full writing system, with medical and mathematical papyri.',
        'Pyramids, temples and rock-cut tombs, with precise engineering and orientation.',
        'An annual calendar based on the Nile, and surgical medicine documented in papyri.',
        'A central state administration with storehouses, taxes and foreign trade.'
      ]
    },
    fall: {
      ar: 'تراجعت بعد عصور الازدهار بسبب غزوات واضطرابات داخلية وضعف مركزي، ثم حكمها الفرس ثم الإسكندر ثم البطالمة، وانتهت كدولة مستقلة سنة ٣٠ ق.م بتحولها إلى ولاية رومانية.',
      en: 'It declined after its flourishing periods through invasions, internal disorder and weak central power, was ruled by the Persians, then Alexander, then the Ptolemies, and ended as an independent state in 30 BCE when it became a Roman province.'
    },
    known: {
      ar: { yes: ['قامت حول ٣١٠٠ ق.م واستمرت حتى ٣٠ ق.م.', 'من إنجازاتها الكتابة والهندسة والطب والتقويم.', 'انتهت دولة مستقلة سنة ٣٠ ق.م.'], no: ['أنها حضارة واحدة ثابتة ثلاثة آلاف سنة: مرت بعصور وتغيرات كبرى.', 'أن الأهرامات بُنيت بالسخرة العشوائية كما في الروايات الشعبية.', 'أن تأثيرها انتهى سنة ٣٠ ق.م: استمر في الفن واللغة القبطية.' ] },
      en: { yes: ['It arose around 3100 BCE and lasted until 30 BCE.', 'Its achievements include writing, engineering, medicine and the calendar.', 'It ended as an independent state in 30 BCE.'], no: ['That it was one unchanging civilisation for three thousand years: it passed through major periods and changes.', 'That the pyramids were built by random slave labour as popular accounts say.', 'That its influence ended in 30 BCE: it continued in art and the Coptic language.'] }
    },
    src: {
      ar: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Encyclopaedia Britannica, «Ancient Egypt».'],
      en: ['Ian Shaw (ed.), The Oxford History of Ancient Egypt, 2000.', 'Encyclopaedia Britannica, \u00abAncient Egypt\u00bb.']
    },
    tags: { ar: ['النيل', 'الأهرامات'], en: ['Nile', 'Pyramids'] }
  },
  {
    id: 'c-sumer',
    name: { ar: 'حضارة سومر', en: 'Sumerian civilisation' },
    span: { ar: 'نحو ٤٥٠٠ – ٢٠٠٠ ق.م', en: 'c. 4500\u20132000 BCE' },
    region: { ar: 'جنوب العراق بين دجلة والفرات', en: 'Southern Iraq between the Tigris and Euphrates' },
    intro: {
      ar: 'أولى الحضارات التي عرفنا عنها مدنًا وكتابة وقوانين: سومر في جنوب العراق.',
      en: 'The first civilisation for which we know cities, writing and laws: Sumer in southern Iraq.'
    },
    rise: {
      ar: 'بعد استقرار الزراعة المروية في السهول الطينية، ظهرت مدن مثل أوروك وأور ولجش، مع معابد كبيرة ومخازن وإدارة. وبحلول ٣٢٠٠ ق.م تقريبًا ظهرت الكتابة المسمارية لأغراض حسابية وإدارية.',
      en: 'After irrigated farming settled on the clay plains, cities such as Uruk, Ur and Lagash appeared with large temples, storehouses and administration. By around 3200 BCE cuneiform writing appeared for accounting and administration.'
    },
    achievements: {
      ar: [
        'الكتابة المسمارية، وهي من أقدم أنظمة الكتابة المعروفة.',
        'مدن مخططة بأسوار ومعابد وقنوات، ونظام ري واسع.',
        'أقدم القوانين المكتوبة المعروفة، ومنها قانون أورنمو.',
        'أدب ملحمي، ومنه ملحمة جلجامش، ورياضيات حسابية.'
      ],
      en: [
        'Cuneiform writing, among the oldest known writing systems.',
        'Planned cities with walls, temples and canals, and a wide irrigation system.',
        'The oldest known written laws, including the Code of Ur-Nammu.',
        'Epic literature, including Gilgamesh, and computational mathematics.'
      ]
    },
    fall: {
      ar: 'ضعفت المدن السومرية بسبب صراعات داخلية وتغيرات في مجاري الأنهار وتملّح الأرض، ثم ضمّها سرجون الأكدي إلى دولة أكد في القرن الثالث والعشرين ق.م، وانتهت آخر دولها الكبرى (أور الثالثة) نحو ٢٠٠٤ ق.م.',
      en: 'The Sumerian cities weakened through internal conflict, changes in river courses and soil salinity, then Sargon of Akkad annexed them into the Akkadian state in the twenty-third century BCE, and the last great Sumerian state (Ur III) ended around 2004 BCE.'
    },
    known: {
      ar: { yes: ['سومر في جنوب العراق، ومدنها أوروك وأور ولجش.', 'الكتابة المسمارية ظهرت نحو ٣٢٠٠ ق.م.', 'قانون أورنمو من أقدم القوانين المكتوبة.'], no: ['أن السومريين «اخترعوا» كل شيء مطلقًا: سبقتهم ثقافات ووصلت إليهم مؤثرات.', 'أن سقوطهم كان بسبب واحد.', 'أن ملحمة جلجامش تصوير تاريخي دقيق لشخصية واحدة: فيها أسطوري.' ] },
      en: { yes: ['Sumer was in southern Iraq, with the cities of Uruk, Ur and Lagash.', 'Cuneiform appeared around 3200 BCE.', 'The Code of Ur-Nammu is among the oldest written laws.'], no: ['That the Sumerians invented everything: earlier cultures preceded them and influences reached them.', 'That their fall had a single cause.', 'That the Gilgamesh epic is an accurate historical portrait of one person: it contains myth.'] }
    },
    src: {
      ar: ['Encyclopaedia Britannica, «Sumer».', 'Samuel Noah Kramer, The Sumerians: Their History, Culture, and Character, University of Chicago Press, 1963.'],
      en: ['Encyclopaedia Britannica, \u00abSumer\u00bb.', 'Samuel Noah Kramer, The Sumerians: Their History, Culture, and Character, University of Chicago Press, 1963.']
    },
    tags: { ar: ['الرافدين', 'المسمارية'], en: ['Mesopotamia', 'Cuneiform'] }
  },
  {
    id: 'c-persia',
    name: { ar: 'الإمبراطورية الأخمينية', en: 'The Achaemenid empire' },
    span: { ar: '٥٥٠ – ٣٣٠ ق.م', en: '550\u2013330 BCE' },
    region: { ar: 'الهضبة الإيرانية وبلاد الرافدين والأناضول ومصر', en: 'The Iranian plateau, Mesopotamia, Anatolia and Egypt' },
    intro: {
      ar: 'أكبر إمبراطورية عرفها العالم القديم قبل الإسكندر، وأول من حكم بالولايات والقوانين العامة.',
      en: 'The largest empire the ancient world knew before Alexander, and the first to rule through provinces and general law.'
    },
    rise: {
      ar: 'بدأت بكورش الكبير الذي أسقط مملكة مادي ثم بابل سنة ٥٣٩ ق.م، ووسّعها داريوس الأول بتنظيم الولايات (المرزبانيات) وببناء الطريق الملكي وشبكة البريد والضرائب.',
      en: 'It began with Cyrus the Great, who overcame the Medes and then Babylon in 539 BCE, and was expanded by Darius I through the organisation of provinces (satrapies), the Royal Road, a postal network and taxation.'
    },
    achievements: {
      ar: [
        'تنظيم إداري بالولايات والمرازبة والضرائب المنتظمة.',
        'الطريق الملكي وشبكة بريد تُعد من أوائل شبكات الاتصال الحكومية.',
        'تسامح مع الأديان المحلية، وهو ما وثّق في أسطوانة كورش.',
        'عمارة ضخمة في برسبوليس وسوسة، ونقوش ثلاثية اللغات.'
      ],
      en: [
        'Administrative organisation through satrapies, governors and regular taxation.',
        'The Royal Road and a postal network counted among the earliest state communication systems.',
        'Tolerance of local religions, documented on the Cyrus Cylinder.',
        'Monumental architecture at Persepolis and Susa, and trilingual inscriptions.'
      ]
    },
    fall: {
      ar: 'هزمها الإسكندر المقدوني في ثلاث معارك كبرى، ودخل برسبوليس سنة ٣٣٠ ق.م. لكن أثرها الإداري بقي: كثير من ممارسات الدولة الفارسية انتقلت إلى السلوقيين ثم إلى الروم والساسانيين.',
      en: 'Alexander of Macedon defeated it in three major battles and entered Persepolis in 330 BCE. Its administrative legacy remained: many Persian state practices passed to the Seleucids and then to Rome and the Sasanians.'
    },
    known: {
      ar: { yes: ['قامت ٥٥٠ ق.م وسقطت ٣٣٠ ق.م.', 'نظّمت الولايات والضرائب والطرق والبريد.', 'أسطوانة كورش وثّقت سياسة التسامح الديني.'], no: ['أنها كانت إمبراطورية استبدادية بلا إدارة محلية.', 'أن كورش هو من بنى برسبوليس: البناء الأكبر في عهد داريوس وخلفائه.', 'أن الإسكندر أنهى كل أثر فارسي.'] },
      en: { yes: ['It arose in 550 BCE and fell in 330 BCE.', 'It organised provinces, taxes, roads and a postal system.', 'The Cyrus Cylinder documented a policy of religious tolerance.'], no: ['That it was a despotic empire with no local administration.', 'That Cyrus built Persepolis: the main construction was under Darius and his successors.', 'That Alexander ended all Persian influence.'] }
    },
    src: {
      ar: ['Encyclopaedia Britannica, «Achaemenian dynasty».', 'Pierre Briant, From Cyrus to Alexander: A History of the Persian Empire, Eisenbrauns, 2002.'],
      en: ['Encyclopaedia Britannica, \u00abAchaemenian dynasty\u00bb.', 'Pierre Briant, From Cyrus to Alexander: A History of the Persian Empire, Eisenbrauns, 2002.']
    },
    tags: { ar: ['كورش', 'داريوس'], en: ['Cyrus', 'Darius'] }
  },
  {
    id: 'c-rome',
    name: { ar: 'الحضارة الرومانية', en: 'Roman civilisation' },
    span: { ar: '٧٥٣ ق.م – ٤٧٦ م (الغرب)', en: '753 BCE \u2013 476 CE (the west)' },
    region: { ar: 'إيطاليا ثم حوض المتوسط', en: 'Italy, then the Mediterranean basin' },
    intro: {
      ar: 'من مدينة على سبعة تلال إلى إمبراطورية تحكم من بريطانيا إلى مصر، وترك قانونًا ما زال أثره في قوانين العالم.',
      en: 'From a city on seven hills to an empire ruling from Britain to Egypt, leaving a legal tradition still present in the world\u2019s law.'
    },
    rise: {
      ar: 'بدأت مدينة ثم جمهورية سنة ٥٠٩ ق.م بمؤسسات مثل مجلس الشيوخ والقناصل، واتسعت بالحروب والتحالفات حتى سيطرت على المتوسط بعد هزيمة قرطاج. ثم تحولت إلى إمبراطورية في عهد أوغسطس سنة ٢٧ ق.م.',
      en: 'It began as a city, then a republic in 509 BCE with institutions such as the senate and consuls, expanding through war and alliance until it controlled the Mediterranean after the defeat of Carthage. It became an empire under Augustus in 27 BCE.'
    },
    achievements: {
      ar: [
        'القانون الروماني، وأساس كثير من الأنظمة القانونية الحديثة.',
        'الطرق والقنوات والحمامات والمباني العامة، وشبكة مدن متصلة.',
        'نظام المواطنة المتدرج الذي وسّع الاندماج في الإمبراطورية.',
        'اللغة اللاتينية وآدابها، ونقل المعرفة اليونانية إلى أوروبا.'
      ],
      en: [
        'Roman law, a foundation of many modern legal systems.',
        'Roads, aqueducts, baths and public buildings, and a connected network of cities.',
        'A graded citizenship that widened integration in the empire.',
        'Latin language and literature, and the transmission of Greek knowledge to Europe.'
      ]
    },
    fall: {
      ar: 'تراجع الغرب بسبب أزمات اقتصادية وضغط على الحدود ودخول قبايل جرمانية في الجيش وانقسام الإمبراطورية سنة ٣٩٥ م، وسقط آخر إمبراطور غربي سنة ٤٧٦ م. أما الشرق فاستمر في القسطنطينية حتى ١٤٥٣ م.',
      en: 'The west declined through economic crisis, frontier pressure, Germanic tribes entering the army and the division of the empire in 395 CE, and the last western emperor fell in 476 CE. The east continued in Constantinople until 1453 CE.'
    },
    known: {
      ar: { yes: ['الجمهورية ٥٠٩ ق.م والإمبراطورية ٢٧ ق.م.', 'القانون الروماني أثّر في القوانين الحديثة.', 'سقوط الغرب ٤٧٦ م، واستمرار الشرق حتى ١٤٥٣ م.'], no: ['أن رومة سقطت في يوم واحد.', 'أن كل تراثها اختفى: اللغة والقانون والمدن بقيت.', 'أن «البرابرة» كانوا خارج الجيش الروماني: كثير منهم كانوا داخله.'] },
      en: { yes: ['The republic in 509 BCE and the empire in 27 BCE.', 'Roman law influenced modern legal systems.', 'The west fell in 476 CE, while the east lasted until 1453 CE.'], no: ['That Rome fell in a single day.', 'That all its heritage vanished: language, law and cities remained.', 'That the barbarians were outside the Roman army: many were inside it.'] }
    },
    src: {
      ar: ['Encyclopaedia Britannica, «Ancient Rome».', 'Mary Beard, SPQR: A History of Ancient Rome, Profile Books, 2015.'],
      en: ['Encyclopaedia Britannica, \u00abAncient Rome\u00bb.', 'Mary Beard, SPQR: A History of Ancient Rome, Profile Books, 2015.']
    },
    tags: { ar: ['الجمهورية', 'القانون'], en: ['Republic', 'Law'] }
  }
];
