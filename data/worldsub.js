/* التاريخ يروي — أقسام فرعية داخل «حضارات العالم»
   كل حكاية عالمية تُنسب إلى منطقة واحدة، والأقسام تُستخدم كمرشّح داخل صفحة القسم. */
window.WORLD_SUBS = [
  { id: 'mideast',     n: 'الشرق الأدنى ومصر',    ids: ['al01','al02','al03','al04','al05','al08','al97','al98','al99','al100','al101','al105','al106'] },
  { id: 'islamic',     n: 'العالم الإسلامي',      ids: ['al61','al62','al82','al96','al133','al134','al135','al136','al137','al138','al153','al155'] },
  { id: 'centralasia', n: 'فارس وآسيا الوسطى',    ids: ['al11','al29','al30','al31','al32','al33','al34','al35','al36','al73','al114','al115','al116','al117','al132','al154'] },
  { id: 'southasia',   n: 'جنوب آسيا',            ids: ['al12','al25','al26','al27','al28','al68','al81','al93','al125','al150','al151','al152'] },
  { id: 'eastasia',    n: 'شرق آسيا',             ids: ['al13','al14','al15','al16','al17','al18','al19','al20','al21','al22','al67','al79','al80','al94','al112','al113'] },
  { id: 'seasia',      n: 'جنوب شرق آسيا',        ids: ['al23','al24','al77','al78','al126','al127','al128','al145','al146','al147','al148','al149'] },
  { id: 'europe',      n: 'أوروبا واليونان وروما', ids: ['al06','al07','al09','al10','al58','al59','al60','al63','al64','al65','al66','al72','al74','al75','al76','al102','al103','al104','al107','al108','al118','al119','al120','al129','al130'] },
  { id: 'africa',      n: 'أفريقيا',              ids: ['al49','al50','al51','al52','al53','al54','al55','al56','al57','al69','al83','al85','al86','al87','al88','al123','al124','al143','al144','al159'] },
  { id: 'americas',    n: 'الأمريكتان',           ids: ['al37','al38','al39','al40','al41','al42','al43','al44','al47','al48','al70','al84','al91','al92','al95','al109','al110','al111','al131','al142','al157','al158'] },
  { id: 'oceania',     n: 'أوقيانوسيا',           ids: ['al45','al46','al71','al89','al90','al121','al122','al139','al140','al141','al156'] }
];
window.WORLD_SUB_OF = (function () {
  var m = {};
  window.WORLD_SUBS.forEach(function (g) { g.ids.forEach(function (id) { m[id] = g.id; }); });
  return m;
})();
