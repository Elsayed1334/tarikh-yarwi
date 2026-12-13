/* التاريخ يروي — ملف الحروب: الدفعة الثانية (الحروب الحديثة)
   تُضاف إلى window.WARS. حقول إضافية: losses (الخسائر) و timeline (سنة بسنة). */
(function () {
  var more = [
    {
      id: 'w-ww1',
      name: { ar: 'الحرب العالمية الأولى', en: 'The First World War' },
      years: { ar: '١٩١٤ – ١٩١٨ م', en: '1914\u20131918' },
      place: {
        ar: 'أوروبا أساسًا، ثم الشرق الأوسط وأفريقيا وآسيا والمحيطات',
        en: 'Mainly Europe, then the Middle East, Africa, Asia and the oceans'
      },
      parties: {
        ar: ['الحلفاء: فرنسا وبريطانيا وروسيا (ثم إيطاليا والولايات المتحدة واليابان وغيرها)', 'القوى المركزية: ألمانيا والنمسا-المجر والدولة العثمانية وبلغاريا'],
        en: ['The Allies: France, Britain and Russia, later Italy, the United States, Japan and others', 'The Central Powers: Germany, Austria-Hungary, the Ottoman state and Bulgaria']
      },
      cause: {
        ar: 'اغتيال ولي عهد النمسا في سراييفو كان الشرارة، لكن الأرض كانت مهيأة: تحالفات متصلبة، وسباق تسلح بحري، وتنافس استعماري، وقوميات متصاعدة في البلقان.',
        en: 'The assassination of the Austrian heir in Sarajevo was the spark, but the ground was ready: rigid alliances, a naval arms race, colonial rivalry and rising nationalism in the Balkans.'
      },
      result: {
        ar: 'هزيمة القوى المركزية وهدنة ١١ نوفمبر ١٩١٨، ثم معاهدات فرساي وغيرها. أسقطت الحرب أربع إمبراطوريات (الألمانية والنمساوية-المجرية والروسية والعثمانية)، وأعادت رسم خرائط الشرق الأوسط، ومهّدت للحرب الثانية.',
        en: 'Defeat of the Central Powers and the armistice of 11 November 1918, then Versailles and other treaties. The war brought down four empires (German, Austro-Hungarian, Russian and Ottoman), redrew the Middle East and paved the way for the second war.'
      },
      losses: {
        ar: 'تقديرات الباحثين: نحو ١٧ مليون قتيل (بينهم نحو ٩ إلى ١٠ ملايين عسكري) ونحو ٢٠ مليون جريح، وأعداد كبيرة من المدنيين بسبب المجاعات والأوبئة.',
        en: 'Scholarly estimates: about 17 million dead (some 9 to 10 million military) and about 20 million wounded, with many civilian deaths from famine and disease.'
      },
      timeline: {
        ar: [
          { y: '١٩١٤', t: 'اغتيال فرانز فرديناند في ٢٨ يونيو، ثم إعلان النمسا الحرب على صربيا في ٢٨ يوليو، فدخلت ألمانيا وروسيا وفرنسا وبريطانيا. بعد معركة المارن توقف الزحف الألماني، وبدأت حرب الخنادق. ودخلت الدولة العثمانية الحرب في نهاية العام.' },
          { y: '١٩١٥', t: 'حملة غاليبولي على مضيق الدردنيل وفشلها، ودخول إيطاليا مع الحلفاء، وأول استخدام واسع للغاز السام في إبرس، وغرق لوسيتانيا في مايو، وبداية عمليات التهجير بحق الأرمن في الدولة العثمانية.' },
          { y: '١٩١٦', t: 'معركتا فيردان والسوم، وهما من أعنف معارك الحرب، ومعركة جوتلاند البحرية، وبداية الثورة العربية الكبرى في الحجاز في يونيو.' },
          { y: '١٩١٧', t: 'دخول الولايات المتحدة في أبريل بعد الحرب البحرية غير المقيدة، والثورة الروسية في فبراير ثم أكتوبر، وانسحاب روسيا من القتال عمليًا في نهاية العام.' },
          { y: '١٩١٨', t: 'هجوم ألماني ربيعي أخير ثم انهياره، وهجوم المئة يوم للحلفاء، وانهيار الجبهات العثمانية والنمساوية، ثم الهدنة في ١١ نوفمبر.' }
        ],
        en: [
          { y: '1914', t: 'Franz Ferdinand was assassinated on 28 June, Austria declared war on Serbia on 28 July, and Germany, Russia, France and Britain entered. After the Marne the German advance stopped and trench war began. The Ottoman state joined at the end of the year.' },
          { y: '1915', t: 'The Gallipoli campaign on the Dardanelles failed, Italy joined the Allies, poison gas was used widely at Ypres for the first time, the Lusitania was sunk in May, and the deportations of Armenians in the Ottoman state began.' },
          { y: '1916', t: 'Verdun and the Somme, among the war\u2019s most violent battles, the naval battle of Jutland, and the start of the Arab Revolt in the Hijaz in June.' },
          { y: '1917', t: 'The United States entered in April after unrestricted submarine warfare, the Russian revolutions of February and October followed, and Russia effectively left the fighting by the end of the year.' },
          { y: '1918', t: 'A final German spring offensive that collapsed, the Allies\u2019 Hundred Days, the collapse of the Ottoman and Austro-Hungarian fronts, and the armistice on 11 November.' }
        ]
      },
      body: {
        ar: [
          'الحرب بدأت كأزمة بلقانية وانتهت كحرب عالمية. السبب في ذلك أن التحالفات كانت تجرّ بعضها: تعبئة روسيا جرّت ألمانيا، وحرب ألمانيا على فرنسا جرّت بريطانيا، ودخول العثمانيين فتح جبهات في الشرق.',
          'الجبهة الغربية تحولت إلى خنادق من بحر الشمال إلى سويسرا، وحُسمت فيها معارك بمئات الآلاف من القتلى دون تغيير كبير في الخط. وفي الشرق، تفككت الإمبراطوريات: الروسية بالثورة، والعثمانية بالحرب والثورات العربية.',
          'النتيجة السياسية كانت أوسع من العسكرية: معاهدات ١٩١٩-١٩٢٠ أعادت رسم أوروبا والشرق الأوسط بوعود متعارضة، وشروطها القاسية على ألمانيا صارت مادة سياسية استُخدمت لاحقًا. ولهذا يدرس المؤرخون الحربين معًا كعقد واحد من الأزمة.'
        ],
        en: [
          'The war began as a Balkan crisis and ended as a world war. The reason is that the alliances pulled each other in: Russian mobilisation pulled in Germany, Germany\u2019s war on France pulled in Britain, and the Ottoman entry opened fronts in the east.',
          'The western front became trenches from the North Sea to Switzerland, where battles costing hundreds of thousands of lives changed the line very little. In the east the empires came apart: Russia through revolution, the Ottoman state through war and the Arab revolts.',
          'The political result was wider than the military one: the treaties of 1919\u20131920 redrew Europe and the Middle East with conflicting promises, and the harsh terms imposed on Germany became political material used later. That is why historians study the two wars together as one long crisis.'
        ]
      },
      known: {
        ar: { yes: ['بدأت ١٩١٤ وانتهت بالهدنة في ١١ نوفمبر ١٩١٨.', 'أسقطت أربع إمبراطوريات وأعادت رسم الشرق الأوسط.', 'الخسائر البشرية بالملايين، والتقديرات تتفاوت.'], no: ['أن الاغتيال وحده سبب الحرب.', 'أن ألمانيا كانت الطرف الوحيد المسؤول.', 'أن أعداد القتلى معروفة بدقة: التقديرات تتفاوت بين المصادر.'] },
        en: { yes: ['It began in 1914 and ended with the armistice of 11 November 1918.', 'It brought down four empires and redrew the Middle East.', 'Human losses ran into millions, with varying estimates.'], no: ['That the assassination alone caused the war.', 'That Germany was the only responsible party.', 'That the death toll is known precisely: estimates vary between sources.'] }
      },
      src: {
        ar: ['Christopher Clark, The Sleepwalkers, Harper, 2012.', 'Hew Strachan, The First World War, Viking, 2003.', 'Encyclopaedia Britannica, «World War I».'],
        en: ['Christopher Clark, The Sleepwalkers, Harper, 2012.', 'Hew Strachan, The First World War, Viking, 2003.', 'Encyclopaedia Britannica, \u00abWorld War I\u00bb.']
      },
      tags: { ar: ['حرب عالمية', 'أوروبا', 'الشرق الأوسط'], en: ['World war', 'Europe', 'Middle East'] }
    },
    {
      id: 'w-ww2',
      name: { ar: 'الحرب العالمية الثانية', en: 'The Second World War' },
      years: { ar: '١٩٣٩ – ١٩٤٥ م', en: '1939\u20131945' },
      place: {
        ar: 'أوروبا والمحيط الهادئ وشمال أفريقيا والشرق الأوسط وآسيا',
        en: 'Europe, the Pacific, North Africa, the Middle East and Asia'
      },
      parties: {
        ar: ['الحلفاء: بريطانيا وفرنسا (ثم الاتحاد السوفيتي والولايات المتحدة والصين وغيرها)', 'المحور: ألمانيا وإيطاليا واليابان وحلفاؤهم'],
        en: ['The Allies: Britain and France, later the Soviet Union, the United States, China and others', 'The Axis: Germany, Italy, Japan and their allies']
      },
      cause: {
        ar: 'صعود أنظمة توسعية بعد أزمة اقتصادية عالمية وشروط تسوية قاسية بعد الحرب الأولى، ثم غزو بولندا في سبتمبر ١٩٣٩ وتوسع اليابان في آسيا.',
        en: 'The rise of expansionist regimes after a global economic crisis and harsh settlement terms from the first war, then the invasion of Poland in September 1939 and Japanese expansion in Asia.'
      },
      result: {
        ar: 'هزيمة المحور واستسلام ألمانيا في مايو ١٩٤٥ واليابان في سبتمبر ١٩٤٥، وتأسيس الأمم المتحدة، وبداية الحرب الباردة، وانتهاء عصر الإمبراطوريات الأوروبية تدريجيًا.',
        en: 'Defeat of the Axis with Germany surrendering in May 1945 and Japan in September 1945, the founding of the United Nations, the start of the Cold War, and the gradual end of the European empires.'
      },
      losses: {
        ar: 'تقديرات شائعة: بين ٧٠ و٨٥ مليون قتيل، معظمهم مدنيون، والاتحاد السوفيتي وحده بنحو ٢٧ مليونًا. الأرقام تتفاوت كثيرًا بين المصادر وتُذكر دائمًا كتقديرات.',
        en: 'Common estimates: between 70 and 85 million dead, most of them civilians, with the Soviet Union alone at about 27 million. The figures vary widely between sources and are always given as estimates.'
      },
      timeline: {
        ar: [
          { y: '١٩٣٩', t: 'غزو ألمانيا لبولندا في ١ سبتمبر، وإعلان بريطانيا وفرنسا الحرب، وتقسيم بولندا مع الاتحاد السوفيتي.' },
          { y: '١٩٤٠', t: 'اجتياح الدنمارك والنرويج والبلاد المنخفضة وسقوط فرنسا في يونيو، ثم معركة بريطانيا الجوية وفشل الغزو.' },
          { y: '١٩٤١', t: 'عملية بارباروسا على الاتحاد السوفيتي في يونيو، وهجوم بيرل هاربر في ديسمبر ودخول الولايات المتحدة، وبداية الهولوكوست المنظم.' },
          { y: '١٩٤٢', t: 'معركة ميدواي، ومعركة العلمين، وبداية حصار ستالينغراد، وهي السنة التي بدأ فيها التحول.' },
          { y: '١٩٤٣', t: 'استسلام الجيش السادس في ستالينغراد، ومعركة كورسك، وإنزال الحلفاء في صقلية وإيطاليا.' },
          { y: '١٩٤٤', t: 'إنزال نورماندي في يونيو، وهجوم سوفيتي كبير على الجبهة الشرقية، وتحرير باريس في أغسطس.' },
          { y: '١٩٤٥', t: 'سقوط برلين واستسلام ألمانيا في مايو، وقنبلتا هيروشيما وناغازاكي واستسلام اليابان في سبتمبر.' }
        ],
        en: [
          { y: '1939', t: 'Germany invaded Poland on 1 September, Britain and France declared war, and Poland was divided with the Soviet Union.' },
          { y: '1940', t: 'Denmark, Norway, the Low Countries were overrun and France fell in June, then the air Battle of Britain ended the invasion plan.' },
          { y: '1941', t: 'Operation Barbarossa against the Soviet Union in June, Pearl Harbor in December and American entry, and the start of the organised Holocaust.' },
          { y: '1942', t: 'Midway, El Alamein, and the start of the siege of Stalingrad, the year the tide began to turn.' },
          { y: '1943', t: 'The Sixth Army surrendered at Stalingrad, the battle of Kursk, and Allied landings in Sicily and Italy.' },
          { y: '1944', t: 'The Normandy landings in June, a major Soviet offensive in the east, and the liberation of Paris in August.' },
          { y: '1945', t: 'The fall of Berlin and German surrender in May, the bombs on Hiroshima and Nagasaki, and Japanese surrender in September.' }
        ]
      },
      body: {
        ar: [
          'الحرب بدأت أوروبية ثم صارت عالمية بدخول الاتحاد السوفيتي والولايات المتحدة. ولأول مرة كانت الجبهة المدنية هدفًا مباشرًا: قصف مدن، واحتلال، ومجاعات، وإبادة منظمة في الهولوكوست.',
          'الحسم جاء من الشرق أساسًا: ستالينغراد وكورسك أنهكتا الجيش الألماني، ثم الجبهة الغربية بعد نورماندي. وفي الهادئ، كانت المعارك البحرية والجوية هي التي غيّرت الموازين.',
          'انتهت الحرب بعالم مختلف: الأمم المتحدة، والقنبلة الذرية، وقطبية ثنائية بين واشنطن وموسكو، وتفكك الإمبراطوريات الاستعمارية على مدى عقود. ولهذا تُدرس كحد فاصل في التاريخ الحديث.'
        ],
        en: [
          'The war began as a European one and became global with the entry of the Soviet Union and the United States. For the first time the civilian front was a direct target: city bombing, occupation, famine, and the organised extermination of the Holocaust.',
          'The decision came mainly from the east: Stalingrad and Kursk exhausted the German army, then the western front after Normandy. In the Pacific, naval and air battles shifted the balance.',
          'The war ended in a different world: the United Nations, the atomic bomb, a bipolar order between Washington and Moscow, and the slow break-up of colonial empires. That is why it is studied as a dividing line in modern history.'
        ]
      },
      known: {
        ar: { yes: ['بدأت بغزو بولندا في ١٩٣٩ وانتهت في ١٩٤٥.', 'الاتحاد السوفيتي والولايات المتحدة كانا حاسمين في النتيجة.', 'الهولوكوست إبادة منظمة وثّقتها وثائق وشهادات.'], no: ['أن أعداد القتلى معروفة بدقة: التقديرات تتفاوت.', 'أن الحرب حُسمت في جبهة واحدة.', 'أن القنبلتين كانتا السبب الوحيد للاستسلام الياباني: هناك عوامل أخرى بينها دخول السوفيت الحرب.'] },
        en: { yes: ['It began with the invasion of Poland in 1939 and ended in 1945.', 'The Soviet Union and the United States were decisive in the outcome.', 'The Holocaust was an organised extermination documented in records and testimony.'], no: ['That the death toll is known precisely: estimates vary.', 'That the war was decided on one front.', 'That the two bombs were the only reason Japan surrendered: other factors include the Soviet entry into the war.'] }
      },
      src: {
        ar: ['Antony Beevor, The Second World War, Weidenfeld & Nicolson, 2012.', 'Gerhard Weinberg, A World at Arms, Cambridge University Press, 1994.', 'Encyclopaedia Britannica, «World War II».'],
        en: ['Antony Beevor, The Second World War, Weidenfeld & Nicolson, 2012.', 'Gerhard Weinberg, A World at Arms, Cambridge University Press, 1994.', 'Encyclopaedia Britannica, \u00abWorld War II\u00bb.']
      },
      tags: { ar: ['حرب عالمية', 'الهولوكوست', 'الهادئ'], en: ['World war', 'Holocaust', 'Pacific'] }
    },
    {
      id: 'w-coldwar',
      name: { ar: 'الحرب الباردة', en: 'The Cold War' },
      years: { ar: '١٩٤٧ – ١٩٩١ م', en: '1947\u20131991' },
      place: {
        ar: 'العالم كله: أوروبا وكوريا وفيتنام وأفغانستان وأمريكا اللاتينية وأفريقيا',
        en: 'The whole world: Europe, Korea, Vietnam, Afghanistan, Latin America and Africa'
      },
      parties: {
        ar: ['الولايات المتحدة وحلفاؤها (الناتو)', 'الاتحاد السوفيتي وحلفاؤه (حلف وارسو)'],
        en: ['The United States and its allies (NATO)', 'The Soviet Union and its allies (the Warsaw Pact)']
      },
      cause: {
        ar: 'انقسام أوروبا بعد الحرب الثانية، وصراع على النفوذ بين قوتين عظميين، وأيديولوجيا متضادة، وسباق تسلح نووي.',
        en: 'The division of Europe after the second war, a struggle for influence between two superpowers, opposed ideologies, and a nuclear arms race.'
      },
      result: {
        ar: 'انهيار الأنظمة الشيوعية في أوروبا الشرقية سنة ١٩٨٩، ثم تفكك الاتحاد السوفيتي سنة ١٩٩١، ونهاية القطبية الثنائية.',
        en: 'The collapse of communist systems in eastern Europe in 1989, then the break-up of the Soviet Union in 1991, and the end of the bipolar order.'
      },
      losses: {
        ar: 'لا حرب مباشرة بين القوتين، لكن حروب الوكالة كانت مكلفة: كوريا بنحو مليونين ونصف القتلى، وفيتنام بأكثر من مليون، وأفغانستان بمئات الآلاف، وأعداد كبيرة في أمريكا اللاتينية وأفريقيا. كل الأرقام تقديرية.',
        en: 'No direct war between the two powers, but proxy wars were costly: Korea at about two and a half million dead, Vietnam at more than a million, Afghanistan at hundreds of thousands, and large numbers in Latin America and Africa. All figures are estimates.'
      },
      timeline: {
        ar: [
          { y: '١٩٤٧', t: 'مبدأ ترومان وخطة مارشال، وبداية الانقسام الواضح بين المعسكرين.' },
          { y: '١٩٤٨-٤٩', t: 'حصار برلين وجسرها الجوي، وتأسيس الناتو سنة ١٩٤٩.' },
          { y: '١٩٥٠-٥٣', t: 'حرب كوريا كأول حرب وكالة كبرى، وتأسيس حلف وارسو سنة ١٩٥٥.' },
          { y: '١٩٦١-٦٢', t: 'بناء جدار برلين، ثم أزمة الصواريخ الكوبية، أقرب نقطة إلى حرب نووية.' },
          { y: '١٩٦٥-٧٥', t: 'التدخل الأمريكي الواسع في فيتنام وانتهاؤه، مع احتجاجات داخلية كبرى.' },
          { y: '١٩٧٩', t: 'الثورة الإيرانية والتدخل السوفيتي في أفغانستان، وعودة التوتر.' },
          { y: '١٩٨٩-٩١', t: 'سقوط جدار برلين، ثم انهيار الأنظمة الشيوعية، ثم تفكك الاتحاد السوفيتي.' }
        ],
        en: [
          { y: '1947', t: 'The Truman Doctrine and the Marshall Plan, and the clear division of the two camps.' },
          { y: '1948-49', t: 'The Berlin blockade and airlift, and the founding of NATO in 1949.' },
          { y: '1950-53', t: 'The Korean War as the first major proxy war, and the Warsaw Pact in 1955.' },
          { y: '1961-62', t: 'The Berlin Wall was built, then the Cuban missile crisis, the closest point to nuclear war.' },
          { y: '1965-75', t: 'Large-scale American intervention in Vietnam and its end, with major domestic protest.' },
          { y: '1979', t: 'The Iranian revolution and the Soviet intervention in Afghanistan, and tension returned.' },
          { y: '1989-91', t: 'The fall of the Berlin Wall, then the collapse of communist systems, then the break-up of the Soviet Union.' }
        ]
      },
      body: {
        ar: [
          'الحرب الباردة كانت صراعًا بلا معركة مباشرة بين القوتين، لكنها خرجت في كل مكان آخر: حروب وكالة، وانقلابات، ودعم أنظمة، وسباق فضاء ونووي.',
          'الردع النووي منع الحرب الكبرى، لكنه لم يمنع المذابح الصغيرة. والمنافسة كانت أيضًا على النموذج: من يبني مدنًا ومصانع وتعليمًا أفضل، وهي معركة استمرت حتى انهيار أحد النموذجين.',
          'النهاية جاءت أسرع مما توقع الجميع: إصلاحات غورباتشوف وتنازلاته، وضغط شعبي في أوروبا الشرقية، وانهيار اقتصادي داخلي. وفي ١٩٩١ حُلّ الاتحاد السوفيتي دون حرب عالمية، وهي نهاية نادرة في التاريخ.'
        ],
        en: [
          'The Cold War was a struggle without a direct battle between the two powers, but it played out everywhere else: proxy wars, coups, support for regimes, and a space and nuclear race.',
          'Nuclear deterrence prevented a great war but not smaller massacres. The competition was also over the model: who could build better cities, industry and education, a contest that ran until one model collapsed.',
          'The end came faster than anyone expected: Gorbachev\u2019s reforms and concessions, popular pressure in eastern Europe, and internal economic collapse. In 1991 the Soviet Union dissolved without a world war, a rare ending in history.'
        ]
      },
      known: {
        ar: { yes: ['بدأت بعد ١٩٤٥ بمبدأ ترومان وخطة مارشال.', 'أزمة الصواريخ الكوبية ١٩٦٢ أقرب نقطة لحرب نووية.', 'انتهت بتفكك الاتحاد السوفيتي ١٩٩١.'], no: ['أنها كانت بلا حروب أو ضحايا.', 'أنها انتهت بمعاهدة سلام رسمية.', 'أن أعداد ضحايا حروبها الوكالة معروفة بدقة.'] },
        en: { yes: ['It began after 1945 with the Truman Doctrine and the Marshall Plan.', 'The Cuban missile crisis of 1962 was the closest point to nuclear war.', 'It ended with the break-up of the Soviet Union in 1991.'], no: ['That it had no wars or victims.', 'That it ended with a formal peace treaty.', 'That the casualties of its proxy wars are known precisely.'] }
      },
      src: {
        ar: ['John Lewis Gaddis, The Cold War: A New History, Penguin, 2005.', 'Odd Arne Westad, The Cold War: A World History, Basic Books, 2017.'],
        en: ['John Lewis Gaddis, The Cold War: A New History, Penguin, 2005.', 'Odd Arne Westad, The Cold War: A World History, Basic Books, 2017.']
      },
      tags: { ar: ['نووي', 'قطبية ثنائية'], en: ['Nuclear', 'Bipolar'] }
    },
    {
      id: 'w-gulf91',
      name: { ar: 'حرب الخليج الثانية (تحرير الكويت)', en: 'The Gulf War (the liberation of Kuwait)' },
      years: { ar: '١٩٩٠ – ١٩٩١ م', en: '1990\u20131991' },
      place: { ar: 'الكويت والعراق والخليج العربي', en: 'Kuwait, Iraq and the Gulf' },
      parties: {
        ar: ['العراق بقيادة صدام حسين', 'تحالف دولي بقيادة الولايات المتحدة ضم ٣٤ دولة، ومنها دول عربية'],
        en: ['Iraq under Saddam Hussein', 'A US-led international coalition of 34 states, including Arab countries']
      },
      cause: {
        ar: 'غزو العراق للكويت في ٢ أغسطس ١٩٩٠ بعد خلافات على الحدود والديون والنفط، ثم قرارات مجلس الأمن التي طالبت بالانسحاب وفرضت عقوبات.',
        en: 'Iraq\u2019s invasion of Kuwait on 2 August 1990 after disputes over borders, debts and oil, then Security Council resolutions demanding withdrawal and imposing sanctions.'
      },
      result: {
        ar: 'تحرير الكويت في ٢٨ فبراير ١٩٩١ بعد حملة جوية واسعة ثم هجوم بري قصير، وفرض مناطق حظر طيران وعقوبات على العراق استمرت سنوات.',
        en: 'Kuwait was liberated on 28 February 1991 after a wide air campaign and a short ground offensive, with no-fly zones and sanctions on Iraq that lasted years.'
    },
      losses: {
        ar: 'خسائر التحالف: نحو ٣٠٠ قتيل في القتال. خسائر العراق: تقديرات متفاوتة جدًا، من نحو ٢٠ ألفًا إلى أرقام أعلى بكثير، مع غموض إحصائي كبير. وأضرار بيئية من حرائق آبار النفط.',
        en: 'Coalition losses: about 300 combat deaths. Iraqi losses: very widely varying estimates, from around 20,000 to much higher, with great statistical uncertainty. Environmental damage from the oil well fires.'
      },
      body: {
        ar: [
          'الحرب كانت أول صراع يُبث مباشرة: ضربات دقيقة وصور من كاميرات القنابل على شاشات العالم. الحملة الجوية استمرت أسابيع، ثم كان الهجوم البري في ٢٤ فبراير وانتهى بعد مئة ساعة.',
          'النتيجة العسكرية كانت واضحة، لكن نتائجها السياسية أطول: عقوبات، ومناطق حظر طيران، وحضور عسكري أمريكي دائم في الخليج، وسلسلة أزمات لاحقة. ولهذا يقرأها الباحثون كبداية مرحلة لا كنهاية صراع.',
          'الروايات الشعبية تختصرها في «حرب تلفزيونية»، لكنها كانت حربًا حقيقية بضحايا مدنيين، وبأضرار بنية تحتية في العراق، وبآثار بيئية في الخليج.'
        ],
        en: [
          'The war was the first conflict broadcast live: precision strikes and bomb-camera images on the world\u2019s screens. The air campaign lasted weeks, the ground offensive began on 24 February and ended after a hundred hours.',
          'The military result was clear, but its political consequences were longer: sanctions, no-fly zones, a permanent American military presence in the Gulf, and a chain of later crises. Researchers therefore read it as the start of a phase, not the end of a conflict.',
          'Popular accounts reduce it to a television war, but it was a real war with civilian victims, damage to Iraqi infrastructure, and environmental effects in the Gulf.'
        ]
      },
      known: {
        ar: { yes: ['الغزو في ٢ أغسطس ١٩٩٠، والتحرير في ٢٨ فبراير ١٩٩١.', 'التحالف ضم ٣٤ دولة بينها دول عربية.', 'الحملة البرية استمرت نحو مئة ساعة.'], no: ['أن أعداد الضحايا العراقية معروفة بدقة.', 'أن الحرب انتهت بسلام دائم: تبعت عقوبات وأزمات.', 'أن الحرب كانت بلا خسائر مدنية.'] },
        en: { yes: ['The invasion was on 2 August 1990 and liberation on 28 February 1991.', 'The coalition included 34 states, among them Arab countries.', 'The ground campaign lasted about a hundred hours.'], no: ['That Iraqi casualties are known precisely.', 'That the war ended in lasting peace: sanctions and crises followed.', 'That the war had no civilian casualties.'] }
      },
      src: {
        ar: ['Encyclopaedia Britannica, «Persian Gulf War».', 'Lawrence Freedman & Efraim Karsh, The Gulf Conflict 1990-1991, Princeton University Press, 1993.'],
        en: ['Encyclopaedia Britannica, \u00abPersian Gulf War\u00bb.', 'Lawrence Freedman & Efraim Karsh, The Gulf Conflict 1990-1991, Princeton University Press, 1993.']
      },
      tags: { ar: ['الكويت', 'الخليج'], en: ['Kuwait', 'Gulf'] }
    }
  ];
  window.WARS = (window.WARS || []).concat(more);
})();
