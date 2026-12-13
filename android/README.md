# بناء APK لموقع التاريخ يروي

تطبيق WebView بسيط يحمّل الموقع كاملًا من داخل الحزمة (assets)، بلا إنترنت وبلا صلاحية شبكة.

## المتطلبات
- JDK 11
- Android build-tools 34 (aapt2, d8, zipalign, apksigner)
- android.jar (platform 33)

## الخطوات
```bash
cd android
mkdir -p assets gen classes dex
cp -r ../index.html ../style.css ../app.js ../mp.js ../sw.js ../manifest.webmanifest ../data ../icons ../fonts assets/
aapt2 compile --dir res -o res.zip
aapt2 link -o app-unsigned.apk -I $ANDROID_JAR --manifest AndroidManifest.xml -R res.zip --auto-add-overlay -A assets --java gen
javac -source 8 -target 8 -bootclasspath $ANDROID_JAR -classpath $ANDROID_JAR -d classes gen/com/elsayed/tarikhyarwi/R.java src/com/elsayed/tarikhyarwi/MainActivity.java
java -cp $BUILD_TOOLS/lib/d8.jar com.android.tools.r8.D8 --lib $ANDROID_JAR --min-api 21 --output dex classes/com/elsayed/tarikhyarwi/*.class
(cd dex && zip -q ../app-unsigned.apk classes.dex)
zipalign -f 4 app-unsigned.apk app-aligned.apk
apksigner sign --ks $KEYSTORE --ks-pass pass:$KEYSTORE_PASS --key-pass pass:$KEYSTORE_PASS --ks-key-alias tarikh --out tarikh-yarwi.apk app-aligned.apk
```

## مفتاح التوقيع

مفتاح التوقيع ليس في هذا المستودع، ولا كلمة مروره. محفوظ في مستودع خاص منفصل باسم tarikh-yarwi-keys (ملف tarikh-yarwi-2026.jks وكلمة المرور في pass.txt)، والوصول إليه بصلاحية صاحب الحساب فقط. لا تُضف أي مفتاح أو كلمة مرور إلى هذا المستودع.

النسخة v1.0.0 وُقّعت بمفتاح قديم تسرّب في هذا المستودع، فأُلغي واستُبدل. النسخ المنشورة من v1.0.1 وما بعدها موقّعة بالمفتاح الجديد فقط.
