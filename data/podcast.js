/* التاريخ يروي — بودكاست: حلقات صوتية
   كل حلقة مرتبطة بحكاية من الموقع. الحقل audio يبقى null لحد ما يُولَّد ملف الصوت،
   وساعتها يُكتب المسار هنا (مثال: './audio/ep01.mp3') فتُشغَّل الحلقة من الملف مباشرة.
   لو مفيش ملف، الموقع بيقرأ الحلقة بصوت الجهاز (Web Speech API) على المتصفحات الداعمة. */
window.PODCAST = [
  { id: 'ep01', story: 'as01', mins: 4, dur: 248, audio: './audio/ep01-algenib-v2.mp3',
    t: 'كيف بُنيت الأهرامات؟', te: 'How were the pyramids built?',
    d: 'حلقة عن أكبر بناء حجري في العالم القديم: الأيدي التي رفعته، والبرديات التي كشفت كيف نُقل الحجر.',
    de: 'The largest stone structure of the ancient world: the hands that raised it, and the papyri that show how the stone moved.' },
  { id: 'ep02', story: 'qa09', mins: 4, dur: 233, audio: './audio/ep02-algenib-v2.mp3',
    t: 'مملكة سبأ وسد مأرب', te: 'Sheba and the dam of Marib',
    d: 'حكاية مملكة قامت على اللبان والماء، وسد عظيم حوّل الصحراء إلى أرض خضراء ثم انهار.',
    de: 'A kingdom built on frankincense and water, and a great dam that turned desert into farmland before it failed.' },
  { id: 'ep03', story: 'is02', mins: 4, dur: 266, audio: './audio/ep03-algenib-v2.mp3',
    t: 'صحيفة المدينة', te: 'The Constitution of Medina',
    d: 'أول وثيقة تنظم العلاقة بين جماعات مختلفة في مدينة واحدة، وما تقوله نصوصها عن العيش المشترك.',
    de: 'An early document organising relations between communities in one city, and what its text says about living together.' },
  { id: 'ep04', story: 'hu01', mins: 4, dur: 226, audio: './audio/ep04-algenib-v2.mp3',
    t: 'حطين: يوم استُعيدت القدس', te: 'Hattin: the day Jerusalem was recovered',
    d: 'كيف حُسمت معركة في يوم حار عند قرني حطين، وبعدها بأشهر دخل صلاح الدين القدس.',
    de: 'How a battle on a hot day at the Horns of Hattin was decided, and how Jerusalem was entered months later.' },
  { id: 'ep05', story: 'mu09', mins: 4, dur: 265, audio: './audio/ep05-algenib-v2.mp3',
    t: 'صلاح الدين: من تكريت إلى القدس', te: 'Saladin: from Tikrit to Jerusalem',
    d: 'قائد وحّد مصر والشام، ودخل القدس بغير مذبحة، ومات ولا يملك ما يكفي لجنازته.',
    de: 'A leader who united Egypt and Syria, entered Jerusalem without a massacre, and died without enough for his own funeral.' },
  { id: 'ep06', story: 'ik01', mins: 4, dur: 239, audio: './audio/ep06-algenib-v2.mp3',
    t: 'الورق: من الصين إلى بغداد', te: 'Paper: from China to Baghdad',
    d: 'تقنية صغيرة غيّرت مصير المعرفة: كيف انتقل الورق من الصين إلى سمرقند وبغداد ثم إلى أوروبا.',
    de: 'A small technology that changed the fate of knowledge: how paper travelled from China to Samarkand, Baghdad and Europe.' },
  { id: 'ep07', story: 'w01', mins: 4, dur: 246, audio: './audio/ep07-algenib-v2.mp3',
    t: 'سقوط رومة: نهاية أم تحول؟', te: 'The fall of Rome: end or transformation?',
    d: 'لم ينهار العالم في يوم واحد. حلقة عن أبطأ انهيار في التاريخ وأكثرها سوء فهم.',
    de: 'The world did not collapse in a day. An episode on the slowest collapse in history, and the most misunderstood.' },
  { id: 'ep08', story: 'ha09', mins: 4, dur: 222, audio: './audio/ep08-algenib-v2.mp3',
    t: 'سقوط جدار برلين', te: 'The fall of the Berlin Wall',
    d: 'جدار قسّم مدينة ٢٨ سنة، وسقط في ليلة بسبب مؤتمر صحافي متعجل وضغط شعبي.',
    de: 'A wall that divided a city for 28 years, and fell in one night to a hasty press conference and popular pressure.' }
];
