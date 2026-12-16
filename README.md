# ONEXT Generation

منصة اكتشاف المواهب والابتكارات الطلابية في مؤسسات التعليم العالي بسلطنة عُمان.

```powershell
npm install
npm run dev
```

ثم افتح http://localhost:3000

| الأمر | الوظيفة |
|---|---|
| `npm run build` ثم `npm start` | نسخة الإنتاج |
| `npm test` | اختبارات البحث والتحقق وفحص الملفات |
| `npm run typecheck` | فحص الأنواع |

- كلمة مرور قسم التسجيل: `REGISTRATION_PASSWORD` في ملف `.env.local`. أعد تشغيل الخادم بعد تغييرها.
- جامعة كل شهر: `src/data/schedule.ts`.
- شعارات المؤسسات: ضع الملف في `public/logos` وأضف سطره في `src/data/institutions.ts`.

```
src/app          الصفحات
src/components   ui, layout, home, talents, nominate
src/data         المحتوى والبيانات التجريبية
src/lib          الأنواع، البحث، التحقق، طبقة البيانات
docs             نظام التصميم، البنية، مخطط قاعدة البيانات
```

المؤسسات في `src/data/institutions.ts` حقيقية. المواهب والقصص نماذج للعرض، وتُستبدل في `src/data/talents.ts` و`stories.ts`. الترشيحات تُحفظ في متصفح المستخدم فقط.
