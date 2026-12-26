# Diyorbek Xasanboyev: portfolio

HTML, CSS va JavaScript'da yozilgan bir sahifali sayt: uch til (uz, en, ru), to'q va yorug' rejim. Kutubxona va yig'ish bosqichi yo'q. Ko'rish uchun `index.html` ni brauzerda oching.

## Nimani qayerdan o'zgartirish

| Nima | Fayl |
|---|---|
| Email, havolalar, "ochiqman" belgisi | `js/data/profile.js` |
| Loyihalar | `js/data/projects.js` |
| Tajriba va ta'lim | `js/data/experience.js` |
| Ko'nikmalar | `js/data/skills.js` |
| Qolgan matnlar | `js/i18n/uz.js`, `en.js`, `ru.js` |
| Ranglar, o'lchamlar | `css/style.css`, 2-bo'lim |

Matn yoki ma'lumotni o'zgartirgach, shuni ishga tushiring (Node.js va Chrome yoki Edge kerak):

```
node tools/build.mjs
```

U uchala tildagi CV fayllarini qayta yaratadi, `index.html` dagi o'zbekcha matnni yangilaydi va biror tarjima kaliti tushib qolgan bo'lsa, xato beradi.

Aloqa formasi foydalanuvchining pochta dasturini tayyor xat bilan ochadi: saytning serveri yo'q.

## GitHub Pages ga joylash

1. Fayllarni `main` branchiga yuklang.
2. **Settings → Pages → Deploy from a branch → `main`, `/ (root)`**.
3. Sayt manzili `profile.js` dagi `siteUrl` da. U o'zgarsa, yangilab, `node tools/build.mjs` ni ishga tushiring va qayta yuklang.

